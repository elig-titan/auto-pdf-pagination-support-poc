
const puppeteer = require('puppeteer');
const PDFDocument = require('pdfkit');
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

const  pdfParams = {
  size: [595, 842],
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
  
  // Adjust viewport to capture full content width and calculate optimal height
  if (scrollInfo.mainContainer && scrollInfo.mainContainer.scrollWidth > pageWidth) {
    const contentWidth = scrollInfo.mainContainer.scrollWidth;
    
    // Calculate how much vertical content we need to capture to fill A4 when scaled
    const widthScale = A4_WIDTH / contentWidth;
    const optimalCaptureHeight = Math.floor(A4_HEIGHT / widthScale);
    
    console.log(`Adjusting viewport from ${pageWidth}x${pageHeight} to ${contentWidth}x${optimalCaptureHeight} to capture full content`);
    console.log(`Width scale: ${widthScale.toFixed(3)}, Optimal capture height: ${optimalCaptureHeight}px`);
    
    await page.setViewport({
      width: contentWidth,
      height: optimalCaptureHeight,
      deviceScaleFactor: 1
    });
    
    pageWidth = contentWidth;
    pageHeight = optimalCaptureHeight;
  }
  
  // Disable smooth scrolling and add bottom padding for better scrolling
  await page.evaluate((viewportHeight) => {
    // // Disable smooth scrolling
    // document.documentElement.style.scrollBehavior = 'auto';
    // document.body.style.scrollBehavior = 'auto';
    
    // // Force enable scrolling
    // document.documentElement.style.overflow = 'visible';
    // document.body.style.overflow = 'visible';
    
    // Add bottom padding to the main scrollable container to ensure we can scroll anywhere
    const scrollContainer = document.getElementById('ft__builder__root__el');
    if (scrollContainer) {
      // Add padding equal to viewport height so we can scroll to any position
      scrollContainer.style.paddingBottom = viewportHeight + 'px';
      console.log(`Added ${viewportHeight}px bottom padding to scrollable container`);
    }
    
    // Disable any scroll restoration
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, pageHeight);
  
  // Get total page height from clientPageSize if available
  let totalHeight;
  
  if (clientPageSize && clientPageSize.status && clientPageSize.height) {
    totalHeight = clientPageSize.height;
  } else {
    // Fallback to DOM calculation if clientPageSize is not available
    totalHeight = await page.evaluate(() => {
      return Math.max(
        document.body.scrollHeight,
        document.body.offsetHeight,
        document.documentElement.clientHeight,
        document.documentElement.scrollHeight,
        document.documentElement.offsetHeight
      );
    });
  }

  console.log(`Total page height: ${totalHeight}px`);
  console.log(`Viewport size: ${pageWidth}x${pageHeight}px`);
  console.log(`A4 page size: ${A4_WIDTH}x${A4_HEIGHT}px`);
  
  // Calculate scaling factor for A4 (optimized for width)
  const widthScale = A4_WIDTH / pageWidth;
  console.log(`Content will be scaled by ${widthScale.toFixed(3)}x to fit A4 width`);
  console.log(`Each screenshot (${pageWidth}x${pageHeight}) will become (~${Math.floor(pageWidth * widthScale)}x${Math.floor(pageHeight * widthScale)}) on A4`);

  // Create screenshots directory
  const screenshotsDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }

  // Calculate number of screenshots needed
  const screenshots = [];
  let currentPosition = 0;
  let pageNumber = 1;

  // Create PDF document
  let pdfDoc = new PDFDocument(pdfParams)
  let pdfWriteStream = fs.createWriteStream('output-screenshots.pdf')
  pdfDoc.pipe(pdfWriteStream)

  // Calculate page positions - now we can use regular intervals thanks to added padding
  const pagePositions = [];
  let currentPos = 0;
  
  while (currentPos < totalHeight) {
    pagePositions.push(currentPos);
    currentPos += pageHeight;
  }
  
  console.log(`Calculated ${pagePositions.length} pages using regular ${pageHeight}px intervals`);
  
  // Show content ranges for each page
  for (let i = 0; i < pagePositions.length; i++) {
    const start = pagePositions[i];
    const end = Math.min(start + pageHeight, totalHeight);
    
    console.log(`  Page ${i + 1}: ${start.toFixed(0)}px → ${end}px (${(end - start).toFixed(0)}px content)`);
  }
  
  console.log(`Page positions: ${pagePositions.map(p => p + 'px').join(', ')}`);

  // Take screenshots of each "page"
  pageNumber = 1; // Reset for screenshot loop
  for (let i = 0; i < pagePositions.length; i++) {
    currentPosition = pagePositions[i];
    
    const contentEnd = Math.min(currentPosition + pageHeight, totalHeight);
    console.log(`Capturing page ${pageNumber} at position ${currentPosition}px (content from ${currentPosition}px to ${contentEnd}px)`);
    
    // Scroll the specific scrollable container
    let actualScrollY = 0;
    let attempts = 0;
    const maxAttempts = 3;
    
    while (Math.abs(actualScrollY - currentPosition) > 10 && attempts < maxAttempts) {
      attempts++;
      
      await page.evaluate((pos) => {
        // Find the main scrollable container
        const scrollContainer = document.getElementById('ft__builder__root__el');
        if (scrollContainer) {
          // Scroll the container
          scrollContainer.scrollTop = pos;
          scrollContainer.scrollTo(0, pos);
          scrollContainer.scroll({
            top: pos,
            left: 0,
            behavior: 'auto'
          });
        }
        
        // Also try window scroll as fallback
        window.scrollTo(0, pos);
        document.documentElement.scrollTop = pos;
        document.body.scrollTop = pos;
      }, currentPosition);
      
      // Wait for scroll to take effect
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Check actual scroll position of the container
      actualScrollY = await page.evaluate(() => {
        const scrollContainer = document.getElementById('ft__builder__root__el');
        if (scrollContainer) {
          return scrollContainer.scrollTop;
        }
        return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      });
      
      console.log(`  Attempt ${attempts}: Target ${currentPosition}px, Actual ${actualScrollY}px`);
    }
    
    if (Math.abs(actualScrollY - currentPosition) > 10) {
      console.log(`  ⚠️  Warning: Could not scroll to exact position. Target: ${currentPosition}px, Actual: ${actualScrollY}px`);
    }
    
    // For the last page, don't jump scroll position - keep it at the intended position
    // We'll handle the extended content in the screenshot dimensions instead
    
    // Take screenshot of current viewport
    let pageFileName = `screenshot-${pageNumber}.jpeg`;
    let pageFilePath = path.join(screenshotsDir, pageFileName);
    
    // Calculate screenshot height for this page
    const screenshotHeight = Math.min(pageHeight, totalHeight - currentPosition);
    console.log(`  Screenshot dimensions: ${pageWidth}x${screenshotHeight}px`);
    
    await page.screenshot({
      path: pageFilePath,
      type: 'jpeg',
      clip: {
        x: 0,
        y: 0,
        width: pageWidth,
        height: screenshotHeight
      }
    });
    
    screenshots.push(pageFilePath);
    
    // Add page to PDF (skip for first page as PDFDocument creates one by default)
    if (pageNumber > 1) {
      pdfDoc.addPage({
        size: [A4_WIDTH, A4_HEIGHT],
      });
    }
    
    // Add screenshot to PDF page (scale to fit A4)
    // Always use same scaling to maintain consistency
    let params = {
      fit: [A4_WIDTH, A4_HEIGHT],
      align: 'center',
      valign: 'top'
    };
    
    console.log(`  PDF scaling: ${pageWidth}x${screenshotHeight}px → ${A4_WIDTH}x${A4_HEIGHT}px`);
    pdfDoc.image(pageFilePath, 0, 0, params);
    
    // Move to next page
    pageNumber++;
    
    // Safety check to prevent infinite loop
    if (pageNumber > 50) {
      console.log('⚠️  Reached maximum page limit (50), stopping...');
      break;
    }
  }

  console.log(`Generated ${pagePositions.length} pages`);

  pdfDoc.end();

  // Wait for PDF to be fully written
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log(`Screenshots saved in: ${screenshotsDir}`);
  console.log(`Screenshot files: ${screenshots.map(p => path.basename(p)).join(', ')}`);

  await browser.close();
}


const state = require('./state.json');
const url = 'https://elig-formtitan.docstitan.com/ftproject/ftb576d0441b424dd0bb2603ddd842d17d/ft0568a5deb5f246b89db97a56f4cf9966?device=lg&ftAutoPdf=06e3ed162667ee92a5cb0c09d01eb569e49356ec1db30506fbaeaffea5c8bde08a01b5bf9654fc863aa064653cef40b761baa14908b8a11f57c32c80b16851ce841627656a700bf29fa3392bb49d62a7&ftautopdf';
generatePDF({url, state}).then(() => {
  console.log('PDF generated');
});

