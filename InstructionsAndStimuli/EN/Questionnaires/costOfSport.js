
// Make a first page which will provide detailed instructions for this survey.
// These are instructions with respect to teh time frame the survey refers to.
//
// XX Edit line 141 for the start of the report card

// XX Clean up formatting of matrix dynamic elements (the yes/no questions and their titles are not aligned)

// XXLine 1156 summary of practices and transportation. Make it easier to see and also make sure that you cannot go 
// over the transport number of practices. Right now it gives a negative value. It gets caught when next is pressed, but can it be caught
// as soon as the user goes over?
// XX Move the "So far you have entered ## practices..." Can this become the column title? Instead of "Number of practices?"


// Line 1620, sports earnings make sure there are only two columns, not the calculated row extra column. It looks fine on local but not on remote.
// XX Line 1870, if someone selects able-bodied, then the next two questions are hidden.
// At the start of the receipt make the estimated/predicted costs in BOLD so they stand out a bit
// Make sure that the top buttons are turned off.
// XX (see ClaudeDocs/IsSuggestedQuestions.md): isSuggested property added, wired in html/JATOS/CostOfSport.html.
// Mark a question with isSuggested: SUGGEST_ALL_QUESTIONS (global switch below) to get a soft warning + "Proceed with unanswered question" button.
// Confirm that the data goes to teh database when submit is pressed and the receipt shows up.
// What happens when the browser back is pressed?
// Add a download as PDF button so people can have a copy of their receipt
// The downloaded report card has more detail than just the receipt.
// XX It can include...
// XX -- the practice count and the competition counts --> Add these to the recipt itself.
// "Your sport profile...""
// XX You participated in XX number of practuices, XX number of competitions
// "Cost of sport profile"
// Current receipt info
// Add the name of the sport to the top of the receipt.
// ====================================
// FEEDBACK FROM OCT 13
// XX ensure the current sports are getting to the CSV
// XX In line 540:
          // {
          //   type: "comment",
          //   isSuggested: SUGGEST_ALL_QUESTIONS,
          //   name: "SP_Class_Ex",
          //   title: "Please explain:",
          //   visibleIf: "{SP_Class} = 1",
          //   isRequired: false
          // },
      // if 4/5 is entered here it gets interpretted as a date in Excel. Can this be forced to be 
      // interpretted as a string?
// XX For apparel. equipment and additional eqiuip. Put up to 10 in the CSV file

// XX STarting at EQ_Buy no output values go to teh CSV file!

// XX SP_Earn is written as Yes/No, it shoudl be coded as 1 and 0
// XX Make sure all of the demographic responses are numeric coded.
// XX MISSING HH_SPORT question, see codebook.
// MAKE SURE THE CALCULATED VALUES GET INTO THE CSV FILE!!!!!
// >>> Stop having the CSV file downloaded to the USERS computer. Make sure it goes somewhere else.
// >>> Make sure that the data is easily accessible and downloadable.
// >>> In the PDF output, can the top two boxes be centered like in the online version.
// ====================================
// Notes from 10/20
// XX Add instructions to a page 0
// Make sure the sugest all questions ise to true
// Make sure travel details are in the CSV.
//    Travel amounts are in. To do: Per trip costs*practice numbers
// Make sure data goes to database
// Stop CSV download
// XX Move the Current two sports and past three sports to the end

// XX This would be a new IV (General Sports Participation Profile)
// XX Ability would then become section V
// XX Make Section 1: {SPort Name} Participation Profile
// XX Section I :How did you get into {sport name}?
// XX Section I: "Do you have classification and/or specialty and/or player position in {sport name}?""
// ====================================

// How to make PDF of this questionnaire?
// https://surveyjs.io/pdf-generator?gad_source=1&gad_campaignid=23252761383&gbraid=0AAAAAo0HYCrfGtaRe57eePxaRVY4HIrau&gclid=Cj0KCQjwrs7RBhDuARIsAIVfBD2d8TUVZyLox1uiR6GnoQ9Ebp2-Fdo7TfTcbfZl58eYrclG0Z9bRoMaAiIbEALw_wcB

// ################################################################
// ##### GLOBAL SETTING: SUGGESTED QUESTIONS ######################
// true  = every question with isSuggested: SUGGEST_ALL_QUESTIONS warns when left blank
//         and shows the "Proceed with unanswered question" button (normal use).
// false = no isSuggested warnings at all, so you can click through pages for testing.
// (isRequired questions are not affected. Sport_Curr2 and Sport_Past are not flagged.)
var SUGGEST_ALL_QUESTIONS = false;

var title = "Demographic Questionnaire "
var shortTitle = 'Cost Of Sports'
// All questions use the same direction so enter that single flag as an array of size 1

const json = {
  showProgressBar: "aboveHeader",
  progressBarType: "pages",
  progressBarShowPageNumbers: true,
  progressBarShowPageTitles: false,
  showCompletedPage: true,
  clearInvisibleValues: "none", // This makes sure the calculated values are available when the results are converted to the CSV file.
  // ################################################################
  // ##### CALCULATIONS #############################################
  "calculatedValues": [
    {
      type: "expression",
      name: "SPORTNAME",
      title: "Sport Name XXX",
      displayStyle: "text",
      expression:
        "{CurrentSportName}",
    },
    {
      type: "expression",
      name: "ExpectedCosts",
      title: "Expected Costs",
      expression: "displayValue('Cost_Gen')"
    },
    {
      type: "expression",
      name: "MEMB_ENTR",
      title: "Total Membership, License, Participation & Entrance Costs / YEAR",
      displayStyle: "decimal",
      precision: 2,
      expression: "{Total_Fees_$Y}"
    },
    {
      type: "expression",
      name: "APP_EQUIP",
      title: "Apparel & Equipment / YEAR (Total)",
      displayStyle: "decimal",
      precision: 2,
      expression: "{SP_Equip_APP_$Y_Total}"
    },
    {
      type: "expression",
      name: "COACHING",
      title: "Coaching",
      displayStyle: "decimal",
      precision: 2,
      expression: "{Cost_Coach_$Y} + {Cost_Clinic_$Y}"
    },
    {
      type: "expression",
      name: "TRAVEL",
      title: "Total Travel Costs / YEAR",
      displayStyle: "decimal",
      precision: 2,
      expression: "{TR_Pr_$Y_Total} + {TR_CC_$Y_Total}"
    },
    {
      type: "expression",
      name: "SOCIAL",
      title: "Total Social Costs / YEAR",
      displayStyle: "decimal",
      precision: 2,
      expression:
        "{Total_Practice_Social_cost_$Y}"
    },
    {
      type: "expression",
      name: "TOTAL_DIRECT_COSTS",
      title: "Total Direct Costs",
      displayStyle: "decimal",
      precision: 2,
      expression:
        "{MEMB_ENTR} + {COACHING} + {APP_EQUIP}"
    },
    {
      type: "expression",
      name: "OTHER_ID",
      title: "Other Indirect Costs per Year",
      displayStyle: "decimal",
      precision: 2,
      expression: "{Total_other_indirect_cost_$Y}"
    },
    {
      type: "expression",
      name: "TOTAL_INDIRECT",
      title: "Total Indirect costs",
      displayStyle: "decimal",
      precision: 2,
      expression:
        "{OIC_Total} + {SOCIAL} + {TRAVEL}"
    },
    {
      type: "expression",
      name: "EARNINGS",
      title: "Total Earnings",
      displayStyle: "decimal",
      precision: 2,
      expression: "{SP_Earnings_$Y_Total}"
    },
    {
      type: "expression",
      name: "TOTAL_COSTS_Y",
      title: "TOTAL COST / YEAR",
      displayStyle: "decimal",
      precision: 2,
      expression: "{TOTAL_DIRECT_COSTS} + {TOTAL_INDIRECT} - {EARNINGS}"
    },
    {
      type: "expression",
      name: "TOTAL_PRACTICES",
      title: "TOTAL PRACTICES",
      displayStyle: "decimal",
      precision: 2,
      expression: "{SP_PR_Tot}"
    },
    {
      type: "expression",
      name: "TOTAL_COMPETITIONS",
      title: "TOTAL COMPETITIONS",
      displayStyle: "decimal",
      precision: 2,
      expression: "{SP_CC_ODWithout} + {SP_CC_ODWith} + {SP_CC_TWONIGHTS} + {SP_CC_Multiday} + {SP_CC_Vacations}"
    },
    {
      type: "expression",
      name: "DIRECT_SUPPORT",
      title: "DIRECT_SUPPORT",
      displayStyle: "decimal",
      precision: 2,
      expression: "{SP_Grants_$Y_Total}"
    },
    {
      type: "expression",
      name: "INKIND_SUPPORT",
      title: "INKIND_SUPPORT",
      displayStyle: "decimal",
      precision: 2,
      expression: "{SP_InKind_$Y_Total}"
    },
    {
      type: "expression",
      name: "WOULDLIKE_SUPPORT",
      title: "WOULDLIKE_SUPPORT",
      displayStyle: "decimal",
      precision: 2,
      expression: "{SP_WouldLike_$Y_Total}"
    },
  ],


  // ################################################################
  // ##### REPORT CARD ##############################################
  // #costReport is what downloadCostReport() (in the HTML file) saves to PDF.
  // .no-pdf elements are left out of the PDF; .pdf-only elements appear only in the PDF.
  completedHtml: `
    <div id="costReport" style="font-family: Arial, sans-serif; background:#f7f7fb; min-height:100vh; padding:30px 10px;">
      <div style="max-width: 960px; margin:0 auto;">

        <!-- Title / intro -->
        <div style="background:white; border-radius:12px; padding:20px 24px; box-shadow:0 4px 12px rgba(0,0,0,0.05); margin-bottom:14px;">
          <h2 style="margin:0 0 8px 0; font-size:28px;">Your sport profile for {SPORTNAME}</h2>
          <p style="margin:0; font-size:14px; color:#555;">
          You participated in <strong>{TOTAL_PRACTICES}</strong> practices and <strong>{TOTAL_COMPETITIONS}</strong> competitions over the past year.
          </p>
        </div>
        
        <div style="background:white; border-radius:12px; padding:20px 24px; box-shadow:0 4px 12px rgba(0,0,0,0.05); margin-bottom:14px;">
          <h2 style="margin:0 0 8px 0; font-size:28px;">Results: Annual Cost of Sports</h2>
          <p style="margin:0; font-size:14px; color:#555;">
          <div><span>At the start of this survey you estimated your annual costs of participating in </span><strong>{SPORTNAME}</strong></div> 
          to be around <strong>{ExpectedCosts}</strong>. Below is a summary of your actual costs and earnings related to your sport.
          </p>
        </div>

        <!-- Direct / Indirect cards -->
        <div style="display:flex; flex-wrap:wrap; gap:20px; margin-bottom:14px;">

          <!-- Direct costs -->
          <div style="flex:1 1 280px; background:white; border-radius:12px; padding:18px 20px; box-shadow:0 4px 12px rgba(0,0,0,0.05);">
            <h3 style="margin:0 0 10px 0; font-size:18px;">Direct costs / YEAR</h3>
            <div style="font-size:14px;">
              <div style="display:flex; justify-content:space-between; margin:4px 0;">
                <span>Membership & entrance fees</span>
                <strong>{MEMB_ENTR}</strong>
              </div>
              <div style="display:flex; justify-content:space-between; margin:4px 0;">
                <span>Apparel & equipment</span>
                <strong>{APP_EQUIP}</strong>
              </div>
              <div style="display:flex; justify-content:space-between; margin:4px 0;">
                <span>Coaching</span>
                <strong>{COACHING}</strong>
              </div>
            </div>
            <hr style="margin:10px 0;">
            <div style="display:flex; justify-content:space-between; font-size:15px;">
              <span><strong>Total direct costs</strong></span>
              <span style="font-weight:bold; color:#0052cc;">{TOTAL_DIRECT_COSTS}</span>
            </div>
          </div>

          <!-- Indirect costs -->
          <div style="flex:1 1 280px; background:white; border-radius:12px; padding:18px 20px; box-shadow:0 4px 12px rgba(0,0,0,0.05);">
            <h3 style="margin:0 0 10px 0; font-size:18px;">Indirect costs / YEAR</h3>
            <div style="font-size:14px;">
              <div style="display:flex; justify-content:space-between; margin:4px 0;">
                <span>Travel costs</span>
                <strong>{TRAVEL}</strong>
              </div>
              <div style="display:flex; justify-content:space-between; margin:4px 0;">
                <span>Social costs</span>
                <strong>{SOCIAL}</strong>
              </div>
              <div style="display:flex; justify-content:space-between; margin:4px 0;">
                <span>Other indirect costs</span>
                <strong>{OTHER_ID}</strong>
              </div>
            </div>
            <hr style="margin:10px 0;">
            <div style="display:flex; justify-content:space-between; font-size:15px;">
              <span><strong>Total indirect costs</strong></span>
              <span style="font-weight:bold; color:#14833b;">{TOTAL_INDIRECT}</span>
            </div>
          </div>
        </div>

        <!-- Earnings + equation -->
        <div style="background:white; border-radius:12px; padding:18px 20px; box-shadow:0 4px 12px rgba(0,0,0,0.05); margin-bottom:14px; text-align:center;">
          <div style="display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:16px; font-size:16px; margin-bottom:10px;">
            <span><strong>Direct costs</strong> = {TOTAL_DIRECT_COSTS}</span>
            <span style="font-size:22px;">+</span>
            <span><strong>Indirect costs</strong> = {TOTAL_INDIRECT}</span>
            <span style="font-size:22px;">−</span>
            <span><strong>Sport Earnings</strong> = {EARNINGS}</span>
          </div>
          <div style="font-size:14px; color:#666;">
            This formula is used to calculate your final total cost per year.
          </div>
        </div>

        <!-- Final total card -->
        <div style="background:#ffffff; border-radius:14px; padding:24px 28px; box-shadow:0 6px 16px rgba(0,0,0,0.08); text-align:center;">
          <div style="font-size:20px; letter-spacing:0.06em; text-transform:uppercase; margin-bottom:8px;">
            Total costs / year
          </div>
          <div style="font-size:32px; font-weight:700; color:#001e6b;">
            {TOTAL_COSTS_Y}
          </div>
        </div>



            <div style="background:white; border-radius:12px; padding:18px 20px; box-shadow:0 4px 12px rgba(0,0,0,0.05); margin-bottom:14px; margin-top:14px; text-align:center;">

            <div style="font-size:20px; letter-spacing:0.06em; text-transform:uppercase; margin-bottom:8px;">
                TITLE PLACEHOLDER
            </div>


            <div style="display:block; flex-wrap:wrap; justify-content:center; align-items:center; gap:16px; font-size:16px; margin-bottom:10px;">
            <div style="font-size:14px;">
              <div style="display:flex; justify-content:space-between; margin:4px 0;">
                <span>Annual Direct financial support ($/yr)</span>
                <strong>{DIRECT_SUPPORT}</strong>
              </div>
              <div style="display:flex; justify-content:space-between; margin:4px 0;">
                <span>Annual Goods and services received (estimated $/yr)</span>
                <strong>{INKIND_SUPPORT}</strong>
              </div>
              <div style="display:flex; justify-content:space-between; margin:4px 0;">
                <span>Annual Goods and services would have liked, but could not afford (estimated $/yr)</span>
                <strong>{WOULDLIKE_SUPPORT}</strong>
              </div>
            </div>
          </div>
        </div>

        <p style="margin-top:24px; font-size:13px; color:#777; text-align:center;">
          Thank you for completing the questionnaire. Your responses have been recorded.
        </p>
<!-- ADD additional lines about inkind and for grants subsidaries 
THESE values do not enter into any other calculations. They are just used for informational purposes
in the final report -->

        <!-- Extra information shown only in the PDF (placeholder: fill in later) -->
        <div class="pdf-only" style="display:none; background:white; border-radius:12px; padding:18px 20px; box-shadow:0 4px 12px rgba(0,0,0,0.05); margin-top:24px;">
          <h3 style="margin:0 0 10px 0; font-size:18px;">Additional information</h3>
          <p style="margin:0; font-size:14px; color:#555;">[Placeholder: additional PDF content goes here.]</p>
        </div>

        <!-- Download button (not included in the PDF) -->
        <div class="no-pdf" style="text-align:center; margin-top:20px;">
          <button type="button" onclick="downloadCostReport()" style="background:#001e6b; color:white; border:none; border-radius:8px; padding:12px 24px; font-size:16px; cursor:pointer;">
            Download PDF
          </button>
        </div>

      </div>
    </div>
  `,

  // ################################################################
  // ##### QUESTIONNAIRE ############################################
  pages:
    [
      //make question font size bigger than choices in radiogroups
      // ################################################################
      // ##### SECTION 0    #############################################
      {
        "name": "intro_page",
        "elements": [
          {
            "type": "html",
            "name": "welcome_text",
            "html": "<h3>Introduction and instructions for the survey</h3>" +
            "Please complete this XX-minute online survey, reflecting on your participation in "+
            "<b>one specific sport over the past 12 months.</b>"+
            "<br /><br />The survey covers five areas:<br />" +
            "<ol><li>Your participation in a specific (para)sport</li>"+
            "<li>Costs associated with your sport participation</li>"+
            "<ul>"+
            "<li>Membership and Entrance Fees</li>"+
            "<li>Coaching and Clinics</li>"+
            "<li>Apparel and Equipment</li>"+
            "<li>Travel</li>"+
            "<li>Social</li>"+
            "<li>Other Indirect Costs</li>"+
            "</ul>"+
            "<li>Socio-demographic background</li>"+
            "<li>General sport participation, and</li>"+
            "<li>Ability-related condition.</li></ol>"+
            "After completion of the survey, you will receive a 'cost of sport report'"+
            " with a comprehensive overview of your annual participation-related expenditures "+
            "across various expense categories, allowing you to reflect on your expenditures. "+
            "You will also have the option to download this report for your reference."+
            "<p></p>You must complete the survey in one sitting; if you shut down, you will need to restart."
          }
        ]
      },
      {
        name: "Intro",
        title: "Your Sport",
        elements: [
        
          // {
          //   name: "Sport",
          //   title: "THIS SURVEY IS ABOUT MY PARTICIPATION IN THE FOLLOWING (PARA)SPORT:",
          //   type: "text",
          //   isRequired: false
          // },
          // The following question type creates data that is an array.
          // The array is an array of objects with object names the names of the columns
           {
            type: "matrixdynamic",
            name: "Sport_Curr",
            title: "THIS SURVEY IS ABOUT MY PARTICIPATION IN THE FOLLOWING (PARA)SPORT: " ,
            description: "Context: Non-organized = by yourself or with your family or friends; Community Club = with a team; School / University = competing in a school / university team or doing it at school / university",
            rowCount: 1,
            minRowCount: 1,
            maxRowCount: 1,
            allowAddRows: false,
            allowRemoveRows: false,
            columns: [
              // Change this to a drop-down menu with other. Start with Wheelchair basketball and other
              {
                name: "Sport_Curr01",
                title: "Sport",
                // cellType: "text",
                cellType: "dropdown",                    
                choices: [ {text: "Wheelchair basketball", value: 1}],
                showOtherItem: true,
                isRequired: true,
                width: "25%"
              },
              {
                name: "Context",
                title: "Current context (check all that apply)",
                cellType: "checkbox", // change to select all that apply
                // we will add additional levels here too
                choices: [
                  { "value": 1, "text": "Non-organized" }, // Can this be changed to 1,2,3, as per the code book?
                  { "value": 2, "text": "Community Club" },
                  { "value": 3, "text": "School/University" },
                  { "value": 4, "text": "Provincial team" },
                  { "value": 5, "text": "National team" }
                ],
                isRequired: false,
                isSuggested: SUGGEST_ALL_QUESTIONS,
                width: "40%"
              },
              {
                name: "Level",
                title: "Current level",
                cellType: "radiogroup",
                choices: [
                  { "value": 1, "text": "Mainly recreational" },
                  { "value": 2, "text": "Mainly competitive" },
                  { "value": 3, "text": "Both equally" }
                ],
                isRequired: false,
                isSuggested: SUGGEST_ALL_QUESTIONS,
                width: "35%"
              },
              {
                name: "nY",
                title: "Years",
                cellType: "text",
                maskType: "numeric", 
                maskSettings: {allowNegativeValues: false, precision: 1},
                min: 0,
                max: 99,
                placeholder: "0",
                isRequired: false,
                isSuggested: SUGGEST_ALL_QUESTIONS,
                width: "25%"
              }
            ],
            rows: [{text: "...", value: 'DDD'}]
          },
          {
            type: "expression",
            name: "CurrentSportName",
            title: "Sport Name",
            visible: false,
            expression:
              "{Sport_Curr01_Text}",
          },
         
        ]
      },
      // ################################################################
      // ##### SECTION 1    #############################################
      {
        name: "SportParticipation",
        title: "Section I: {CurrentSportName} Participation Profile",
        elements: [
        
          {
            name: "SP_How",
            type: "text",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            title: "How did you get into {CurrentSportName}?",
            minLength: 10,
            isRequired: false
          },
          {
            type: "radiogroup",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_Class",
            title: "What is your current classification or assigned classification in {CurrentSportName}?",
            isRequired: false,
            colCount: 3,   // horizontal layout for Yes / No / N/A
            choices: [
              { value: 1, text: "I do not have a classification or assigned classification value." },
              { value: 2, text: "I don't know my classification."},
              { value: 3, text: "I have a sport classification or assigned category."}
            ]
          },
          {
            type: "comment",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_Class_Ex",
            title: "Please enter the classification or point value used for you in your sport, whether formally assessed or assigned by your club, league, or sport organization. Examples: 4.5 (wheelchair basketball), S8 (para swimming), T54 (para athletics).",
            visibleIf: "{SP_Class} = 3",
            isRequired: false
          },
          // {
          //   type: "comment",
          //   isSuggested: SUGGEST_ALL_QUESTIONS,
          //   name: "SP_Context_Ex",
          //   title: "Please explain:",
          //   visibleIf: "{SP_Context}= 4",
          //   isRequired: false
          // },
          // {
          //   type: "comment",
          //   isSuggested: SUGGEST_ALL_QUESTIONS,
          //   name: "SP_Level_Ex",
          //   title: "Please explain:",
          //   visibleIf: "{SP_Level}=5",
          //   isRequired: false
          // },
          
          {
            type: "comment",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_Position",
            title: "What is your current player position in {CurrentSportName}?",
            isRequired: false
          },
          {
            type: "comment",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_HighestLevel",
            title: "What is the highest level at which you have ever played in {CurrentSportName}?",
            isRequired: false
          },
          {
            type: "radiogroup",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_Fac",
            title: "The sports facility you mainly play/practice is: ",
            isRequired: false,
            choices: [
              { "value": 1, "text": "No sports facility" },
              { "value": 2, "text": "A public facility (community sport complex run by the city)" },
              { "value": 3, "text": "A school/university facility"},
              { "value": 4, "text": "A private facility (owned by the club or a private person)" },
              { "value": 5, "text": "Other" },
            ]
          },
          {
            type: "comment",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_Fac_Ex",
            title: "Please explain:",
            visibleIf: "{SP_Fac}= 5",
            isRequired: false
          },
          {
            name: "SP_Fac_PC",
            type: "text",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            title: "Can you provide the first 3 characters of the postal code or provide the full name of the city of the facility where you play/practice most frequently?",
            minLength: 3,
            isRequired: false
          },
          // question 10 

          {
            type: "html",
            name: "practice_intro",
            html: `<b>Please tell us about your practices and competitions over the past year for <em>{CurrentSportName}</em>. Answer the practice questions and competition questions separately.</b>`
          },
          {
            type: "matrixdropdown",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "practice_table",
            title: "PRACTICES (TRAINING SESSIONS)",
            description: "For each period, estimate your usual number of practices per week and the hours spent per practice.",
            isRequired: false,
            columns: [
              // can I get a lightgrey placeholder here instead of a default
              { name: "SP_PR_1", title: "Sept–Dec \n (16 weeks)", cellType: "text", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, min: 0, step:0.5, placeholder: '0'},
              { name: "SP_PR_2", title: "Winter Holiday \n (2 weeks)", cellType: "text", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, min: 0, step:0.5, placeholder: '0'},
              { name: "SP_PR_3", title: "Jan–Mar \n (12 weeks)", cellType: "text", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, min: 0, step:0.5, placeholder: '0'},
              { name: "SP_PR_4", title: "Apr–Jun \n (13 weeks)", cellType: "text", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, min: 0, step:0.5, placeholder: '0'},
              { name: "SP_PR_5", title: "Jul–Aug \n  (9 weeks)", cellType: "text", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, min: 0, step:0.5, placeholder: '0'}
            ],
            rows: [
              { value: "FREQ", text: "1. Number of practices per week" },
              //{ value: "NT", text: "2. Practice hours only, per practice" },
              //{ value: "GT", text: "3. Total hours per practice, including travel/changing/socializing" }
              { value: "NT", text: "2. Hours per practice EXCLUDING travel/changing/socializing" },
              { value: "GT", text: "3. Hours per practice INCLUDING travel/changing/socializing" }
            ],
            cellErrorLocation: "bottom",
            verticalAlign: "middle"

          },
          
          // calculation for practice table
          // These expressions work, but they display the results. 
          // This may be good or bad right now.
          {
            type: "expression",
            name: "SP_PR_Tot",
            title: "Total practices last year",
            displayStyle: "decimal",
            precision: 2,
            visible: false,
            expression:
              "{practice_table.FREQ.SP_PR_1} * 16 + " + // keep this idea, but use the new format
              "{practice_table.FREQ.SP_PR_2} * 2  + " +
              "{practice_table.FREQ.SP_PR_3} * 12 + " +
              "{practice_table.FREQ.SP_PR_4} * 13 + " +
              "{practice_table.FREQ.SP_PR_5} * 9"
          },
          {
            type: "expression",
            name: "SP_PR_NT_Tot",
            title: "Total NET hours (all periods)",
            displayStyle: "decimal",
            visible: false,
            precision: 2,
            expression:
              "{practice_table.FREQ.SP_PR_1} * {practice_table.NT.SP_PR_1} * 16 + " +
              "{practice_table.FREQ.SP_PR_2} * {practice_table.NT.SP_PR_2} * 2  + " +
              "{practice_table.FREQ.SP_PR_3} * {practice_table.NT.SP_PR_3} * 12 + " +
              "{practice_table.FREQ.SP_PR_4} * {practice_table.NT.SP_PR_4} * 13 + " +
              "{practice_table.FREQ.SP_PR_5} * {practice_table.NT.SP_PR_5} * 9"
          },
          {
            type: "expression",
            name: "SP_PR_GT_Tot",
            title: "Total GROSS hours (all periods)",
            displayStyle: "decimal",
            precision: 2,
            visible: false,
            expression:
              "{practice_table.FREQ.SP_PR_1} * {practice_table.GT.SP_PR_1} * 16 +" +
              "{practice_table.FREQ.SP_PR_2} * {practice_table.GT.SP_PR_2} * 2  + " +
              "{practice_table.FREQ.SP_PR_3} * {practice_table.GT.SP_PR_3} * 12 + " +
              "{practice_table.FREQ.SP_PR_4} * {practice_table.GT.SP_PR_4} * 13 + " +
              "{practice_table.FREQ.SP_PR_5} * {practice_table.GT.SP_PR_5} * 9"
          },
          // Championships question


          // CHANGE THIS TO BE NUMBER INPUT WITH ZERO AS DEFAULT AND STEP SIZE OF 1.
          {
            "type": "matrixdropdown",
            "name": "COMP_Freq",
            "title": "COMPETITIONS (GAMES, TOURNAMENTS, OR CHAMPIONSHIPS) AND NON-LOCAL PRACTICES",
            description: 'Estimate how many competitions, games, tournaments, or championships and non-local practices you participated in over the past year.',

            "columnMinWidth": "130px",
            "columns": [
              // {
              //   "name": "usage",
              //   "title": "Do you pay?",
              //   "cellType": "radiogroup",
              //   "choices": [ "Yes", "No" ],
              //   "defaultValue": "No"
              // },
              {
                "name": "SP_CC",
                "isSuggested": SUGGEST_ALL_QUESTIONS,
                "title": "How many did you participate in over the past year?",
                "choices": [
                  { "text": "0", "value": 0 },
                  { "text": "1", "value": 1 },
                  { "text": "2", "value": 2 },
                  { "text": "3", "value": 3 },
                  { "text": "4", "value": 4 },
                  { "text": "5", "value": 5 },
                  { "text": "6", "value": 6 },
                  { "text": "7", "value": 7 },
                  { "text": "8", "value": 8 },
                  { "text": "9", "value": 9 },
                  { "text": "10 or more", "value": 10 },
                ],
              },
            ],
            "rows": [
              { "text": "One-day competitions/non-local practices without an overnight stay.", "value": "ODWithout" }, 
              // Using numerical values may make it hard to perform calculations later. 
              // Consider using text values or descriptive labels instead.
              { "text": "One-day competitions/non-local practices with one overnight stay.", "value": "ODWith" },
              { "text": "Competitions/non-local practices with two overnight stays.", "value": "TWONIGHTS" },
              { "text": "Competitions/non-local practices with three or more overnight stays.", "value": "Multiday" },
              { "text": "Vacations (e.g., golf vacation, paraski vacation, the PRIMARY purpose of your travel is to participate in {CurrentSportName}).", "value": "Vacations" }
            ],
            "transposeData": false
          },
          {
            type: "expression",
            name: "SP_CC_ODWithout",
            title: "One Day Comp",
            visible: false,
            expression: "{COMP_Freq.ODWithout.SP_CC}"
          },
          {
            type: "expression",
            name: "SP_CC_ODWith",
            title: "One Day Comp",
            visible: false,
            expression: "{COMP_Freq.ODWith.SP_CC}"
          },
          {
            type: "expression",
            name: "SP_CC_TWONIGHTS",
            title: "Two Overnight Stays",
            visible: false,
            expression: "{COMP_Freq.TWONIGHTS.SP_CC}"
          },
          {
            type: "expression",
            name: "SP_CC_Multiday",
            title: "Multi-day Competitions",
            visible: false,
            expression: "{COMP_Freq.Multiday.SP_CC}"
          },
          {
            type: "expression",
            name: "SP_CC_Vacations",
            title: "Vacations",
            visible: false,
            expression: "{COMP_Freq.Vacations.SP_CC}"
          },
          // {
          //   name: "SP_CC_ODWithout",
          //   type: "text",
          //   inputType: "number",
          //   title: "1. One-day competitions without an overnight stay: On average, how many do you participate in per year?",
          //   min: 0,
          //   isRequired: false
          // },
          // {
          //   name: "SP_CC_ODWith",
          //   type: "text",
          //   inputType: "number",
          //   title: "2. One-day competitions that require an overnight stay: On average, how many do you participate in per year?",
          //   min: 0,
          //   isRequired: false
          // },
          // {
          //   name: "SP_CC_Weekend",
          //   type: "text",
          //   inputType: "number",
          //   title: "3. Weekend competitions (2 nights): On average, how many do you participate in per year?",
          //   min: 0,
          //   isRequired: false
          // },
          // {
          //   name: "SP_CC_Multiday",
          //   type: "text",
          //   inputType: "number",
          //   title: "4. Multi-day competitions (3 or more nights): On average, how many do you participate in per year?",
          //   min: 0,
          //   isRequired: false
          // },
        ]
      },
//       // ################################################################
//       // ##### SECTION II    #############################################
      {
        name: "CostActiveSportParticipation",
        title: "Section II: Cost of Active (Para)Sport Participation",
        elements: [
          //make it two columns
          {
            type: "radiogroup",
            name: "Cost_Gen",
            title: "How much do you think you spend annually on your (para)sport participation?",
            isRequired: false,
            isSuggested: SUGGEST_ALL_QUESTIONS,
            choices: [
              { "value": 1, "text": "less than $100/yr " },
              { "value": 2, "text": "$100 - $249/yr" },
              { "value": 3, "text": "$250 - $499/yr" },
              { "value": 4, "text": "$500 - $749/yr" },
              { "value": 5, "text": "$750 - $999/yr" },
              { "value": 6, "text": "$1,000 - $1,499/yr" },
              { "value": 7, "text": "$1,500 - $2,999/yr" },
              { "value": 8, "text": "$3,000 - $4,999/yr" },
              { "value": 9, "text": "$5,000 - $9,999/yr" },
              { "value": 10, "text": "greater than $10,000/yr" },
            ],
            colCount: 3,
          },
          {
            type: "html",
            name: "membership_subtitle",
            html: `
                <div style="font-weight: bold; font-size: 40px; margin-top: 20px;">
                II.1. Membership and Entrance Fees / Year
                </div>`
          },
          // Can the text in () below be in italics or grey?  
          // One solution could be: to have a column of just text, with no input it just includes the stuff in ()
          // Can the inputType: number be changed so that there are no up/down arrows???
          // Add a column name above the first column???
          // make it say: ANNUAL FEES
          // Can the yes/no responses be centered under their column name

    {
      "type": "matrixdropdown",
      "name": "annual_membership_fees",
      "title": "ANNUAL FEES",
      //"titleLocation": "hidden",
      "columnMinWidth": "130px",
      "columns": [
        {
          "name": "Cost",
          "isSuggested": SUGGEST_ALL_QUESTIONS,
          "title": "Did you pay this fee?",
          "cellType": "radiogroup",
          "choices": [
            {"value": 1, "text": "Yes"}, 
            {"value": 0, "text": "No"}//,
            //{"value": -1, "text": "No, but would have liked to"}

          ],
          //"defaultValue": "No"
        },
        {
          "name": "Cost_$Y",
          "isSuggested": SUGGEST_ALL_QUESTIONS,
          "title": "If yes, how much $/year?",
          "cellType": "text",
          "inputType": "number",
          "enableIf": "{row.Cost} = 1",
          "allowResize": false,
        },
      ],
      "rows": [
        { "text": "Membership fee", "value": "Memb" },
        { "text": "License or registration fee (Paid to a sport governing body, league, or federation to be officially registered, insured, and eligible to participate in organized competition, if not included in the membership fee.)", "value": "Lic" },
        { "text": "Other program fees (If not included in the previous questions.)", "value": "PF" },
        { "text": "Tournament or competition fees (If not included in the membership fee.)", "value": "Comp" }
      ],
      "transposeData": false
    },
      {
          type: "expression",
          name: "Cost_Memb_$Y",
          title: "Estimated annual fees",
          displayStyle: "decimal",
          precision: 2,
          visible: false,
          expression:
            "{annual_membership_fees.Memb.Cost_$Y} + {annual_membership_fees.Lic.Cost_$Y} + {annual_membership_fees.PF.Cost_$Y} + {annual_membership_fees.Comp.Cost_$Y}"
  },
  
// ADD A COLUMN NAME TO COLUMN ONE: 
// PER-USE FEES

          {
      "type": "matrixdropdown",
      "name": "per_use_fees",
      "title": "PER-USE FEES",

      "showHeader": true,
      "columnMinWidth": "130px",
      "columns": [
        {
          "name": "Cost",
          "isSuggested": SUGGEST_ALL_QUESTIONS,
          "title": "Did you pay this fee?",
          "cellType": "radiogroup",
          "choices": [{"value": 1, "text": "Yes"}, {"value": 0, "text": "No"}],
          //"defaultValue": 0
        },
        {
          "name": "Cost_$U",
          "isSuggested": SUGGEST_ALL_QUESTIONS,
          "title": "If yes, average $ per usage?",
          "cellType": "text",
          "inputType": "number",
          "enableIf": "{row.Cost} = 1",
          "allowResize": false,
        },
        {
          "name": "Cost_UY",
          "isSuggested": SUGGEST_ALL_QUESTIONS,
          "title": "How many times per year?",
          "cellType": "text",
          "inputType": "number",
          "enableIf": "{row.Cost} = 1",
          "allowResize": false,
        },
      ],
      "rows": [
        { "text": "Entrance and/or rental fees (e.g., green fee, renting a tennis court, drop-in fee)" , "value": "Entr" }
      ],
      "transposeData": false
    },
    {
        type: "expression",
        name: "Cost_$Y_Entr",
        title: "Estimated annual per use fees",
        displayStyle: "decimal",
        precision: 2,
        visible: false,
        expression:
          "{per_use_fees.Entr.Cost_$U} * {per_use_fees.Entr.Cost_UY}"
    },
        {
        type: "expression",
        name: "Total_Fees_$Y", // THIS GOES INTO THE REPORT CARD AS MEMB-ENTR
        title: "Estimated TOTAL annual membership and per use fees",
        displayStyle: "decimal",
        precision: 2,
        displayStyle: "currency",
        currency: "CAD",
        visible: false,
        expression:
          "{Cost_Memb_$Y} + {Cost_$Y_Entr}"
    },
        ]
      },
      {
        name: "CostActiveSportParticipation",
        title: "Section II.2. Cost of Coaching and Clinics",
        elements: [


          {
                "type": "matrixdropdown",
                "name": "coaching_costs",
                "title": "Coaching and Clinics / Year",
                "titleLocation": "hidden",
                "showHeader": true,
                "columnMinWidth": "130px",
                "columns": [
                  {
                    "name": "Cost",
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "Did you pay this fee?",
                    "cellType": "radiogroup",
                    "choices": [{"value": 1, "text": "Yes"}, {"value": 0, "text": "No"}],
                    //"defaultValue": "No"
                  },
                  {
                    "name": "Cost_$U",
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "If yes, average cost per use",
                    "cellType": "text",
                    "inputType": "number",
                    "enableIf": "{row.Cost} = 1",
                    "allowResize": false,
                  },
                          {
                    "name": "Cost_UY",
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "Number of times per year",
                    "cellType": "text",
                    "inputType": "number",
                    "enableIf": "{row.Cost} = 1",
                    "allowResize": false,
                  },
                ],
                "rows": [
                  { "text": "Additional/private lessons, training or coaching?", "name":"lesson_cost", "value": 'Coach' },
                  { "text": "Clinics regarding your sport practice?","value": 'Clinic' } 
                  
                ],
                "transposeData": false
              },
              {
                type: "expression",
                name: "Cost_Coach_$Y",
                title: "Estimated yearly coaching cost",
                displayStyle: "decimal",
                precision: 2,
                displayStyle: "currency",
                currency: "CAD",
                visible: false,
                expression:
                  "{coaching_costs.Coach.Cost_$U} * {coaching_costs.Coach.Cost_UY}"
                  
              },
              {
                type: "expression",
                name: "Cost_Clinic_$Y",
                title: "Estimated yearly clinic cost",
                displayStyle: "decimal",
                precision: 2,
                displayStyle: "currency",
                currency: "CAD",
                visible: false,
                expression:
                  "{coaching_costs.Clinic.Cost_$U} * {coaching_costs.Clinic.Cost_UY}"  // keep this idea, but use the new format
              },
        ]
      },
      {
        name: "CostActiveSportParticipation",
        title: "Section II.3: Cost of Apparel and Equipment",
        elements: [
          {
            type: "html",
            name: "apparel_subtitle",
            html: `
      <div style="font-weight: bold; font-size: 20px; margin-top: 20px;">
      List ALL a) sports apparel, b) sports equipment, and c) other equipment you currently possess and purchased specifically to play your sport. 
      How much did you pay and how long are you/have you been using this/these item(s)? 
      </div>`
          },

// NOTE: Sept 9
// Sometimes the totals for each table do not show up ion the output file!
          /* ----------------- (a) Sports apparel ----------------- */ //fixed 
          {
            type: "matrixdynamic",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_APP",
            title: "a) Sports apparel (e.g., shoes, pants, shirts …)",
            addRowText: "➕ Add apparel item",
            removeRowText: "➖ Remove",
            minRowCount: 1,
            rowCount: 0,
            showFooter: true,
            columns: [
// ***          // Make sure that only numbers can be entered and NO dashes in the numbers.
              // This prevents someone from entering 11-15
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "Describe", title: "Describe items", cellType: "text", placeholder: "e.g., 6 t-shirts", isRequired: false, width: "35%" },
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "$Total", title: "How much did you pay in total?", cellType: "text", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, placeholder: "e.g., $120", width: "15%" },
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "nY", title: "How many years of expected usage?", cellType: "text", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, placeholder: "e.g., 2 years", min: 0, isRequired: false, width: "15%" },
              {
                name: "$Y",
                title: "Write-off / year (C$)",
                cellType: "expression",
                /* expression:
                  "iif(or({row.SP_APP_Usage} = 0, isEmpty({row.SP_APP_Usage})), 0," +
                  " {row.SP_APP_Quantity} * {row.SP_APP_$U} / {row.SP_APP_Usage})",
                  */
                expression: "{row.$Total}/{row.nY}",
                displayStyle: "currency",
                currency: "CAD",

                totalType: "sum",
                totalDisplayStyle: "currency",
                currencyDisplay: "code",
                visible: false,
                width: "15%"
              } 
            ],
            footerText: "Sub-total (a)"
          },
          {
            type: "expression",
            name: "SP_APP_$Y_Total",
            title: "Sub-total (a): Total write-off per year (all apparel items)",
            expression: "{SP_APP-total.$Y}",
            //expression: "{SP_APP.SP_APP_Cost}",
            displayStyle: "currency",
            currency: "CAD",
            //currencyDisplay: "code",
            visible: false
          },

//           /* --------------- (b) Sports equipment ----------------- */
          {
            type: "matrixdynamic",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_Equip",
            title: "b) Sports equipment (e.g., skates, golf clubs, bags …)",
            addRowText: "➕ Add equipment item",
            removeRowText: "➖ Remove",
            minRowCount: 1,
            rowCount: 0,
            showFooter: true,
            columns: [
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "Describe", title: "Describe items", cellType: "text", placeholder: "e.g., specialized wheelchair", isRequired: false, width: "35%" },
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "$Total", title: "How much did you pay in total?", cellType: "text", placeholder: "e.g., $5000",maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, width: "15%" },
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "nY", title: "How many years of expected usage?", cellType: "text", placeholder: "e.g., 10 years", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, isRequired: false, width: "15%" },
              {
                name: "$Y",
                title: "Write-off / year (C$)",
                cellType: "expression",
                expression: "{row.$Total}/{row.nY}",
                displayStyle: "currency",
                currency: "CAD",
                totalType: "sum",
                totalDisplayStyle: "currency",
                currencyDisplay: "code",
                visible: false,
                width: "15%"
              },
            ],
            footerText: "Sub-total (b)"
          },
          {
            type: "expression",
            name: "SP_Equip_$Y_Total",
            title: "Sub-total (a): Total write-off per year (all equipment items)",
            expression: "{SP_Equip-total.$Y}",
            displayStyle: "currency",
            currency: "CAD",
            //currencyDisplay: "code",
            visible: false
          },

//           /*  --------- c) Additional equipment -----------------   */
          {
            type: "matrixdynamic",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_AddEquip",
            title: "C) Additional equipment (e.g., towels ...)",
            addRowText: "➕ Add equipment item",
            removeRowText: "➖ Remove",
            minRowCount: 1,
            rowCount: 0,
            showFooter: true,
            columns: [
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "Describe", title: "Describe items", cellType: "text", placeholder: "e.g., towel", isRequired: false, width: "35%" },
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "$Total", title: "How much did you pay in total?", cellType: "text", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, placeholder: "e.g., $40", width: "15%" },
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "nY", title: "How many years of expected usage?", cellType: "text", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, placeholder: "e.g., 5 years", isRequired: false, width: "15%" },
              {
                name: "$Y",
                title: "Write-off / year (C$)",
                cellType: "expression",
                expression: "{row.$Total}/{row.nY}",
                displayStyle: "currency",
                currency: "CAD",
                totalType: "sum",
                totalDisplayStyle: "currency",
                currencyDisplay: "code",
                visible: false,
                width: "15%"
              },
            ],
            footerText: "Sub-total (c)"
          },

         {
            type: "expression",
            name: "SP_AddEquip_$Y_Total",
            title: "Sub-total (a): Total write-off per year (all additional equipment items)",
            expression: "{SP_AddEquip-total.$Y}",
            displayStyle: "currency",
            currency: "CAD",
            //currencyDisplay: "code",
            visible: false
          },

          // question 11


          {
            type: "checkbox",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "EQ_Buy",
            title: "Where do you usually buy your sports apparel and/or equipment? (Check all that apply)",
            isRequired: false,
            itemLayout: "horizontal",
            choices: [
              { "value": 1, "text": "In a general store, not specialized in sport (e.g., Walmart, ...)" },
              { "value": 2, "text": "In a general sports store (e.g., Sport Check, ...)" },
              { "value": 3, "text": "In a privately owned sports shop" },
              { "value": 4, "text": "In a shop specialized in your specific sport (ex. golf shop)" },
              { "value": 5, "text": "Buy from individual people or second hand" },
              { "value": 6, "text": "Wholesale" },
              { "value": 7, "text": "Mail order company (e.g., Amazon, eBay, ...)" },
              { "value": 8, "text": "Other (please describe)" }
            ],
            colCount: 2
          },

          {
            type: "comment",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "EQ_Buy_ex",
            title: "If you selected 'Other (please describe)', please specify:",
            visibleIf: "{EQ_Buy} contains 8"
          },

          // question 12 

        {
                "type": "matrixdropdown",
                "name": "EQ",
                "title": "Rental Fees and Maintenance Costs",
                //"titleLocation": "hidden",
                "showHeader": true,
                "columnMinWidth": "130px",
                "columns": [
                  {
                    "name": "EQ",
                    "title": "Did you pay?",
                    "cellType": "radiogroup",
                    "choices": [
                        { value: 1, text: "Yes" },
                        { value: 0, text: "No" },
                    ],
                    "defaultValue": 0
                  },
                  {
                    "name": "EQ_$U",
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "If yes, average cost per use",
                    "cellType": "text",
                    "inputType": "number",
                    "enableIf": "{row.EQ} = 1",
                    "allowResize": false,
                  },
                          {
                    "name": "EQ_nY",
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "Number of times per year",
                    "cellType": "text",
                    "inputType": "number",
                    "enableIf": "{row.EQ} = 1",
                    "allowResize": false,
                  },
                ],
                "rows": [
                  { "text": "Rental fees for sports apparel or equipment", "value": 'Rent' },
                  { "text": "Maintenance costs for sports apparel or equipment? (e.g., maintenance, repair, dry cleaning, …)", "value": 'Maint' },                  
                ],
                "transposeData": false
              },

          {  
            type: "expression",
            name: "EQ_Rent_$Y",
            title: "Estimated yearly rental cost",
            displayStyle: "currency",
            currency: "CAD",
            precision: 2,
            visible: false,
            expression:
              "{EQ.Rent.EQ_$U} * {EQ.Rent.EQ_nY}" 
          },
          {  
            type: "expression",
            name: "EQ_Maint_$Y",
            title: "Estimated yearly maintenance cost",
            displayStyle: "currency",
            currency: "CAD",
            precision: 2,
            visible: false,
            expression:
              "{EQ.Maint.EQ_$U} * {EQ.Maint.EQ_nY}"
          },

          {  
            type: "expression",
            name: "EQ_RentMaintenance_$Y_Total",
            title: "Estimated yearly rental cost",
            displayStyle: "currency",
            currency: "CAD",
            precision: 2,
            visible: false,
            expression:
              "{EQ.Rent.EQ_$U} * {EQ.Rent.EQ_nY}+"+
              "{EQ.Maint.EQ_$U} * {EQ.Maint.EQ_nY}"
          },

          {
            type: "expression",
            name: "SP_Equip_APP_$Y_Total",
            title: "Apparel & Equipment / YEAR (Total)",
            displayStyle: "decimal",
            precision: 2,
            expression: "{SP_APP_$Y_Total}" + " + {SP_Equip_$Y_Total}" + " + {SP_AddEquip_$Y_Total}" + " + {EQ_RentMaintenance_$Y_Total}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false
          },

        ]

        // to add the sum of maintenance and apparel together 


      },



      {
        name: "CostActiveSportParticipation",
        title: "Section II.4: Travel Costs",
        elements: [
          // question 14


          //if select value 8 add a blank box to explain their special transportation
           {
                "type": "matrixdropdown",
                "name": "TR_Pr",
                "title": "You indicated practicing <span style='font-size: 24px';>{SP_PR_Tot}</span> times per year. Indicate the number of times you used the various transportation modes for your practices.",
                "showHeader": true,
                "columnMinWidth": "130px",
                "totalType": "sum",
                "totalDisplayStyle": "currency",

                "columns": [
                  {
                    "name": "usage",
                    "title": "Yes/No",
                    "cellType": "radiogroup",
                    "choices": [
                      { value: 1, text: "Yes" },
                      { value: 0, text: "No" },
                    ],
                    "defaultValue": "No"
                  },
                  // Idealy the total of all of these values cannot surpass the value of {SP_PR_Freq}.  If it does, then a warning message should appear.  This is not possible with the current surveyjs framework.  It would require a custom widget to be created.
                  {
                    "name": "TR_Pr", // Change the name
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "So far you have entered <span style='font-size: 24px';>{Practice_Transport_Count}</span> practices, <br />please enter another <span style='font-size: 24px';>{Practice_Transport_Count_Left}</span>.<br />",
                    "cellType": "text",
                    "inputType": "number",
                    "enableIf": "{row.usage} = 1",
                    "allowResize": false,
                  },
                ],
                "rows": [
// **  MAKE SURE THE ENTRIES ARE INCOPORTAED INTO ALL OF THE SUBSEQUENT CALCULATIONS PROPERLY
                  { "text": "Foot/Wheeling", "value": 'F&W' },
                  { "text": "Bike", "value": 'Bike' },
                  { "text": "Motorbike", "value": 'MotorB' },
                  { "text": "Family/Own Car", "value": 'Car' },
                  { "text": "Public Transportation", "value": 'Pub' },
                  { "text": "Public Para Transportation", "value": 'Public-Para' },
                  { "text": "Private Para Transportation", "value": 'Private-Para' },
                  { "text": "Carpooling", "value": 'Carp' },
                  { "text": "Taxi/Private Bus", "value": 'Taxi' },
                  
                  { "text": "Other", "value": 'Other' }
                ],
                "transposeData": false,
                // See if I can add a total to the dropdown list to help with the addition.
                "validators": [
                  {
                    "type": "expression",
                    "expression": "{TR_Pr.F&W.TR_Pr} + {TR_Pr.Bike.TR_Pr} + {TR_Pr.MotorB.TR_Pr} + {TR_Pr.Car.TR_Pr} + {TR_Pr.Pub.TR_Pr} + {TR_Pr.Carp.TR_Pr} + {TR_Pr.Taxi.TR_Pr} + {TR_Pr.Public-Para.TR_Pr} + {TR_Pr.Private-Para.TR_Pr} + {TR_Pr.Other.TR_Pr} == {SP_PR_Tot}",
                    "text": "The total number of practices for all transportation modes must equal the total number of practices per year."
                  }
                ]
              },
          {
            type: "expression",
            name: "Practice_Transport_Count",
            title: "Estimated yearly carpooling transportation cost",
            expression: "{TR_Pr.F&W.TR_Pr} + {TR_Pr.Bike.TR_Pr} + {TR_Pr.MotorB.TR_Pr} + {TR_Pr.Car.TR_Pr} + {TR_Pr.Pub.TR_Pr} + {TR_Pr.Carp.TR_Pr} + {TR_Pr.Taxi.TR_Pr} + {TR_Pr.Public-Para.TR_Pr} + {TR_Pr.Private-Para.TR_Pr} + {TR_Pr.Other.TR_Pr}",
            visible: false,
          },
          {
            type: "expression",
            name: "Practice_Transport_Count_Left",
            title: "Estimated yearly carpooling transportation cost",
            expression: "{SP_PR_Tot} - {Practice_Transport_Count}",
            visible: false,
          },

          
              {
            name: "TR_Pr_km",
            type: "text",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1},
            title: "If by Motorbike or Car, how many km one way per practice? (This program uses standard cost of 50 cents per km)",
            visibleIf: "{TR_Pr.Car.usage} = 1 || {TR_Pr.MotorB.usage} = 1", 
            minLength: 10,
            isRequired: false
          },
          {
            name: "TR_Pr_Pub_$",
            type: "text",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1},
            title: "If by Public Transportation, what is the one-way cost?",
            visibleIf: "{TR_Pr.Pub.usage} = 1",
            minLength: 10,
            isRequired: false
          },
          {
            name: "TR_Pr_Carp_$",
            type: "text",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1},
            title: "If Carpooling, what is the one-way cost?",
            visibleIf: "{TR_Pr.Carp.usage} = 1", 
            minLength: 10,
            isRequired: false
          },
          {
            name: "TR_Pr_Taxi_$",
            type: "text",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1},
            title: "If by Taxi/Private Bus, what is the one-way cost?",
            visibleIf: "{TR_Pr.Taxi.usage} = 1", 
            minLength: 10,
            isRequired: false
          },          
          {
            name: "TR_Pr_Public-Para_$",
            type: "text",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1},
            title: "If by Public ParaTransport, what is the one-way cost?",
            visibleIf: "{TR_Pr.Public-Para.usage} = 1", 
            minLength: 10,
            isRequired: false
          },          
          {
            name: "TR_Pr_Private-Para_$",
            type: "text",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1},
            title: "If by Private ParaTransport, what is the one-way cost?",
            visibleIf: "{TR_Pr.Private-Para.usage} = 1", 
            minLength: 10,
            isRequired: false
          }, 

          {
            name: "TR_Pr_Other_$",
            type: "text",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1},
            title: "If by Other, what is the one-way cost?",
            visibleIf: "{TR_Pr.Other.usage} = 1", 
            minLength: 10,
            isRequired: false
          },        
          
          // Calculated costs for each transporation mode
          //
          // The gas rate used is 0.5
          // This value needs to be added and loaded from a configuration file
          {
            type: "expression",
            name: "TR_Pr_MotorB_$Y",
            title: "Estimated yearly motorbike transportation cost",
            expression: "0.5 * {TR_Pr.MotorB.TR_Pr}*2*{TR_Pr_km}",
            displayStyle: "currency",
            currency: "CAD",
            precision: 2,
            visible: false

          },
          {
            type: "expression",
            name: "TR_Pr_Car_$Y",
            title: "Estimated yearly car transportation cost",
            expression: "0.5 * {TR_Pr.Car.TR_Pr}*2*{TR_Pr_km}",
            displayStyle: "currency",
            currency: "CAD",
            precision: 2,
            visible: false
          },

          {
            type: "expression",
            name: "TR_Pr_Pub_$Y",
            title: "Estimated yearly public transportation cost",
            expression: "{TR_Pr.Pub.TR_Pr}*2*{TR_Pr_Pub_$}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },
           {
            type: "expression",
            name: "TR_Pr_Carp_$Y",
            title: "Estimated yearly carpooling transportation cost",
            expression: "{TR_Pr.Carp.TR_Pr}*2*{TR_Pr_Carp_$}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },
          {
            type: "expression",
            name: "TR_Pr_Taxi_$Y",
            title: "Estimated yearly taxi cost",
            expression: "{TR_Pr.Taxi.TR_Pr}*2*{TR_Pr_Taxi_$}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },
          {
            type: "expression",
            name: "TR_Pr_Public-Para_$Y",
            title: "Estimated yearly public paratransportation cost",
            expression: "{TR_Pr.Public-Para.TR_Pr}*2*{TR_Pr_Public-Para_$}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },
          {
            type: "expression",
            name: "TR_Pr_Private-Para_$Y",
            title: "Estimated yearly private paratransportation cost",
            expression: "{TR_Pr.Private-Para.TR_Pr}*2*{TR_Pr_Private-Para_$}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },
          {
            type: "expression",
            name: "TR_Pr_Other_$Y",
            title: "Estimated yearly other transportation cost",
            expression: "{TR_Pr.Other.TR_Pr}*2*{TR_Pr_Other_$}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },

          // ****************** TO DO, TO DO, TO DO ************************
            // make response not as wide and left aligned.
          {
                "type": "matrixdropdown",
                "name": "TR_Parking",
                "title": "Parking costs for PRACTICE",
                "showHeader": true,
                "columnMinWidth": "130px",
                visibleIf: "{TR_Pr.Car.usage} = 1 || {TR_Pr.MotorB.usage} = 1", 
                "columns": [
                  {
                    "name": "TR_Pr",
                    "title": "Yes/No",
                    "cellType": "radiogroup",
                    "choices": [              
                      { value: 1, text: "Yes" },
                      { value: 0, text: "No" },
                    ],
                    "defaultValue": "No"
                  },
                  {
                    "name": "TR_Pr_$Y",
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "How much $ per year?",
                    "cellType": "text",
                    "inputType": "number",
                    "enableIf": "{row.TR_Pr} = 1",
                    "allowResize": false,
                  },
                ],
                "rows": [
                  { "text": "Do you pay for parking?", "value": 'Park' },
                ],
                "transposeData": false
              },
          {
            type: "expression",
            name: "TR_Pr_$Y_Total",
            title: "Estimated yearly TOTAL transportation cost",
            expression: "{TR_Pr_MotorB_$Y} + {TR_Pr_Car_$Y} + " +
              "{TR_Pr_Pub_$Y} + {TR_Pr_Carp_$Y} + {TR_Pr_Taxi_$Y} + " + 
              "{TR_Pr_Public-Para_$Y} + {TR_Pr_Private-Para_$Y} + {TR_Pr_Other_$Y} + {TR_Parking.Park.TR_Pr_$Y}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },

              {
                "type": "matrixdropdown",
                "name": "TR_Comp",
                // update title according to notes.
                "title": "Travel Costs for your COMPETITIONS/NON-LOCAL PRACTICES (include ALL expenditures for travel, lodging, meals, etc. not previously included)",
                "showHeader": true,
                "columnMinWidth": "130px",
                "columns": [
                  {
                    "name": "Cost_CC",
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "Average $ per time",
                    "cellType": "text",
                    "inputType": "number",
                    //"enableIf": "{row.usage} = 'Yes'",
                    "allowResize": false,
                  },
                ],
                "rows": [
                  { "visibleIf": "{COMP_Freq.ODWithout.SP_CC}>0", "text": "One-day competitions/non-local practices without an overnight stay.", "value": 'ODWithout_$' },
                  { "visibleIf": "{COMP_Freq.ODWith.SP_CC}>0","text": "One-day competitions/non-local practices with one overnight stay.", "value": 'ODWith_$' },
                  { "visibleIf": "{COMP_Freq.TWONIGHTS.SP_CC}>0","text": "Competitions/non-local practices with two-night stay.", "value": 'TWONIGHTS_$' },
                  { "visibleIf": "{COMP_Freq.Multiday.SP_CC}>0","text": "Competitions/non-local practices with three or more overnight stay.", "value": 'Multiday_$' },
                  { "visibleIf": "{COMP_Freq.Vacations.SP_CC}>0","text": "Vacations (e.g., golf vacation, paraski vacation, the PRIMARY purpose of your travel is to participate in {CurrentSportName}).", "value": 'Vacations_$' },
                ],
                "transposeData": false
              },
          {
            type: "expression",
            name: "Cost_CC_ODWithout_$Y",
            title: "Estimated yearly competitions/non-local practices cost, One day without",
            expression: "{TR_Comp.ODWithout_$.Cost_CC}*{COMP_Freq.ODWithout.SP_CC}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },
        
          {
            type: "expression",
            name: "Cost_CC_ODWith_$Y",
            title: "Estimated yearly competitions/non-local practices cost, One day with",
            expression: "{TR_Comp.ODWith_$.Cost_CC}*{COMP_Freq.ODWith.SP_CC}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },
          {
            type: "expression",
            name: "Cost_CC_TWONIGHTS_$Y",
            title: "Estimated yearly competitions/non-local practices cost, TWONIGHTS",
            expression: "{TR_Comp.TWONIGHTS_$.Cost_CC}*{COMP_Freq.TWONIGHTS.SP_CC}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },
                    {
            type: "expression",
            name: "Cost_CC_Multiday_$Y",
            title: "Estimated yearly competitions/non-local practices cost, Multiday",
            expression: "{TR_Comp.Multiday_$.Cost_CC}*{COMP_Freq.Multiday.SP_CC}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },
          {
            type: "expression",
            name: "Cost_CC_Vacations_$Y",
            title: "Estimated yearly competition cost, Vacations",
            expression: "{TR_Comp.Vacations_$.Cost_CC}*{COMP_Freq.Vacations.SP_CC}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },

          {
            type: "expression",
            name: "TR_CC_$Y_Total",
            title: "Estimated yearly TOTAL competition cost",
            expression: "{TR_Comp.ODWithout_$.Cost_CC}*{COMP_Freq.ODWithout.SP_CC} + " + 
              "{TR_Comp.ODWith_$.Cost_CC}*{COMP_Freq.ODWith.SP_CC} + " +
              "{TR_Comp.TWONIGHTS_$.Cost_CC}*{COMP_Freq.TWONIGHTS.SP_CC} + " +
              "{TR_Comp.Multiday_$.Cost_CC}*{COMP_Freq.Multiday.SP_CC} + " +
              "{TR_Comp.Vacations_$.Cost_CC}*{COMP_Freq.Vacations.SP_CC}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },

        ]
      },



      {
        name: "CostActiveSportParticipation",
        title: "Section II.5: Social Costs",
        elements: [
              {
                "type": "matrixdropdown",
                "name": "SocialCosts_Practice",
                "title": "Social Costs",
                "titleLocation": "hidden",
                "showHeader": true,
                "columnMinWidth": "130px",
                "columns": [
                  {
                    "name": "SOC",
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "Did you purchase?",
                    "cellType": "radiogroup",
                    "choices": [
                      { value: 1, text: "Yes" },
                      { value: 0, text: "No" },
                    ],
                  },
                  {
                    "name": "SOC_%",
                    "title": "How often per year?",
                    "cellType": "dropdown",
                    //"choices": [ "Never (0%)", "Rarely (25%)", "Sometimes (50%)", "Often (75%)", "Always (100%)" ],
                    "choices": [ {text: "Never (0%)", value: 0}, {text: "Rarely (25%)", value: 25},
                      {text: "Sometimes (50%)", value: 50}, {text: "Often (75%)", value: 75}, {text: "Always (100%)", value: 100}
                     ],
                    "defaultValue": 0,
                  },
                  {
                    "name": "SOC_$Y",
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "Average $ per time?",
                    "cellType": "text",
                    "inputType": "number",
                    "enableIf": "{row.SOC} = 1",
                    "allowResize": false,
                  },
                ],
                "rows": [
                  { "text": "Drinks or food before, during, or after your PRACTICES?", "value": 'F&B' },
                ],
                "transposeData": false
              },

          // question 16
            { 
                "type": "matrixdropdown",
                "name": "SocialCosts_Club",
                "title": "Social Club",
                "showHeader": true,
                "titleLocation": "hidden",
                "columnMinWidth": "130px",
                "columns": [
                  {
                    "name": "SOC",
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "Did you pay?",
                    "cellType": "radiogroup",
                    "choices": [
                      { value: 1, text: "Yes" },
                      { value: 0, text: "No" },
                    ],
                  },
                  {
                    "name": "SOC_$Y",
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "How much $/year?",
                    "cellType": "text",
                    "inputType": "number",
                    "enableIf": "{row.SOC} = 1",
                    "allowResize": false,
                  },
                ],
                "rows": [
                  { "text": "To participate in club activities (e.g., fundraisers, dinner, chocolate bar sales, …)?", "value": "Club" },
                ],
                "transposeData": false
              },


          { // FIx this to make sure it gets both questions, not just the second.
            type: "expression",
            name: "Total_Practice_Social_cost_$Y",
            title: "Estimated yearly TOTAL social cost during practices",
            expression: "{SocialCosts_Practice.F&B.SOC_%}/100*" +
              "{SocialCosts_Practice.F&B.SOC_$Y}*{SP_PR_Tot} + " +
              "{SocialCosts_Club.Club.SOC_$Y}",
            displayStyle: "currency",
            currency: "CAD",
            visible: false,
            precision: 2
          },


          // Other indirect costs
        ]
      },
// DONE UP TO HERE (AUGUST 12)
      // IDEA IDEA IDEA
      // Can the text enetered on page one, the sport name, be used throughout the survey??
      // IDEA 
      {
        name: "CostIndirectCosts",
        title: "Section II.6: Other Indirect Costs Related to THIS (Para)Sport Participation",
        // Can I edit the CSS to make the description a bit larger and keep it black?
        // If so then every section will have this description.
        // IDEAL would be to replace THIS with the name of the actual sport they typed in,
        //description: "Related to THIS (para)sport participation",
        elements: [
          // question 17
           { 
                "type": "matrixdropdown",
                "name": "B_P",
                "title": "Related to THIS sport",
                "showHeader": true,
                "titleLocation": "hidden",
                "columnMinWidth": "130px",
                "columns": [
                  {
                    "name": "OIC",
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "Did you pay for?",
                    "cellType": "radiogroup",
                    "choices": [
                      { value: 1, text: "Yes" },
                      { value: 0, text: "No" },
                    ],
                  },
                  {
                    "name": "OIC_$Y",
                    "isSuggested": SUGGEST_ALL_QUESTIONS,
                    "title": "How much $/year?",
                    "cellType": "text",
                    "inputType": "number",
                    "enableIf": "{row.OIC} = 1",
                    "allowResize": false,
                  },
                ],
                "rows": [
                  { "text": "Extra medical costs and/or care costs (e.g., physiotherapy, medication, …)", "value": 'MED' },
                  { "text": "Extra costs to take care of your body (e.g., body creme, …) or to buy special nutrition (e.g., supplements, …)", "value": 'Body' },
                  { "text": "Extra insurance costs related to your (para)sports participation (if not already included in the membership fee)", "value": 'Insur' },
                  { "text": "Extra costs for baby-sitting/pet sitting", "value": 'BPsitting' },
                  { "text": "Specific documentation (e.g., online subscriptions, eBooks, newspapers, books, magazines, …)", "value": 'DOC' },
                  { "text": "Attending competitions as a spectator specifically related to the sport under investigation", "value": 'Spect' },
                  { "text": "Any other indirect costs not already included", "value": 'Other' },
                ],
                "transposeData": false
              },

              {
                type: "expression",
                name: "Total_other_indirect_cost_$Y",
                title: "Estimated yearly TOTAL other indirect costs",
                expression: "{B_P.MED.OIC_$Y} + {B_P.Body.OIC_$Y} + " +
                  "{B_P.Insur.OIC_$Y} + {B_P.BPsitting.OIC_$Y} + " +
                  "{B_P.DOC.OIC_$Y} + {B_P.Spect.OIC_$Y} + " +
                  "{B_P.Other.OIC_$Y}",
                displayStyle: "currency",
                currency: "CAD",
                visible: false,
                precision: 2
              },
            ]
          },

        
          // question 24

      {
        name: "CostActiveSportParticipation",
        title: "Section II.7: Sports Releated-Income, Support, and Unmet Needs",
        // description: "Related to THIS (Para)Sport Participation"
        elements: [
          // EARNINGS ========================================================
          {
            type: "radiogroup",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_Earn_YN",
            title: "Did you earn money related to your (para)sports participation (e.g., prize money, any other monetary returns)?",
            choices: [{"value": 1, "text": "Yes"}, {"value": 0, "text": "No"}],
            colCount: 2,
            showOtherItem: false,
            isRequired: false
          },
          {
            type: "matrixdynamic",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_Earnings",
            title: "If yes, describe",
            titleLocation: "hidden",
            addRowText: "➕ Add source",
            removeRowText: "➖ Remove",
            minRowCount: 1,
            rowCount: 0,
            showFooter: true,
            visibleIf: "{SP_Earn_YN} = 1",
            columns: [
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "Describe", title: "If yes, describe source", cellType: "text", placeholder: "Describe source", isRequired: false, width: "35%" },
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "$Y", title: "How much per year?", cellType: "text", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, isRequired: false, width: "15%" },
              {
                name: "SP_Earnings_$Y",
                title: "Amount / year (C$)",
                cellType: "expression",
                expression: "{row.$Y}",
                displayStyle: "currency",
                currency: "CAD",
                totalType: "sum",
                totalDisplayStyle: "currency",
                currencyDisplay: "code",
                visible: false,
                width: "15%"
              } 
            ],
          },
          {
            type: "expression",
            name: "SP_Earnings_$Y_Total",
            title: "",
            expression: "{SP_Earnings-total.SP_Earnings_$Y}",
            displayStyle: "currency",
            currency: "CAD",
            precision: 2,
            visible: false
          },
          // FINANICAL SUPPORT ========================================================

           {
            type: "radiogroup",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_grant_YN",
            title: "Did you receive any direct financial support (e.g., grants or subsidies, waived fee, ...) related to {CurrentSportName}?",
            choices: [{"value": 1, "text": "Yes"}, {"value": 0, "text": "No"}],
            colCount: 2,
            showOtherItem: false,
            isRequired: false
          },
          {
            type: "matrixdynamic",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_Grants",
            title: "If yes, describe",
            titleLocation: "hidden",
            addRowText: "➕ Add source",
            removeRowText: "➖ Remove",
            minRowCount: 1,
            rowCount: 0,
            showFooter: true,
            visibleIf: "{SP_grant_YN} = 1",
            columns: [
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "Describe", title: "If yes, describe the source", cellType: "text", placeholder: "Describe source", isRequired: false, width: "35%" },
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "$Y", title: "Estimated $ amount/yr?", cellType: "text", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, isRequired: false, width: "15%" },
              {
                name: "SP_Grants_$Y",
                title: "Amount / year (C$)",
                cellType: "expression",
                expression: "{row.$Y}",
                displayStyle: "currency",
                currency: "CAD",
                totalType: "sum",
                totalDisplayStyle: "currency",
                currencyDisplay: "code",
                visible: false,
                width: "15%"
              } 
            ],
          },
          {
            type: "expression",
            name: "SP_Grants_$Y_Total",
            title: "",
            expression: "{SP_Grants-total.SP_Grants_$Y}",
            displayStyle: "currency",
            currency: "CAD",
            precision: 2,
            visible: false
          },
          
          // IN KIND SUPPORT (GOODS AND SERVICES) ========================================================
           {
            type: "radiogroup",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_InKind_YN",
            title: "Did you receive any goods or services for free? (e.g., sport equipment, clothing, ...)?",
            choices: [{"value": 1, "text": "Yes"}, {"value": 0, "text": "No"}],
            colCount: 2,
            showOtherItem: false,
            isRequired: false
          },
          {
            type: "matrixdynamic",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_InKind",
            title: "If yes, describe",
            titleLocation: "hidden",
            addRowText: "➕ Add source",
            removeRowText: "➖ Remove",
            minRowCount: 1,
            rowCount: 0,
            showFooter: true,
            visibleIf: "{SP_InKind_YN} = 1",
            columns: [
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "DescribeGoods", title: "If yes, describe the goods/services", cellType: "text", placeholder: "Describe source", isRequired: false, width: "35%" },
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "Describe", title: "From whom?", cellType: "text", isRequired: false, width: "35%" },
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "$Y", title: "Estimated $ amount/yr", cellType: "text", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, isRequired: false, width: "15%" },
              {
                name: "SP_InKind_$Y",
                title: "Amount / year (C$)",
                cellType: "expression",
                expression: "{row.$Y}",
                displayStyle: "currency",
                currency: "CAD",
                totalType: "sum",
                totalDisplayStyle: "currency",
                currencyDisplay: "code",
                visible: false,
                width: "15%"
              } 
            ],
          },
          {
            type: "expression",
            name: "SP_InKind_$Y_Total",
            title: "",
            expression: "{SP_InKind-total.SP_InKind_$Y}",
            displayStyle: "currency",
            currency: "CAD",
            precision: 2,
            visible: false
          },

          // WOULD LIKE  ========================================================
          {
            type: "radiogroup",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_WouldLike_YN",
            title: "Are there any goods or services you would have liked but could not afford?",
            choices: [{"value": 1, "text": "Yes"}, {"value": 0, "text": "No"}],
            colCount: 2,
            showOtherItem: false,
            isRequired: false
          },
          {
            type: "matrixdynamic",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_WouldLike",
            title: "If yes, describe",
            titleLocation: "hidden",
            addRowText: "➕ Add source",
            removeRowText: "➖ Remove",
            minRowCount: 1,
            rowCount: 0,
            showFooter: true,
            visibleIf: "{SP_WouldLike_YN} = 1",
            columns: [
              // Make this into a pull-down that they add to a list using the "Add source" button
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "DescribeGoods", title: "If yes, describe the goods/services", cellType: "text", placeholder: "Describe source", isRequired: false, width: "35%" },
        
              { isSuggested: SUGGEST_ALL_QUESTIONS, name: "$Y", title: "Estimated $ amount/year", cellType: "text", maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1}, isRequired: false, width: "15%" },
              {
                name: "SP_WouldLike_$Y",
                title: "Amount / year (C$)",
                cellType: "expression",
                expression: "{row.$Y}",
                displayStyle: "currency",
                currency: "CAD",
                totalType: "sum",
                totalDisplayStyle: "currency",
                currencyDisplay: "code",
                visible: false,
                width: "15%"
              } 
            ],
          },
          {
            type: "expression",
            name: "SP_WouldLike_$Y_Total",
            title: "",
            expression: "{SP_WouldLike-total.SP_WouldLike_$Y}",
            displayStyle: "currency",
            currency: "CAD",
            precision: 2,
            visible: false
          },

        ]
      },


      // SECTION IV : General information
      {
        name: "GeneralInformation",
        title: "Section III: General Information",
        elements: [
          {
            type: "dropdown",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            title: "What sex were you assigned at birth, on you original birth certificate?",
            name: "Sex",
            choices: [
              {value: 1, text: "Female"},
              {value: 2, text: "Male"}
            ],
            showOtherItem: true,
            otherText: "You don't have an option that applies to me. I identify as:",
            isRequired: false
          },
          {
            type: "dropdown",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "Gender",
            title: "What is your current gender identity?",
            choices: [
              {value: 1, text: "Female"},
              {value: 2, text: "Male"},
              {value: 3, text: "Trans male/trans man"},
              {value: 4, text: "Trans female/trans woman"},
              {value: 5, text: "Genderqueer/gender non-conforming"}
            ],
            showOtherItem: true,
            otherText: "Different identity (please state):",
            isRequired: false
          },


          //dropdown to 100
          {
            type: "dropdown",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "Age",
            title: "Your age:",
            isRequired: false,
            choices: Array.from({ length: 100 }, (_, i) => i + 1) // 1–100
          },

      {
          type: "radiogroup",
          isSuggested: SUGGEST_ALL_QUESTIONS,
          name: "FirstNation",
          title: "Do you identify as First Nations, Inuk/Inuit and/or Métis?",
          
          choices: [ 
            {value: 1, text: "Yes, First Nations"},
            {value: 2, text: "Yes, Inuk/Inuit"},
            {value: 3, text: "Yes, Métis"},
            {value: 4, text: "No"},
            {value: 5, text: "Do not know"},
            {value: 6, text: "Prefer not to answer"}
          ],
          "isRequired": false,
          "colCount": 2,
          "showNoneItem": false,
          "showOtherItem": false,
          "showSelectAllItem": false,
          "separateSpecialChoices": false
        },
      {
          type: "checkbox",
          isSuggested: SUGGEST_ALL_QUESTIONS,
          name: "Race",
          title: "Which category(ies) best describes your race or racial background? Check all that apply:",
          
          choices: [ 
            {value: 1, text: "Black"},
            {value: 2, text: "East Asian"},
            {value: 3, text: "Indigenous (First Nations, Inuk/Inuit, Métis)"},
            {value: 4, text: "Latin American"},
            {value: 5, text: "Middle Eastern"},
            {value: 6, text: "South Asian"},
            {value: 7, text: "Southeast Asian"},
            {value: 8, text: "White"},
            {value: 9, text: "Do not know"},
            {value: 10, text: "Prefer not to answer"}
          ],
          "isRequired": false,
          "colCount": 2,
          "showNoneItem": false,
          "showOtherItem": true,
          "otherText": "Another race category",
          "showSelectAllItem": false,
          "separateSpecialChoices": false
        },
// *** INSERT QUESTIONS ABOUT ABILITY HERE.
      
// ** This section is removed and the question is moved to the demographics section
// and started with a yes/no question

           {
            type: "radiogroup",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "SP_Disability_YN",
            title: "Do you identify yourself as a person with a disability?",
            choices: [{"value": 1, "text": "Yes"}, {"value": 0, "text": "No"}],
            colCount: 2,
            showOtherItem: false,
            isRequired: false
          },
          {
            type: "radiogroup",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            title: "Timing of Impairment?",
            name: "AB_Timing",
            colCount: 2,
            visibleIf: "{SP_Disability_YN} = 1",
            choices: [
// CAN THESE BE ALL IN ONE VERICAL LIST??              
              {value: 1, text: 'Congenital'},
              {value: 2, text: 'Acquired'},
              // {value: 3, text: 'Able-Bodied'},
              {value: 4, text: 'Prefer not to answer'}
            ]
          },
          {
            type: "checkbox",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            title: "Classification of disabilities (check all that apply)?",
            name: "AB_Class",
            colCount: 2,
            visibleIf: "{AB_Timing} = 1 || {AB_Timing} = 2",
            choices: [
              {value: 1, text: 'Mobility'},
              {value: 2, text: 'Vision'},
              {value: 3, text: 'Hearing'},
              {value: 4, text: 'Cognitive function'},
              {value: 5, text: 'Unknown'}
            ]
          },


          {
            type: "radiogroup",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "AB_Loi",
            title: "How would you rate your ability to perform daily tasks?",
            isRequired: false,
            visibleIf: "{AB_Timing} = 1 || {AB_Timing} = 2",
            choices: [
              { "value": 1, "text": "1 - Total Assistance — Dependent, requires full help from others." },
              { "value": 2, "text": "2 - Maximal Assistance — Needs 75% help to complete tasks." },
              { "value": 3, "text": "3 - Moderate Assistance — Needs 50% help to complete tasks." },
              { "value": 4, "text": "4 - Minimal Assistance — Needs 25% help to complete tasks." },
              { "value": 5, "text": "5 - Supervision or Setup — Requires supervision or verbal cues." },
              { "value": 6, "text": "6 - Modified Independance — Uses assistive devices but no help needed." },
              { "value": 7, "text": "7 - Complete Independance — No assistance, performs safely." }
            ]
          },
                    
          {
            type: "dropdown",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "HH_N",
            title: "How many people live in your household (under the same roof) including yourself?",
            isRequired: false,
            choices: [
              "1",
              "2",
              "3",
              "4",
              "5",
              "6 or more"],
            defaultValue: 0,
          },
          {
            type: "dropdown",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "HH_NChild",
            title: "How many children under the age of 18 live in your household?",
            isRequired: false,
            choices: [
              "0",
              "1",
              "2",
              "3",
              "4 or more"
              ],
            defaultValue: 0,
          },
          {
            type: "checkbox",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "HH_Pos",
            title: "What is your position in this household?",
// *** CHANGE TO SELECT all that apply            
            isRequired: false,
            choices: [
              {value: 1, text: "Son"},
              {value: 2, text: "Daughter"},
              {value: 3, text: "Spouse"},
              {value: 4, text: "Parent"},
              {value: 5, text: "Guardian"},
              {value: 6, text: "Sole occupant"}
            ],
            colCount: 2,
            showOtherItem: true,
            otherText: "Other (please specify):"
          },
          {
            type: "dropdown",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "HH_Sport",
            title: "How many members of your household or any other family members participate in this sport (do not include yourself)?",
            isRequired: false,
            choices: [
              "0",
              "1",
              "2",
              "3",
              "4",
              "5",
              "6 or more"],
            defaultValue: 0,
          },



          //columns 2

          {
            type: "radiogroup",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "HH_Educ",
            title: "  Select the highest level of education achieved by any member in your household? ",
            isRequired: false,
            choices: [
              { "value": 1, "text": "Not completed high school" },
              { "value": 2, "text": " High school or an equivalent certificate" },
              { "value": 3, "text": "Some college or university" },
              { "value": 4, "text": "Apprenticeship or other trades certificate or diploma" },
              { "value": 5, "text": "College diploma" },
              { "value": 6, "text": "Undergraduate degree" },
              { "value": 7, "text": "Graduate/master’s" },
              { "value": 8, "text": "Professional" },
              { "value": 9, "text": "Doctoral" },
              { "value": 10, "text": "Prefer not to answer" },
            ],
            colCount: 2,
          },
          // make it 2 columns
          {
            type: "radiogroup",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "HH_Income_EX",
            title: " What is your annual household income BEFORE taxes, EXCLUDING provincial or federal disability benefits",
            colCount: 2,
            isRequired: false,
            choices: [
              { "value": 1, "text": "less than $20,000 " },
              { "value": 2, "text": "$20,000-$39,999" },
              { "value": 3, "text": "$40,000-$59,999" },
              { "value": 4, "text": "$60,000-$79,999" },
              { "value": 5, "text": "$80,000-$99,999" },
              { "value": 6, "text": "$100,000-$124,999" },
              { "value": 7, "text": "$125,000-$149,999" },
              { "value": 8, "text": "$150,000-$199,999" },
              { "value": 9, "text": "$200,000 or more" },
              { "value": 10, "text": "Prefer not to answer" },
            ]
          },
          {
            type: "radiogroup",
            isSuggested: SUGGEST_ALL_QUESTIONS,
            name: "HH_Income_IN",
            title: " What is your annual household income BEFORE taxes, INCLUDING provincial or federal disability benefits",
            colCount: 2,
            isRequired: false,
            choices: [
              { "value": 0, "text": "No difference"},
              { "value": 1, "text": "less than $20,000" },
              { "value": 2, "text": "$20,000-$39,999" },
              { "value": 3, "text": "$40,000-$59,999" },
              { "value": 4, "text": "$60,000-$79,999" },
              { "value": 5, "text": "$80,000-$99,999" },
              { "value": 6, "text": "$100,000-$124,999" },
              { "value": 7, "text": "$125,000-$149,999" },
              { "value": 8, "text": "$150,000-$199,999" },
              { "value": 9, "text": "$200,000 or more" },
              { "value": 10, "text": "Prefer not to answer" },            ]
          },
        ]
      },

{
        name: "SportParticipationOther",
        title: "Section IV: General Sport Participation Profile",
        elements: [
          // Add : Before starting to report
          {
            type: "html",
            name: "current_past_subtitle",
            html: `
         <div style="font-weight: bold; font-size: 25px; margin-top: 20px;">
         In addition to <em>{CurrentSportName}</em>,  
         list up to two other important current and three past (para)sport you participate(d) in. Also include the context, the level, and the number of years you participate(d) in those sports.
          </div>
          <div>Context: Non-organized = by yourself or with your family or friends; Club = with a team; School = competing in a school team or doing it at school,
          </div>
          `
          },
          {
            type: "matrixdynamic",
            name: "Sport_Curr2",
            title: "CURRENTLY (top two)",
            
            rowCount: 2,
            minRowCount: 2,
            maxRowCount: 2,
            allowAddRows: false,
            allowRemoveRows: false,
            columns: [
              {
                name: "Sport_Curr2",
                title: "Sport",
                cellType: "text",
                isRequired: false,
                width: "25%"
              },
              {
                name: "Context",
                title: "Main current context",
                cellType: "radiogroup",
                choices: [
                  { "value": 1, "text": "Non-organized" },
                  { "value": 2, "text": "Club" },
                  { "value": 3, "text": "School" }
                ],
                isRequired: false,
                width: "40%"
              },
              {
                name: "Level",
                title: "Current level",
                cellType: "radiogroup",
                choices: [
                  { "value": 1, "text": "Mainly recreational" },
                  { "value": 2, "text": "Mainly competitive" },
                  { "value": 3, "text": "Both equally" }
                ],
                isRequired: false,
                width: "35%"
              },
              {
                name: "nY",
                title: "Years",
                cellType: "text",
                maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1},
                min: 0,
                max: 99,
                placeholder: "0",
                isRequired: false,
                width: "25%"
              }
            ]
          },
          {
            type: "matrixdynamic",
            name: "Sport_Past",
            title: "IN THE PAST (top three)",
            rowCount: 3,
            minRowCount: 3,
            maxRowCount: 3,
            allowAddRows: false,
            allowRemoveRows: false,
            columns: [
              {
                name: "Sport_Past",
                title: "Sport",
                cellType: "text",
                isRequired: false,
                width: "25%"
              },
              {
                name: "Context",
                title: "Past context",
                cellType: "radiogroup",
                choices: [
                  { "value": 1, "text": "Non-organized" },
                  { "value": 2, "text": "Club" },
                  { "value": 3, "text": "School" }
                ],
                isRequired: false,
                width: "40%"
              },
              {
                name: "Level",
                title: "Past level",
                cellType: "radiogroup",
                choices: [
                  { "value": 1, "text": "Mainly recreational" },
                  { "value": 2, "text": "Mainly competitive" },
                  { "value": 3, "text": "Both equally" }
                ],
                isRequired: false,
                width: "35%"
              },
              {
                name: "nY",
                title: "Years",
                cellType: "text",
                maskType: "numeric", maskSettings: {allowNegativeValues: false, precision: 1},
                min: 0,
                max: 99,
                placeholder: "0",
                isRequired: false,
                width: "25%"
              }
            ]
          },
       

// ===================================
    {
      type: "expression",
      name: "SPORTNAME",
      title: "Sport Name",
      displayStyle: "text",
      visible: false,
      expression:
        "{CurrentSportName}",
    },
    {
      type: "expression",
      name: "ExpectedCosts",
      title: "Expected Costs",
      visible: false,
      expression: "displayValue('Cost_Gen')"
    },
    {
      type: "expression",
      name: "MEMB_ENTR2",
      title: "Total Membership, License, Participation & Entrance Costs / YEAR",
      displayStyle: "decimal",
      precision: 2,
      visible: false,
      expression: "{Total_Fees_$Y}"
    },
    {
      type: "expression",
      name: "APP_EQUIP2",
      title: "Apparel & Equipment / YEAR (Total)",
      displayStyle: "decimal",
      precision: 2,
      visible: false,
      expression: "{SP_Equip_APP_$Y_Total}"
    },
    {
      type: "expression",
      name: "COACHING2",
      title: "Coaching",
      displayStyle: "decimal",
      precision: 2,
      visible: false,
      expression: "{Cost_Coach_$Y} + {Cost_Clinic_$Y}"
    },
    {
      type: "expression",
      name: "TRAVEL2",
      title: "Total Travel Costs / YEAR",
      displayStyle: "decimal",
      precision: 2,
      visible: false,
      expression: "{TR_Pr_$Y_Total} + {TR_CC_$Y_Total}"
    },
    {
      type: "expression",
      name: "SOCIAL2",
      title: "Total Social Costs / YEAR",
      displayStyle: "decimal",
      precision: 2,
      visible: false,
      expression:
        "{Total_Practice_Social_cost_$Y}"
    },
    {
      type: "expression",
      name: "TOTAL_DIRECT_COSTS2",
      title: "Total Direct Costs",
      displayStyle: "decimal",
      precision: 2,
      visible: false,
      expression:
        "{MEMB_ENTR} + {COACHING} + {APP_EQUIP}"
    },
    {
      type: "expression",
      name: "OTHER_ID2",
      title: "Other Indirect Costs per Year",
      displayStyle: "decimal",
      precision: 2,
      visible: false,
      expression: "{Total_other_indirect_cost_$Y}"
    },
    {
      type: "expression",
      name: "TOTAL_INDIRECT2",
      title: "Total Indirect costs",
      displayStyle: "decimal",
      precision: 2,
      visible: false,
      expression:
        "{OIC_Total} + {SOCIAL} + {TRAVEL}"
    },
    {
      type: "expression",
      name: "EARNINGS2",
      title: "Total Earnings",
      displayStyle: "decimal",
      precision: 2,
      visible: false,
      expression: "{SP_Earnings_$Y_Total}"
    },
    {
      type: "expression",
      name: "TOTAL_COSTS_Y2",
      title: "TOTAL COST / YEAR",
      displayStyle: "decimal",
      precision: 2,
      visible: false,
      expression: "{TOTAL_DIRECT_COSTS} + {TOTAL_INDIRECT} - {EARNINGS}"
    },
    {
      type: "expression",
      name: "TOTAL_PRACTICES",
      title: "TOTAL PRACTICES",
      displayStyle: "decimal",
      precision: 2,
      visible: false,
      expression: "{SP_PR_Tot}"
    },
    {
      type: "expression",
      name: "TOTAL_COMPETITIONS",
      title: "TOTAL COMPETITIONS",
      displayStyle: "decimal",
      precision: 2,
      visible: false,
      expression: "{SP_CC_ODWithout} + {SP_CC_ODWith} + {SP_CC_TWONIGHTS} + {SP_CC_Multiday} + {SP_CC_Vacations}"
    }

          // {
          //   type: "radiogroup",
          //   name: "Future_Research",
          //   title: "Would you be interested in participating in future research regarding socio-economic and financial barriers of WCB participation?",
          //   isRequired: false,
          //   colCount: 2,
          //   choices: [
          //     { value: "Yes", text: "Yes" },
          //     { value: "No", text: "No" }
          //   ]
          // },

          // {
          //   type: "text",
          //   name: "Future_Research_Email",
          //   inputType: "email",
          //   title: "If yes, please provide your e-mail:",
          //   visibleIf: "{Future_Research} = 'Yes'",
          //   isRequired: false
          // },
        ]
      },
    ]
    
}

// at the end, the excel csv how can the researchers have it if the user does the questionnaire from their phone.

var EN_CostOfSport = {}
EN_CostOfSport.title = title;
EN_CostOfSport.survey_JSON = json;
EN_CostOfSport.shortTitle = shortTitle
EN_CostOfSport.QuestionnaireType = 'Varied'

