
const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function createBrowser() {
  const browser = await puppeteer.launch({
    ignoreHTTPSErrors: true,
    // executablePath: '/usr/bin/chromium-browser',
    headless: true,
    args: [
      '--no-sandbox',
      '--shm-size=1mb',
    ],
    networkIdleTimeout: 60 * 1000,
    timeout: 60 * 1000,
  })

  return browser;
}

const openPuppeteer = async ({url, state}) => {
  const browser = await createBrowser();
  
  const page = await browser.newPage();
  const response = await page.goto(url, {
    waitUntil: 'networkidle2',
    timeout: 125 * 1000,
  });

  await page.waitForSelector('.ft--theme--Window--root', {
    waitUntil: 'networkidle2',
    timeout: 126 * 1000,
  })

  await page.evaluate((data) => {
    window.__ftAutoPDFRestore(data)
    return null
  }, state)

  // Wait for page to stabilize after state restoration
  await new Promise(resolve => setTimeout(resolve, 3000));

  let clientPageSize = await page.evaluate(() => {
    return window.__ftAutoPDFGetPageSize()
  })

  return {
    browser,
    page,
    clientPageSize,
  }
}

async function generatePDF({url, state}) {
  const {browser, page, clientPageSize} = await openPuppeteer({url, state});

  // A4 dimensions in points (595x842)
  const A4_WIDTH = 595;
  const A4_HEIGHT = 842;
  
  // Get the current viewport size (don't change it to preserve layout)
  const viewport = page.viewport();
  let pageWidth = viewport.width;
  let pageHeight = viewport.height;

  // Debug page structure and scrolling capability
  const scrollInfo = await page.evaluate(() => {
    const info = {
      documentHeight: document.documentElement.scrollHeight,
      bodyHeight: document.body.scrollHeight,
      windowHeight: window.innerHeight,
      windowWidth: window.innerWidth,
      bodyOverflow: window.getComputedStyle(document.body).overflow,
      htmlOverflow: window.getComputedStyle(document.documentElement).overflow,
      canScroll: document.documentElement.scrollHeight > window.innerHeight
    };
    
    // Look for scrollable containers and get their dimensions
    const scrollableElements = [];
    const allElements = document.querySelectorAll('*');
    allElements.forEach(el => {
      const style = window.getComputedStyle(el);
      if ((style.overflow === 'scroll' || style.overflow === 'auto' || style.overflowY === 'scroll' || style.overflowY === 'auto') 
          && el.scrollHeight > el.clientHeight) {
        scrollableElements.push({
          tagName: el.tagName,
          className: el.className,
          id: el.id,
          scrollHeight: el.scrollHeight,
          clientHeight: el.clientHeight,
          scrollWidth: el.scrollWidth,
          clientWidth: el.clientWidth
        });
      }
    });
    
    info.scrollableElements = scrollableElements;
    
    // Get the main container dimensions
    const mainContainer = document.getElementById('ft__builder__root__el');
    if (mainContainer) {
      info.mainContainer = {
        scrollWidth: mainContainer.scrollWidth,
        clientWidth: mainContainer.clientWidth,
        scrollHeight: mainContainer.scrollHeight,
        clientHeight: mainContainer.clientHeight
      };
    }
    
    return info;
  });
  
  console.log('Page scroll info:', scrollInfo);
  
  // Get total content height first
  let totalHeight;
  
  if (clientPageSize && clientPageSize.status && clientPageSize.height) {
    totalHeight = clientPageSize.height;
  } else {
    // Fallback to DOM calculation if clientPageSize is not available
    totalHeight = await page.evaluate(() => {
      const mainContainer = document.getElementById('ft__builder__root__el');
      if (mainContainer) {
        return Math.max(mainContainer.scrollHeight, mainContainer.offsetHeight);
      }
      
      return Math.max(
        document.body.scrollHeight,
        document.body.offsetHeight,
        document.documentElement.clientHeight,
        document.documentElement.scrollHeight,
        document.documentElement.offsetHeight
      );
    });
  }

  // Adjust viewport to capture full content width and height for optimal A4 scaling
  if (scrollInfo.mainContainer && scrollInfo.mainContainer.scrollWidth > pageWidth) {
    const contentWidth = scrollInfo.mainContainer.scrollWidth;
    
    console.log(`Adjusting viewport from ${pageWidth}x${pageHeight} to ${contentWidth}x${totalHeight} to capture full content`);
    
    await page.setViewport({
      width: contentWidth,
      height: totalHeight, // Use full content height so PDF can paginate properly
      deviceScaleFactor: 1
    });
    
    pageWidth = contentWidth;
    pageHeight = totalHeight;
  }
  
  // Prepare page for PDF generation with proper print styles
  await page.evaluate(() => {
    // Add print-specific CSS for better pagination
    const printStyle = document.createElement('style');
    printStyle.textContent = `
      @media print {
        * {
          -webkit-print-color-adjust: exact !important;
          color-adjust: exact !important;
        }
        
        body, html {
          height: auto !important;
          overflow: visible !important;
        }
        
        #ft__builder__root__el {
          height: auto !important;
          max-height: none !important;
          overflow: visible !important;
        }
        
        /* Prevent page breaks inside important elements */
        .ft--theme--Window--root {
          page-break-inside: avoid;
          break-inside: avoid;
        }
        
        /* Allow natural page breaks at section boundaries */
        .ft--component {
          page-break-inside: auto;
          break-inside: auto;
        }
      }
    `;
    document.head.appendChild(printStyle);
    
    // Ensure proper printing styles
    document.documentElement.style.overflow = 'visible';
    document.body.style.overflow = 'visible';
    document.body.style.height = 'auto';
    
    // Disable smooth scrolling for consistent rendering
    document.documentElement.style.scrollBehavior = 'auto';
    document.body.style.scrollBehavior = 'auto';
    
    // Remove any scroll restoration
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    
    // Reset scroll position to top
    window.scrollTo(0, 0);
    
    // Ensure the main container is properly visible for printing
    const scrollContainer = document.getElementById('ft__builder__root__el');
    if (scrollContainer) {
      scrollContainer.scrollTop = 0;
      // Remove any height restrictions that might interfere with PDF generation
      scrollContainer.style.maxHeight = 'none';
      scrollContainer.style.height = 'auto';
      scrollContainer.style.overflow = 'visible';
    }
  });
  
  console.log(`Total content height: ${totalHeight}px`);
  console.log(`Viewport size: ${pageWidth}x${pageHeight}px`);
  console.log(`A4 page size: ${A4_WIDTH}x${A4_HEIGHT}px`);
  
  // Calculate scaling factor for A4 (optimized for width)
  const widthScale = A4_WIDTH / pageWidth;
  console.log(`Content will be scaled by ${widthScale.toFixed(3)}x to fit A4 width`);

  // Wait for any final rendering
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Generate PDF directly from the browser
  console.log('Generating PDF directly from browser...');
  
  // Calculate expected number of pages
  const A4_HEIGHT_PX = 842; // A4 height in points/pixels at 72 DPI
  const expectedPages = Math.ceil(totalHeight / A4_HEIGHT_PX);
  console.log(`Expected pages based on content height: ${expectedPages} pages`);
  
  const pdfBuffer = await page.pdf({
    format: 'A4',
    printBackground: true,
    margin: {
      top: '0mm',
      right: '0mm',
      bottom: '0mm', 
      left: '0mm'
    },
    // Allow CSS to control page size and breaks
    preferCSSPageSize: false,
    // Ensure we capture all content with proper pagination
    timeout: 60000,
    // Enable page ranges to ensure all content is captured
    pageRanges: '',
    // Use screen media type to maintain layout
    mediaType: 'screen'
  });

  // Save the PDF
  const outputPath = path.join(__dirname, 'output-css.pdf');
  fs.writeFileSync(outputPath, pdfBuffer);
  
  console.log(`PDF generated successfully: ${outputPath}`);
  console.log(`PDF file size: ${(pdfBuffer.length / 1024 / 1024).toFixed(2)} MB`);

  await browser.close();
}


const state = require('./state.json');
const url = 'https://elig-formtitan.docstitan.com/ftproject/ftb576d0441b424dd0bb2603ddd842d17d/ft0568a5deb5f246b89db97a56f4cf9966?device=lg&ftAutoPdf=06e3ed162667ee92a5cb0c09d01eb569e49356ec1db30506fbaeaffea5c8bde08a01b5bf9654fc863aa064653cef40b761baa14908b8a11f57c32c80b16851ce841627656a700bf29fa3392bb49d62a7&ftautopdf';
generatePDF({url, state}).then(() => {
  console.log('PDF generated');
});

