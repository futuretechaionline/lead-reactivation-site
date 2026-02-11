// Google Sheets Integration for Lead Upload
// This handles sending lead data to Google Sheets via Apps Script Web App

export interface LeadData {
  name: string;
  email: string;
  business: string;
  resultsDest: string;
  offerDetails: string;
  fileName?: string;
  timestamp?: string;
}

/**
 * Send lead data to Google Sheets
 * 
 * SETUP INSTRUCTIONS:
 * 1. Create a Google Sheet for storing leads
 * 2. Go to Extensions > Apps Script
 * 3. Paste the following code:
 * 
 * function doPost(e) {
 *   const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
 *   const data = JSON.parse(e.postData.contents);
 *   
 *   sheet.appendRow([
 *     new Date(),
 *     data.name,
 *     data.email,
 *     data.business,
 *     data.resultsDest,
 *     data.offerDetails,
 *     data.fileName || 'N/A'
 *   ]);
 *   
 *   return ContentService.createTextOutput(JSON.stringify({success: true}))
 *     .setMimeType(ContentService.MimeType.JSON);
 * }
 * 
 * 4. Deploy as Web App (Anyone can access)
 * 5. Copy the deployment URL and replace GOOGLE_SCRIPT_URL below
 */

const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_DEPLOYMENT_URL';

export async function sendToGoogleSheets(data: LeadData): Promise<boolean> {
  try {
    const payload = {
      ...data,
      timestamp: new Date().toISOString()
    };

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', // Apps Script requires no-cors
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    // With no-cors, we can't read the response, but if no error is thrown, it succeeded
    console.log('Data sent to Google Sheets successfully');
    return true;
  } catch (error) {
    console.error('Error sending to Google Sheets:', error);
    return false;
  }
}

/**
 * Alternative: Send via Google Sheets API (requires API key)
 * This method provides better error handling but requires setup
 */
export async function sendToGoogleSheetsAPI(
  data: LeadData,
  apiKey: string,
  spreadsheetId: string,
  range: string = 'Sheet1!A:G'
): Promise<boolean> {
  try {
    const values = [
      [
        new Date().toISOString(),
        data.name,
        data.email,
        data.business,
        data.resultsDest,
        data.offerDetails,
        data.fileName || 'N/A'
      ]
    ];

    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:append?valueInputOption=RAW&key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ values })
      }
    );

    if (response.ok) {
      console.log('Data sent to Google Sheets API successfully');
      return true;
    } else {
      console.error('Google Sheets API error:', await response.text());
      return false;
    }
  } catch (error) {
    console.error('Error sending to Google Sheets API:', error);
    return false;
  }
}
