const page = {
  elements: {
    s1: {
      type: "Strip",
      props: {
        styleRef: "s1",
      },
      children: ["e10"],
      parent: null,
    },
    e10: {
      type: "Button",
      props: {
        lg: {
          text: "gen",
          gridArea: "Col1",
          variant: "secondary",
          position: {
            left: 603.645751953125,
            top: 34,
          },
          allowProgress: false,
          isHidden: false,
        },
        target: "self",
        customURL: "",
        type: "redirect",
        redirect: {
          label: "Other",
          value: "other",
        },
        styleRef: "e10",
        action: [
          {
            uid: "0a6c4214-8e27-4059-8ad3-6327de7d75aa",
            conditions: [],
            isAction: false,
            actions: {
              actionFlow: {
                0: {
                  list: [
                    {
                      id: "0e2fbeec-058f-4a7d-ae0c-5c6e60ecfb3f",
                      type: "input",
                      data: {
                        label: "Start",
                      },
                      position: {
                        x: 0,
                        y: 0,
                      },
                    },
                    {
                      id: "886dbfe0-8996-4d92-9638-20711fe6f537",
                      type: "action",
                      actionType: "docGen",
                      tag: "Document Generation",
                      data: {
                        docGen: {
                          0: {
                            enabled: true,
                            method: "web",
                            selected: "80dfd6f2-524f-4687-914b-020aab95b02c",
                            action: "download",
                          },
                        },
                      },
                      position: {
                        x: 100,
                        y: 100,
                      },
                    },
                    {
                      type: "default",
                      targetHandle: "if",
                      target: "886dbfe0-8996-4d92-9638-20711fe6f537",
                      source: "0e2fbeec-058f-4a7d-ae0c-5c6e60ecfb3f",
                      id: "d5caae1f-cc4c-4789-b625-51ce037d102a",
                      style: {
                        strokeDasharray: 5,
                      },
                      label: "x",
                      labelStyle: {
                        fontSize: 14,
                      },
                    },
                  ],
                  enabled: true,
                },
              },
            },
            modeType: "flow",
          },
        ],
      },
      children: [],
      parent: "s1",
    },
    s3: {
      type: "Strip",
      props: {
        styleRef: "s3",
      },
      children: ["e11"],
      parent: null,
    },
    e11: {
      type: "Svg",
      props: {
        lg: {
          variant: "Heart",
          gridArea: "Col1",
          svg: "",
          viewBox: "0 0 50 45",
          position: {
            left: 155,
            top: 0,
            leftUnit: "px",
            topUnit: "px",
            right: "",
            bottom: "",
            transform: "",
            rightUnit: "",
          },
          isHidden: false,
        },
        styleRef: "e11",
      },
      children: [],
      parent: "s3",
    },
    s4: {
      type: "Strip",
      props: {
        styleRef: "s4",
      },
      children: ["e12"],
      parent: null,
    },
    e12: {
      type: "PowerTable",
      props: {
        allowFiltering: false,
        styleRef: "e12",
        allowGrouping: false,
        conditions: [
          {
            operator: "contains",
            valueType: "value",
            staticValue: "",
            brackets: "",
            uid: "static",
            postCondition: "and",
          },
        ],
        source: "object",
        lg: {
          gridArea: "Col1",
          position: {
            left: 186,
            top: 0,
            leftUnit: "px",
            topUnit: "px",
            right: "",
            bottom: "",
            transform: "",
          },
          keepMinHeight: true,
        },
        allowSorting: false,
        limit: 100,
        columns: [
          {
            id: "e88e3ffe-e804-4481-b18d-24ebd22cd2ba",
            Header: "First Name",
            columns: [],
            isVisible: true,
            meta: {
              role: "field",
              field: {
                label: "First Name",
                value: "FirstName",
                updateable: true,
                createable: true,
                type: "string",
                referenceTo: [],
                relationshipName: null,
                calculated: false,
              },
            },
          },
          {
            id: "bbd31057-5f99-4cac-a03a-52d305d9919c",
            Header: "Last Name",
            columns: [],
            isVisible: true,
            meta: {
              role: "field",
              field: {
                label: "Last Name",
                value: "LastName",
                updateable: true,
                createable: true,
                type: "string",
                referenceTo: [],
                relationshipName: null,
                calculated: false,
              },
            },
          },
          {
            id: "189d99c1-05ea-41a0-a060-22fccb712127",
            Header: "Email",
            columns: [],
            isVisible: true,
            meta: {
              role: "field",
              field: {
                label: "Email",
                value: "Email",
                updateable: true,
                createable: true,
                type: "email",
                referenceTo: [],
                relationshipName: null,
                calculated: false,
              },
            },
          },
        ],
        object: {
          label: "Contact",
          value: "Contact",
        },
      },
      children: [],
      parent: "s4",
    },
    s5: {
      type: "Strip",
      props: {
        styleRef: "s5",
      },
      children: ["e13"],
      parent: null,
    },
    e13: {
      type: "Form",
      props: {
        styleRef: "e13",
        showSubmitButton: false,
        __v: 2,
        lg: {
          rows: "20",
          cols: "2",
          usePageBreak: false,
          pageBreak: 9,
          gridArea: "Col1",
          position: {
            left: 291,
            top: 15,
            leftUnit: "px",
            topUnit: "px",
            right: "",
            bottom: "",
            transform: "",
          },
          children: {
            row_20: {
              index: 19,
              children: {
                col_20A: {
                  index: 0,
                  children: [],
                },
                col_20B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_10: {
              index: 9,
              children: {
                col_10A: {
                  index: 0,
                  children: [],
                },
                col_10B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_11: {
              index: 10,
              children: {
                col_11A: {
                  index: 0,
                  children: [],
                },
                col_11B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_12: {
              index: 11,
              children: {
                col_12A: {
                  index: 0,
                  children: [],
                },
                col_12B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_13: {
              index: 12,
              children: {
                col_13A: {
                  index: 0,
                  children: [],
                },
                col_13B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_14: {
              index: 13,
              children: {
                col_14A: {
                  index: 0,
                  children: [],
                },
                col_14B: {
                  index: 1,
                  children: ["e16"],
                },
              },
            },
            row_15: {
              index: 14,
              children: {
                col_15A: {
                  index: 0,
                  children: [],
                },
                col_15B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_16: {
              index: 15,
              children: {
                col_16A: {
                  index: 0,
                  children: [],
                },
                col_16B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_17: {
              index: 16,
              children: {
                col_17A: {
                  index: 0,
                  children: [],
                },
                col_17B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_18: {
              index: 17,
              children: {
                col_18A: {
                  index: 0,
                  children: [],
                },
                col_18B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_1: {
              index: 0,
              children: {
                col_1A: {
                  index: 0,
                  children: [],
                },
                col_1B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_19: {
              index: 18,
              children: {
                col_19A: {
                  index: 0,
                  children: ["e17"],
                },
                col_19B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_2: {
              index: 1,
              children: {
                col_2A: {
                  index: 0,
                  children: [],
                },
                col_2B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_3: {
              index: 2,
              children: {
                col_3A: {
                  index: 0,
                  children: ["e14"],
                },
                col_3B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_4: {
              index: 3,
              children: {
                col_4A: {
                  index: 0,
                  children: [],
                },
                col_4B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_5: {
              index: 4,
              children: {
                col_5A: {
                  index: 0,
                  children: [],
                },
                col_5B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_6: {
              index: 5,
              children: {
                col_6A: {
                  index: 0,
                  children: [],
                },
                col_6B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_7: {
              index: 6,
              children: {
                col_7A: {
                  index: 0,
                  children: [],
                },
                col_7B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_8: {
              index: 7,
              children: {
                col_8A: {
                  index: 0,
                  children: [],
                },
                col_8B: {
                  index: 1,
                  children: [],
                },
              },
            },
            row_9: {
              index: 8,
              children: {
                col_9A: {
                  index: 0,
                  children: ["e15"],
                },
                col_9B: {
                  index: 1,
                  children: [],
                },
              },
            },
          },
          isHidden: false,
        },
      },
      children: ["e14", "e15", "e16", "e17"],
      parent: "s5",
    },
    e16: {
      type: "FormField",
      props: {
        control: "datetime",
        format: {
          value: "YYYY-MM-DDThh:mm:ssZ",
        },
        lg: {
          value: "",
          label: "Datetime field",
          placeholder: "Datetime field",
          variant: "standard",
          gridArea: "",
          position: {
            left: 0,
            top: 0,
          },
          hideErrorIndicator: false,
          isHidden: false,
        },
        styleRef: "e16",
      },
      children: [],
      parent: "e13",
    },
    e17: {
      type: "FormField",
      props: {
        control: "fileupload",
        lg: {
          value: "",
          label: "Choose files",
          placeholder: "",
          variant: "dropzone",
          gridArea: "",
          position: {
            left: 0,
            top: 0,
          },
          hideErrorIndicator: false,
          isHidden: false,
        },
        styleRef: "e17",
      },
      children: [],
      parent: "e13",
    },
    e14: {
      type: "FormField",
      props: {
        control: "text",
        lg: {
          value: "",
          label: "Text field",
          placeholder: "Text field",
          variant: "standard",
          gridArea: "",
          position: {
            left: 0,
            top: 0,
          },
          hideErrorIndicator: false,
          isHidden: false,
        },
        styleRef: "e14",
      },
      children: [],
      parent: "e13",
    },
    e15: {
      type: "FormField",
      props: {
        control: "email",
        lg: {
          value: "",
          label: "Email field",
          placeholder: "Email field",
          variant: "standard",
          gridArea: "",
          position: {
            left: 0,
            top: 0,
          },
          hideErrorIndicator: false,
          isHidden: false,
        },
        styleRef: "e15",
      },
      children: [],
      parent: "e13",
    },
    s6: {
      type: "Strip",
      props: {
        styleRef: "s6",
      },
      children: ["e18"],
      parent: null,
    },
    e18: {
      type: "Image",
      props: {
        lg: {
          src: "https://d3255hq6rclyj1.cloudfront.net/6804eb45f76f6a6d18795571_ftusergal_.gif",
          alt: "",
          gridArea: "Col1",
          position: {
            left: 185,
            top: 76,
            leftUnit: "px",
            topUnit: "px",
            right: "",
            bottom: "",
            transform: "",
          },
          isHidden: false,
        },
        styleRef: "e18",
      },
      children: [],
      parent: "s6",
    },
    s7: {
      type: "Strip",
      props: {
        styleRef: "s7",
      },
      children: ["e19"],
      parent: null,
    },
    e19: {
      type: "Typography",
      props: {
        lg: {
          text: "BIG BIG BIG BIG BIG BIG BIG",
          variant: "title",
          gridArea: "Col1",
          position: {
            maxWidth: "",
            width: 576.833251953125,
            left: 357,
            height: 200,
            widthUnit: "px",
            leftUnit: "px",
            bottom: "",
            heightUnit: "px",
            transform: "",
            disableInherit: true,
            minWidth: "",
            top: 238,
            minWidthUnit: "px",
            topUnit: "px",
            right: "",
          },
          isHidden: false,
        },
        styleRef: "e19",
      },
      children: [],
      parent: "s7",
    },
    s8: {
      type: "Strip",
      props: {
        styleRef: "s8",
      },
      children: ["e20"],
      parent: null,
    },
    e20: {
      type: "FormField",
      props: {
        control: "richtextarea",
        lg: {
          value:
            '<h3 data-prosemirror-content-type="node" data-prosemirror-node-name="heading" data-prosemirror-node-block="true" data-pm-slice="0 0 []"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">Problem</strong></h3> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true">[Brief description of the issue]</p> <hr data-prosemirror-content-type="node" data-prosemirror-node-name="rule" data-prosemirror-node-block="true" /> <h3 data-prosemirror-content-type="node" data-prosemirror-node-name="heading" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">Recreation Steps</strong></h3> <ol class="ak-ol" start="1" data-prosemirror-content-type="node" data-prosemirror-node-name="orderedList" data-prosemirror-node-block="true"> <li data-prosemirror-content-type="node" data-prosemirror-node-name="listItem" data-prosemirror-node-block="true"> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true">[Step 1]</p> </li> <li data-prosemirror-content-type="node" data-prosemirror-node-name="listItem" data-prosemirror-node-block="true"> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true">[Step 2]</p> </li> <li data-prosemirror-content-type="node" data-prosemirror-node-name="listItem" data-prosemirror-node-block="true"> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true">[Step 3]</p> </li> <li data-prosemirror-content-type="node" data-prosemirror-node-name="listItem" data-prosemirror-node-block="true"> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true">[Additional steps as needed]</p> </li> </ol> <hr data-prosemirror-content-type="node" data-prosemirror-node-name="rule" data-prosemirror-node-block="true" /> <h3 data-prosemirror-content-type="node" data-prosemirror-node-name="heading" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">Actual Result (Current behavior)</strong></h3> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true">[Describe the behavior observed when the issue occurs]</p> <hr data-prosemirror-content-type="node" data-prosemirror-node-name="rule" data-prosemirror-node-block="true" /> <h3 data-prosemirror-content-type="node" data-prosemirror-node-name="heading" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">Expected Result (Desired behavior)</strong></h3> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true">[Describe the expected behavior, or how it should work]</p> <hr data-prosemirror-content-type="node" data-prosemirror-node-name="rule" data-prosemirror-node-block="true" /> <h3 data-prosemirror-content-type="node" data-prosemirror-node-name="heading" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">Details</strong></h3> <ul class="ak-ul" data-prosemirror-content-type="node" data-prosemirror-node-name="bulletList" data-prosemirror-node-block="true"> <li data-prosemirror-content-type="node" data-prosemirror-node-name="listItem" data-prosemirror-node-block="true"> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">Builder Link:</strong> [Provide a link if relevant]</p> </li> <li data-prosemirror-content-type="node" data-prosemirror-node-name="listItem" data-prosemirror-node-block="true"> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">Published/Preview Link:</strong> [Provide the published/preview link if applicable]</p> </li> <li data-prosemirror-content-type="node" data-prosemirror-node-name="listItem" data-prosemirror-node-block="true"> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">Recreation Video:</strong> [Provide the video link if applicable]</p> </li> </ul> <hr data-prosemirror-content-type="node" data-prosemirror-node-name="rule" data-prosemirror-node-block="true" /> <h3 data-prosemirror-content-type="node" data-prosemirror-node-name="heading" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">Environment Details</strong></h3> <ul class="ak-ul" data-prosemirror-content-type="node" data-prosemirror-node-name="bulletList" data-prosemirror-node-block="true"> <li data-prosemirror-content-type="node" data-prosemirror-node-name="listItem" data-prosemirror-node-block="true"> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">Device:</strong> [Device type where the issue was observed]</p> </li> <li data-prosemirror-content-type="node" data-prosemirror-node-name="listItem" data-prosemirror-node-block="true"> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">Operating System:</strong> [OS version]</p> </li> <li data-prosemirror-content-type="node" data-prosemirror-node-name="listItem" data-prosemirror-node-block="true"> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">Browser:</strong> [Browser name and version]</p> </li> <li data-prosemirror-content-type="node" data-prosemirror-node-name="listItem" data-prosemirror-node-block="true"> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">User Access:</strong> [User role/access level]</p> </li> </ul> <hr data-prosemirror-content-type="node" data-prosemirror-node-name="rule" data-prosemirror-node-block="true" /> <h3 data-prosemirror-content-type="node" data-prosemirror-node-name="heading" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">Additional Details</strong></h3> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true">[Include any other relevant information such as logs, console messages, document templates, etc. that may help in recreating or diagnosing the issue.]<br /><br /></p> <hr data-prosemirror-content-type="node" data-prosemirror-node-name="rule" data-prosemirror-node-block="true" /> <h3 data-prosemirror-content-type="node" data-prosemirror-node-name="heading" data-prosemirror-node-block="true"><strong data-prosemirror-content-type="mark" data-prosemirror-mark-name="strong">QA Notes</strong></h3> <p data-prosemirror-content-type="node" data-prosemirror-node-name="paragraph" data-prosemirror-node-block="true">[Include any other instructions or considerations for QA to follow when verifying the fix.]</p>',
          label: "Rich textarea field",
          placeholder: "Rich textarea field",
          variant: "standard",
          gridArea: "Col1",
          position: {
            left: 198,
            top: 54,
            leftUnit: "px",
            topUnit: "px",
            right: "",
            bottom: "",
            transform: "",
          },
          hideErrorIndicator: false,
          isHidden: false,
        },
        styleRef: "e20",
      },
      children: [],
      parent: "s8",
    },
  },
  Grid: ["s1", "s3", "s4", "s5", "s6", "s7", "s8"],
  styles: {
    s1: {
      type: "Strip",
      lg: {
        columns: 1,
        rows: 1,
        areas: [["Col1"]],
        root: {
          minHeight: 641,
          minHeightUnit: "px",
        },
        row0: 641,
        row0Unit: "px",
        ft__Col1: {
          backgroundColor: "rgba(104,190,255, 1)",
        },
      },
    },
    e10: {
      lg: {
        root: {
          width: "180",
          height: "52",
          widthUnit: "px",
          heightUnit: "px",
        },
      },
      type: "Button",
    },
    s3: {
      type: "Strip",
      lg: {
        columns: 1,
        rows: 1,
        areas: [["Col1"]],
        root: {
          minHeight: 1367,
          minHeightUnit: "px",
        },
        ft__Col1: {
          backgroundColor: "#ffe768ff",
        },
        row0: 1367,
        row0Unit: "px",
      },
    },
    e11: {
      lg: {
        root: {
          width: "80",
          height: 1367,
          widthUnit: "%",
          heightUnit: "px",
          minHeight: 1367,
          minHeightUnit: "px",
        },
      },
      type: "Svg",
    },
    s4: {
      type: "Strip",
      lg: {
        columns: 1,
        rows: 1,
        areas: [["Col1"]],
        root: {
          minHeight: 626,
          minHeightUnit: "px",
        },
        ft__Col1: {
          backgroundColor: "#68ff94ff",
        },
        row0: 626,
        row0Unit: "px",
      },
    },
    e12: {
      lg: {
        root: {
          width: 835,
          height: 626,
          widthUnit: "px",
          heightUnit: "px",
          minWidth: 835,
          minWidthUnit: "px",
          minHeight: 626,
          minHeightUnit: "px",
        },
      },
      type: "PowerTable",
    },
    s5: {
      type: "Strip",
      lg: {
        columns: 1,
        rows: 1,
        areas: [["Col1"]],
        root: {
          minHeight: 1275,
          minHeightUnit: "px",
          height: "auto",
        },
        ft__Col1: {
          backgroundColor: "#b268ffff",
        },
        row0: 1275,
        row0Unit: "px",
      },
    },
    e13: {
      lg: {
        root: {
          width: 667,
          height: "200",
          widthUnit: "px",
          heightUnit: "px",
          gridGap: 10,
        },
      },
      type: "Form",
    },
    e16: {
      lg: {
        root: {
          width: "270",
          height: "auto",
          widthUnit: "px",
          heightUnit: "px",
        },
      },
      type: "FormField",
      additionalControls: ["datetime"],
      version: "v1",
    },
    e17: {
      lg: {
        root: {
          width: "270",
          height: "auto",
          widthUnit: "px",
          heightUnit: "px",
        },
      },
      type: "FormField",
      additionalControls: ["fileupload"],
      version: "v1",
    },
    e14: {
      lg: {
        root: {
          width: "270",
          height: "auto",
          widthUnit: "px",
          heightUnit: "px",
        },
      },
      type: "FormField",
      additionalControls: ["text"],
      version: "v1",
    },
    e15: {
      lg: {
        root: {
          width: "270",
          height: "auto",
          widthUnit: "px",
          heightUnit: "px",
        },
      },
      type: "FormField",
      additionalControls: ["email"],
      version: "v1",
    },
    s6: {
      type: "Strip",
      lg: {
        columns: 1,
        rows: 1,
        areas: [["Col1"]],
        root: {
          minHeight: 1032,
          minHeightUnit: "px",
        },
        ft__Col1: {
          backgroundColor: "#ff9f68ff",
        },
        row0: 1032,
        row0Unit: "px",
      },
    },
    e18: {
      lg: {
        root: {
          width: 952,
          height: 952,
          widthUnit: "px",
          heightUnit: "px",
        },
      },
      type: "Image",
    },
    s7: {
      type: "Strip",
      lg: {
        columns: 1,
        rows: 1,
        areas: [["Col1"]],
        root: {
          minHeight: 600,
          minHeightUnit: "px",
        },
        ft__Col1: {
          backgroundColor: "#ff68c4ff",
        },
      },
    },
    e19: {
      lg: {
        root: {
          width: "270",
          height: "auto",
          widthUnit: "px",
          heightUnit: "px",
          fontSize: "72px",
          lineHeight: 100,
        },
      },
      type: "Typography",
    },
    s8: {
      type: "Strip",
      lg: {
        columns: 1,
        rows: 1,
        areas: [["Col1"]],
        root: {
          minHeight: 616,
          minHeightUnit: "px",
        },
        ft__Col1: {
          backgroundColor: "#68ffd9ff",
        },
        row0: 616,
        row0Unit: "px",
      },
    },
    e20: {
      lg: {
        root: {
          width: 971.208251953125,
          height: "400",
          widthUnit: "px",
          heightUnit: "px",
        },
      },
      type: "FormField",
      additionalControls: ["richtextarea"],
      version: "v1",
    },
  },
};

const PDFDocument = require('pdfkit');
const fs = require('fs');
const https = require('https');
const http = require('http');
const path = require('path');
const sharp = require('sharp');
const state = require('./state.json');

function renderPDF({state, page}) {
  return new Promise(async (resolve, reject) => {
    try {
      // Create a new PDF document
      const doc = new PDFDocument({
        size: 'A4',
        margin: 50
      });
      
      // Track current Y position for layout
      let currentY = 50;
      const pageWidth = doc.page.width - 100; // Account for margins
      
      // Helper function to download image from URL
      function downloadImage(url) {
        return new Promise((resolve, reject) => {
          const protocol = url.startsWith('https:') ? https : http;
          
          // Set timeout for image download
          const timeout = 10000; // 10 seconds
          
          const options = {
            headers: {
              'User-Agent': 'Mozilla/5.0 (compatible; PDF-Generator/1.0)'
            },
            timeout: timeout
          };
          
          const request = protocol.get(url, options, (response) => {
            if (response.statusCode === 301 || response.statusCode === 302) {
              // Handle redirects
              const redirectUrl = response.headers.location;
              if (redirectUrl) {
                downloadImage(redirectUrl).then(resolve).catch(reject);
                return;
              }
            }
            
            if (response.statusCode !== 200) {
              reject(new Error(`Failed to download image: ${response.statusCode}`));
              return;
            }
            
            const chunks = [];
            response.on('data', (chunk) => chunks.push(chunk));
            response.on('end', () => {
              const buffer = Buffer.concat(chunks);
              resolve(buffer);
            });
            response.on('error', (err) => reject(err));
          });
          
          request.on('error', (err) => reject(err));
          request.on('timeout', () => {
            request.destroy();
            reject(new Error('Image download timeout'));
          });
          
          // Set timeout manually for older Node.js versions
          request.setTimeout(timeout, () => {
            request.destroy();
            reject(new Error('Image download timeout'));
          });
        });
      }
      
      // Helper function to convert HTML to plain text (simplified)
      function htmlToText(html) {
        if (!html) return '';
        return html
          .replace(/<[^>]*>/g, '') // Remove HTML tags
          .replace(/&nbsp;/g, ' ')
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .trim();
      }
      
      // Helper function to render HTML content as formatted PDF
      function renderHtmlContent(html, x, y, maxWidth, scale = 1) {
        if (!html) return y;
        
        let currentY = y;
        
        // Simple HTML parser for common rich text elements
        const elements = parseHtmlElements(html);
        
        for (const element of elements) {
          currentY = renderHtmlElement(element, x, currentY, maxWidth, scale);
          currentY += Math.max(2, 5 * scale); // Small spacing between elements
        }
        
        return currentY;
      }
      
      function parseHtmlElements(html) {
        const elements = [];
        
        // Clean up the HTML first
        html = html.replace(/&nbsp;/g, ' ')
                  .replace(/&amp;/g, '&')
                  .replace(/&lt;/g, '<')
                  .replace(/&gt;/g, '>');
        
        // Match different HTML elements
        const patterns = [
          { tag: 'h1', regex: /<h1[^>]*>(.*?)<\/h1>/gi, fontSize: 18, bold: true },
          { tag: 'h2', regex: /<h2[^>]*>(.*?)<\/h2>/gi, fontSize: 16, bold: true },
          { tag: 'h3', regex: /<h3[^>]*>(.*?)<\/h3>/gi, fontSize: 14, bold: true },
          { tag: 'h4', regex: /<h4[^>]*>(.*?)<\/h4>/gi, fontSize: 12, bold: true },
          { tag: 'p', regex: /<p[^>]*>(.*?)<\/p>/gi, fontSize: 10, bold: false },
          { tag: 'ol', regex: /<ol[^>]*>(.*?)<\/ol>/gi, type: 'ordered-list' },
          { tag: 'ul', regex: /<ul[^>]*>(.*?)<\/ul>/gi, type: 'unordered-list' },
          { tag: 'hr', regex: /<hr[^>]*\/?>/gi, type: 'separator' }
        ];
        
        let position = 0;
        let matches = [];
        
        // Find all matches with their positions
        for (const pattern of patterns) {
          let match;
          pattern.regex.lastIndex = 0;
          while ((match = pattern.regex.exec(html)) !== null) {
            matches.push({
              type: pattern.type || 'text',
              content: match[1] || '',
              fontSize: pattern.fontSize || 10,
              bold: pattern.bold || false,
              start: match.index,
              end: match.index + match[0].length,
              tag: pattern.tag
            });
          }
        }
        
        // Sort by position
        matches.sort((a, b) => a.start - b.start);
        
        // Filter out overlapping matches (keep the first one)
        const filtered = [];
        let lastEnd = 0;
        
        for (const match of matches) {
          if (match.start >= lastEnd) {
            filtered.push(match);
            lastEnd = match.end;
          }
        }
        
        return filtered;
      }
      
      function renderHtmlElement(element, x, y, maxWidth, scale = 1) {
        let currentY = y;
        
        switch (element.type) {
          case 'text':
            const cleanText = element.content.replace(/<[^>]*>/g, '').trim();
            if (cleanText) {
              doc.fontSize(Math.max(6, element.fontSize * scale))
                 .fillColor('black');
              
              if (element.bold) {
                doc.font('Helvetica-Bold');
              } else {
                doc.font('Helvetica');
              }
              
              doc.text(cleanText, x, currentY, { 
                width: maxWidth, 
                align: 'left',
                lineGap: Math.max(1, 3 * scale)
              });
              
              currentY = doc.y + Math.max(2, 5 * scale);
            }
            break;
            
          case 'ordered-list':
          case 'unordered-list':
            currentY = renderList(element.content, x, currentY, maxWidth, element.type === 'ordered-list', scale);
            break;
            
          case 'separator':
            // Draw a horizontal line
            doc.strokeColor('gray')
               .lineWidth(1)
               .moveTo(x, currentY + 5)
               .lineTo(x + maxWidth, currentY + 5)
               .stroke();
            currentY += Math.max(10, 15 * scale);
            break;
        }
        
        return currentY;
      }
      
      function renderList(listHtml, x, y, maxWidth, isOrdered, scale = 1) {
        let currentY = y;
        const listItems = listHtml.match(/<li[^>]*>(.*?)<\/li>/gi);
        
        if (listItems) {
          doc.fontSize(Math.max(6, 9 * scale)).fillColor('black').font('Helvetica');
          
          listItems.forEach((item, index) => {
            const content = item.replace(/<li[^>]*>|<\/li>/gi, '').replace(/<[^>]*>/g, '').trim();
            
            if (content) {
              const bullet = isOrdered ? `${index + 1}.` : '•';
              const indentX = x + Math.max(10, 15 * scale);
              
              // Render bullet/number
              doc.text(bullet, x, currentY);
              
              // Render content
              doc.text(content, indentX, currentY, { 
                width: maxWidth - Math.max(10, 15 * scale), 
                align: 'left' 
              });
              
              currentY = doc.y + Math.max(2, 3 * scale);
            }
          });
        }
        
        return currentY + Math.max(3, 5 * scale);
      }
      
      // Helper function to get element state data
      function getElementValue(elementId) {
        return state?.state?.p2?.[elementId] || '';
      }
      
      // Helper function to estimate element height
      function estimateElementHeight(elementId) {
        const elementData = page.elements[elementId];
        if (!elementData) return 30;
        
        switch (elementData.type) {
          case 'Button':
            return 40;
          case 'Typography':
            const text = elementData.props?.lg?.text || '';
            const variant = elementData.props?.lg?.variant || 'body';
            let baseHeight = variant === 'title' ? 60 : 40;
            // Estimate based on text length
            return baseHeight + Math.ceil(text.length / 80) * 15;
          case 'Image':
            return 320; // Max image height + spacing
          case 'FormField':
            const control = elementData.props?.control;
            if (control === 'richtextarea') {
              const value = getElementValue(elementId);
              const textLength = value ? value.length : 0;
              return Math.min(400, 100 + Math.ceil(textLength / 200) * 20);
            }
            return 40;
          case 'PowerTable':
            const tableData = getElementValue(elementId);
            const rowCount = tableData?.value?.length || 0;
            return Math.min(500, 80 + (Math.min(rowCount, 10) * 15));
          case 'Form':
            const children = elementData.children || [];
            let formHeight = 50; // Header
            // Estimate grid height (2 columns, so divide by 2)
            const estimatedRows = Math.ceil(children.length / 2);
            formHeight += estimatedRows * 40;
            return Math.min(600, formHeight);
          default:
            return 30;
        }
      }
      
      // Smart page break function
      async function checkAndAddPageBreak(elementId) {
        const estimatedHeight = estimateElementHeight(elementId);
        const availableSpace = doc.page.height - currentY - 50; // 50px bottom margin
        
        // Only add page break if estimated content definitely won't fit (with some buffer)
        if (estimatedHeight > availableSpace + 20 && currentY > 150) {
          console.log(`Element page break: ${elementId} needs ${estimatedHeight}px, only ${availableSpace}px available`);
          doc.addPage();
          currentY = 50;
        }
      }
      
      // Check if strip needs page break before rendering separator
      async function checkStripPageBreak(children) {
        if (children.length === 0) return;
        
        // Get the first element to estimate minimum space needed
        const firstElementId = children[0];
        const firstElementHeight = estimateElementHeight(firstElementId);
        const separatorHeight = 30; // Height of "--- Section ---" + spacing
        const totalNeeded = separatorHeight + firstElementHeight;
        const availableSpace = doc.page.height - currentY - 50; // 50px bottom margin
        
        // If separator + first element won't fit, break now
        if (totalNeeded > availableSpace && currentY > 100) {
          console.log(`Strip page break: Need ${totalNeeded}px (separator + first element), only ${availableSpace}px available`);
          doc.addPage();
          currentY = 50;
        }
      }
      
      // Helper function to render different element types
      async function renderElement(element, elementId) {
        const elementData = page.elements[elementId];
        const styles = page.styles[elementId];
        
        if (!elementData) return;
        
        // Add some spacing between elements
        currentY += 20;
        
        switch (elementData.type) {
          case 'Button':
            renderButton(elementData, styles);
            break;
          case 'Typography':
            renderTypography(elementData, styles);
            break;
          case 'FormField':
            renderFormField(elementData, styles, elementId);
            break;
          case 'PowerTable':
            renderPowerTable(elementData, styles, elementId);
            break;
          case 'Image':
            await renderImage(elementData, styles);
            break;
          case 'Form':
            await renderForm(elementData, styles, elementId);
            break;
          default:
            // For unhandled types, just add a placeholder
            doc.fontSize(10).fillColor('gray').text(`[${elementData.type}]`, 50, currentY);
            currentY += 15;
        }
      }
      
      function renderButton(elementData, styles) {
        const text = elementData.props?.lg?.text || 'Button';
        doc.fontSize(12)
           .fillColor('blue')
           .text(`[Button: ${text}]`, 50, currentY);
        currentY += 20;
      }
      
      function renderTypography(elementData, styles) {
        const text = elementData.props?.lg?.text || '';
        const variant = elementData.props?.lg?.variant || 'body';
        
        let fontSize = 12;
        if (variant === 'title') fontSize = 24;
        else if (variant === 'heading') fontSize = 18;
        
        doc.fontSize(fontSize)
           .fillColor('black')
           .text(text, 50, currentY, { width: pageWidth, align: 'left' });
        
        currentY += fontSize + 10;
      }
      
      function renderFormField(elementData, styles, elementId) {
        const label = elementData.props?.lg?.label || 'Field';
        const control = elementData.props?.control || 'text';
        const value = getElementValue(elementId);
        
        // Render label
        doc.fontSize(10)
           .fillColor('gray')
           .text(label + ':', 50, currentY);
        currentY += 15;
        
        // Render value based on control type
        if (control === 'richtextarea') {
          if (value) {
            currentY = renderHtmlContent(value, 60, currentY, pageWidth - 10);
          } else {
            doc.fontSize(11)
               .fillColor('gray')
               .text('[No content]', 60, currentY);
            currentY += 20;
          }
        } else {
          doc.fontSize(11)
             .fillColor('black')
             .text(value || '[Empty]', 60, currentY);
          currentY += 20;
        }
      }
      
      function renderPowerTable(elementData, styles, elementId) {
        const tableData = getElementValue(elementId);
        const columns = elementData.props?.columns || [];
        
        doc.fontSize(14)
           .fillColor('black')
           .text('Contact Table', 50, currentY);
        currentY += 25;
        
        if (tableData && tableData.value && columns.length > 0) {
          // Render table headers
          let xPos = 50;
          const colWidth = pageWidth / columns.length;
          
          doc.fontSize(10).fillColor('gray');
          columns.forEach((col, index) => {
            doc.text(col.Header, xPos, currentY, { width: colWidth - 10 });
            xPos += colWidth;
          });
          currentY += 20;
          
          // Render table rows
          const rowCount = Math.min(tableData.value.length, 10); // Limit rows for PDF
          for (let i = 0; i < rowCount; i++) {
            xPos = 50;
            doc.fontSize(9).fillColor('black');
            
            columns.forEach((col) => {
              const fieldId = col.id;
              const cellValue = tableData[fieldId] ? tableData[fieldId][i] || '' : '';
              doc.text(cellValue, xPos, currentY, { width: colWidth - 10 });
              xPos += colWidth;
            });
            currentY += 15;
          }
          
          if (tableData.value.length > 10) {
            doc.fontSize(9).fillColor('gray')
               .text(`... and ${tableData.value.length - 10} more rows`, 50, currentY);
            currentY += 15;
          }
        }
        
        currentY += 10;
      }
      
      async function renderImage(elementData, styles) {
        const src = elementData.props?.lg?.src || '';
        
        if (!src) {
          doc.fontSize(10)
             .fillColor('gray')
             .text('[No image source]', 50, currentY);
          currentY += 30;
          return;
        }
        
        try {
          console.log(`Downloading image: ${src}`);
          let imageBuffer = await downloadImage(src);
          
          // Detect actual image format from buffer headers
          const actualFormat = detectImageFormat(imageBuffer);
          if (!actualFormat) {
            throw new Error('Could not detect image format from downloaded data');
          }
          
          console.log(`Detected image format: ${actualFormat}`);
          
          // Convert unsupported formats to PNG using Sharp
          if (actualFormat === 'GIF' || !['JPEG', 'PNG', 'PDF'].includes(actualFormat)) {
            console.log(`Converting ${actualFormat} to PNG for PDF compatibility...`);
            try {
              imageBuffer = await sharp(imageBuffer)
                .png()
                .toBuffer();
              console.log('Successfully converted image to PNG');
            } catch (convertError) {
              throw new Error(`Failed to convert ${actualFormat} to PNG: ${convertError.message}`);
            }
          }
          
          // Calculate image dimensions to fit within page width
          const maxWidth = pageWidth * 0.8; // Use 80% of page width
          const maxHeight = 300; // Maximum height
          
          // Add the image to PDF
          doc.image(imageBuffer, 50, currentY, {
            fit: [maxWidth, maxHeight],
            align: 'left'
          });
          
          console.log(`Successfully embedded image in PDF`);
          
          // Update currentY position based on image height
          // Note: PDFKit doesn't provide exact dimensions after fit, so we estimate
          currentY += maxHeight + 20;
          
        } catch (error) {
          console.error(`Failed to load image ${src}:`, error.message);
          // Fallback to text placeholder
          doc.fontSize(10)
             .fillColor('red')
             .text(`[Image failed to load: ${error.message}]`, 50, currentY, { 
               width: pageWidth, 
               align: 'left' 
             });
          currentY += 40;
        }
      }
      
      // Helper function to detect image format from buffer
      function detectImageFormat(buffer) {
        if (buffer.length < 8) return null;
        
        // Check for JPEG
        if (buffer[0] === 0xFF && buffer[1] === 0xD8) {
          return 'JPEG';
        }
        
        // Check for PNG
        if (buffer[0] === 0x89 && buffer[1] === 0x50 && 
            buffer[2] === 0x4E && buffer[3] === 0x47) {
          return 'PNG';
        }
        
        // Check for GIF
        if (buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46) {
          return 'GIF';
        }
        
        // Check for PDF
        if (buffer[0] === 0x25 && buffer[1] === 0x50 && 
            buffer[2] === 0x44 && buffer[3] === 0x46) {
          return 'PDF';
        }
        
        return null;
      }
      
      async function renderForm(elementData, styles, elementId) {
        const children = elementData.children || [];
        const gridLayout = elementData.props?.lg?.children || {};
        const cols = parseInt(elementData.props?.lg?.cols) || 1;
        const rows = parseInt(elementData.props?.lg?.rows) || 1;
        
        doc.fontSize(14)
           .fillColor('black')
           .text('Form', 50, currentY);
        currentY += 20;
        
        // If we have grid layout information, render as table
        if (Object.keys(gridLayout).length > 0 && cols > 1) {
          await renderFormAsTable(gridLayout, cols, rows, children);
        } else {
          // Fallback to sequential rendering
          for (const childId of children) {
            await checkAndAddPageBreak(childId);
            await renderElement(page.elements[childId], childId);
          }
        }
      }
      
      async function renderFormAsTable(gridLayout, cols, rows, allChildren) {
        // Create a matrix to represent the grid
        const grid = Array(rows).fill(null).map(() => Array(cols).fill(null));
        
        // Populate the grid with child elements
        Object.keys(gridLayout).forEach(rowKey => {
          const rowData = gridLayout[rowKey];
          const rowIndex = rowData.index;
          
          if (rowIndex < rows && rowData.children) {
            Object.keys(rowData.children).forEach(colKey => {
              const colData = rowData.children[colKey];
              const colIndex = colData.index;
              
              if (colIndex < cols && colData.children && colData.children.length > 0) {
                grid[rowIndex][colIndex] = colData.children[0]; // Take first child element
              }
            });
          }
        });
        
        // Calculate column width
        const tableWidth = pageWidth * 0.9;
        const colWidth = tableWidth / cols;
        const startX = 50;
        const cellPadding = 10;
        
        // Add table header
        doc.fontSize(12)
           .fillColor('gray')
           .text('Form Layout', startX, currentY);
        currentY += 25;
        
        // Render table rows
        for (let rowIndex = 0; rowIndex < rows; rowIndex++) {
          const rowStartY = currentY;
          let maxRowHeight = 0;
          let hasContent = false;
          
          // Check if this row has any content
          for (let colIndex = 0; colIndex < cols; colIndex++) {
            if (grid[rowIndex][colIndex]) {
              hasContent = true;
              break;
            }
          }
          
          // Skip empty rows
          if (!hasContent) continue;
          
          // Draw row separator line
          doc.strokeColor('lightgray')
             .lineWidth(0.5)
             .moveTo(startX, currentY)
             .lineTo(startX + tableWidth, currentY)
             .stroke();
          
          currentY += 5;
          
          // Render each column in this row
          for (let colIndex = 0; colIndex < cols; colIndex++) {
            const cellX = startX + (colIndex * colWidth);
            const elementId = grid[rowIndex][colIndex];
            
            // Draw column separator (except for first column)
            if (colIndex > 0) {
              doc.strokeColor('lightgray')
                 .lineWidth(0.5)
                 .moveTo(cellX, rowStartY)
                 .lineTo(cellX, currentY + 40) // Estimated cell height
                 .stroke();
            }
            
            if (elementId) {
              const elementData = page.elements[elementId];
              if (elementData) {
                // Save current position
                const savedY = currentY;
                
                // Render form field in this cell
                await renderFormFieldInCell(elementData, elementId, cellX + cellPadding, currentY, colWidth - (cellPadding * 2));
                
                // Calculate actual height used
                const cellHeight = currentY - savedY;
                maxRowHeight = Math.max(maxRowHeight, cellHeight);
                
                // Reset Y to row start for next column
                currentY = savedY;
              }
            }
          }
          
          // Move to next row
          currentY += Math.max(maxRowHeight, 30) + 10;
        }
        
        // Draw final bottom border
        doc.strokeColor('lightgray')
           .lineWidth(0.5)
           .moveTo(startX, currentY)
           .lineTo(startX + tableWidth, currentY)
           .stroke();
        
        currentY += 15;
      }
      
      async function renderFormFieldInCell(elementData, elementId, x, y, maxWidth) {
        const label = elementData.props?.lg?.label || 'Field';
        const control = elementData.props?.control || 'text';
        const value = getElementValue(elementId);
        
        // Render label
        doc.fontSize(9)
           .fillColor('gray')
           .text(label + ':', x, y, { width: maxWidth });
        
        const labelHeight = 12;
        
        // Render value based on control type
        if (control === 'richtextarea') {
          if (value) {
            // Use smaller scale for table cells (0.7x size)
            currentY = renderHtmlContent(value, x, y + labelHeight, maxWidth, 0.7);
          } else {
            doc.fontSize(8)
               .fillColor('gray')
               .text('[No content]', x, y + labelHeight, { width: maxWidth });
            currentY = y + labelHeight + 15;
          }
        } else {
          doc.fontSize(8)
             .fillColor('black')
             .text(value || '[Empty]', x, y + labelHeight, { width: maxWidth });
          currentY = y + labelHeight + 15;
        }
      }
      
      // Start rendering the page
      doc.fontSize(20)
         .fillColor('black')
         .text('Generated PDF Report', 50, currentY);
      currentY += 40;
      
      // Process strips in order
      if (page.Grid && Array.isArray(page.Grid)) {
        for (const stripId of page.Grid) {
          const strip = page.elements[stripId];
          if (strip && strip.children && strip.children.length > 0) {
            // Check if we need a page break for the entire strip before rendering separator
            await checkStripPageBreak(strip.children);
            
            // Add strip separator
            doc.fontSize(12)
               .fillColor('blue')
               .text(`--- Section ---`, 50, currentY);
            currentY += 20;
            
            // Render strip children
            for (const childId of strip.children) {
              // Check if we need a page break before rendering each element
              await checkAndAddPageBreak(childId);
              await renderElement(page.elements[childId], childId);
            }
            
            currentY += 10;
          }
        }
      }
      
      // Finalize the PDF
      doc.end();
      
      // Collect PDF data
      const chunks = [];
      doc.on('data', chunk => chunks.push(chunk));
      doc.on('end', () => {
        const pdfBuffer = Buffer.concat(chunks);
        resolve(pdfBuffer);
      });
      doc.on('error', reject);
      
    } catch (error) {
      reject(error);
    }
  });
}

// Updated function call with both state and page
renderPDF({ state, page }).then((pdfBuffer) => {
  // Save the PDF to a file
  fs.writeFileSync('./output-renderer.pdf', pdfBuffer);
  console.log('PDF generated successfully: output-renderer.pdf');
  console.log('PDF size:', pdfBuffer.length, 'bytes');
}).catch(error => {
  console.error('Error generating PDF:', error);
});
