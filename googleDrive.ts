// Google Drive Integration for Lead Upload
// This provides a complete Google Drive solution for file uploads and data storage

export interface LeadData {
  name: string;
  email: string;
  business: string;
  resultsDest: string;
  offerDetails: string;
  fileName?: string;
  timestamp?: string;
}

// Configuration - These will be loaded from environment or can be embedded
const GOOGLE_CONFIG = {
  // Get these from Google Cloud Console: https://console.cloud.google.com
  // 1. Create a project
  // 2. Enable Google Drive API
  // 3. Create OAuth 2.0 Client ID (Web application)
  CLIENT_ID: 'YOUR_CLIENT_ID.apps.googleusercontent.com',
  API_KEY: 'YOUR_API_KEY',
  // Google Drive folder ID where files will be uploaded
  FOLDER_ID: 'YOUR_FOLDER_ID', // Optional - leave empty for root
  SCOPES: 'https://www.googleapis.com/auth/drive.file',
};

// For demo/development, we'll use a mock backend simulation
const DEMO_MODE = true;

/**
 * Initialize Google Drive API
 */
export function initGoogleDrive(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (DEMO_MODE) {
      console.log('🚀 Running in DEMO mode - Google Drive simulation active');
      resolve();
      return;
    }

    // Load the Google API client
    const script = document.createElement('script');
    script.src = 'https://apis.google.com/js/api.js';
    script.onload = () => {
      (window as any).gapi.load('client:auth2', async () => {
        try {
          await (window as any).gapi.client.init({
            apiKey: GOOGLE_CONFIG.API_KEY,
            clientId: GOOGLE_CONFIG.CLIENT_ID,
            discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest'],
            scope: GOOGLE_CONFIG.SCOPES,
          });
          console.log('✅ Google Drive API initialized');
          resolve();
        } catch (error) {
          console.error('❌ Error initializing Google Drive API:', error);
          reject(error);
        }
      });
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

/**
 * Authenticate user with Google
 */
export async function authenticateGoogle(): Promise<boolean> {
  if (DEMO_MODE) {
    console.log('✅ Demo authentication successful');
    return true;
  }

  try {
    const authInstance = (window as any).gapi.auth2.getAuthInstance();
    if (!authInstance.isSignedIn.get()) {
      await authInstance.signIn();
    }
    return true;
  } catch (error) {
    console.error('Authentication failed:', error);
    return false;
  }
}

/**
 * Upload file to Google Drive
 */
export async function uploadToGoogleDrive(
  file: File,
  metadata: LeadData
): Promise<{ success: boolean; fileId?: string; error?: string }> {
  if (DEMO_MODE) {
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('📤 Demo: File uploaded successfully', { file: file.name, metadata });
    return {
      success: true,
      fileId: `demo_file_${Date.now()}`,
    };
  }

  try {
    // Ensure authenticated
    const authenticated = await authenticateGoogle();
    if (!authenticated) {
      return { success: false, error: 'Authentication failed' };
    }

    // Prepare file metadata
    const fileMetadata = {
      name: file.name,
      description: `Lead upload from ${metadata.business} - ${metadata.name}`,
      parents: GOOGLE_CONFIG.FOLDER_ID ? [GOOGLE_CONFIG.FOLDER_ID] : [],
    };

    // Create form data
    const formData = new FormData();
    formData.append(
      'metadata',
      new Blob([JSON.stringify(fileMetadata)], { type: 'application/json' })
    );
    formData.append('file', file);

    // Upload to Google Drive
    const response = await fetch(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${(window as any).gapi.auth.getToken().access_token}`,
        },
        body: formData,
      }
    );

    if (response.ok) {
      const result = await response.json();
      console.log('✅ File uploaded to Google Drive:', result.id);
      
      // Also save the metadata
      await saveMetadataToGoogleDrive(metadata, result.id);
      
      return { success: true, fileId: result.id };
    } else {
      const error = await response.text();
      return { success: false, error };
    }
  } catch (error) {
    console.error('Error uploading to Google Drive:', error);
    return { success: false, error: String(error) };
  }
}

/**
 * Save lead metadata to a Google Sheet or Drive document
 */
async function saveMetadataToGoogleDrive(
  data: LeadData,
  fileId: string
): Promise<void> {
  if (DEMO_MODE) {
    console.log('💾 Demo: Metadata saved', { data, fileId });
    return;
  }

  try {
    // Create a JSON file with the metadata
    const metadataContent = {
      ...data,
      uploadedFileId: fileId,
      timestamp: new Date().toISOString(),
    };

    const metadataBlob = new Blob([JSON.stringify(metadataContent, null, 2)], {
      type: 'application/json',
    });

    const metadataFile = {
      name: `lead_${data.email}_${Date.now()}.json`,
      description: `Lead metadata for ${data.business}`,
      parents: GOOGLE_CONFIG.FOLDER_ID ? [GOOGLE_CONFIG.FOLDER_ID] : [],
    };

    const formData = new FormData();
    formData.append(
      'metadata',
      new Blob([JSON.stringify(metadataFile)], { type: 'application/json' })
    );
    formData.append('file', metadataBlob);

    await fetch(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${(window as any).gapi.auth.getToken().access_token}`,
        },
        body: formData,
      }
    );

    console.log('✅ Metadata saved to Google Drive');
  } catch (error) {
    console.error('Error saving metadata:', error);
  }
}

/**
 * Alternative: Save to local storage for demo/testing
 */
export function saveToLocalStorage(data: LeadData, fileName: string): void {
  const submissions = JSON.parse(localStorage.getItem('lead_submissions') || '[]');
  submissions.push({
    ...data,
    fileName,
    timestamp: new Date().toISOString(),
  });
  localStorage.setItem('lead_submissions', JSON.stringify(submissions));
  console.log('💾 Saved to local storage:', submissions.length, 'submissions');
}

/**
 * Get all submissions from local storage (for demo)
 */
export function getLocalSubmissions(): any[] {
  return JSON.parse(localStorage.getItem('lead_submissions') || '[]');
}

/**
 * Easy-to-use wrapper function
 */
export async function submitLeadData(
  formData: LeadData,
  file: File
): Promise<{ success: boolean; message: string }> {
  try {
    // Upload file to Google Drive
    const result = await uploadToGoogleDrive(file, formData);

    if (result.success) {
      // Also save to local storage as backup
      saveToLocalStorage(formData, file.name);
      
      return {
        success: true,
        message: `Successfully uploaded ${file.name} to Google Drive!`,
      };
    } else {
      return {
        success: false,
        message: result.error || 'Upload failed',
      };
    }
  } catch (error) {
    console.error('Submission error:', error);
    return {
      success: false,
      message: String(error),
    };
  }
}
