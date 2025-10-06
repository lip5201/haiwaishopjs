/**
 * @file This file contains the central configuration for the application.
 * It's the single source of truth for environment variables, API endpoints,
 * and other global constants.
 */

export const API_CONFIG = {
  // The base URL for your Cloud Functions. Replace with your actual endpoint.
  BASE_URL: 'https://us-central1-your-project-id.cloudfunctions.net',
  // Default timeout for API requests, in milliseconds.
  TIMEOUT: 15000,
};

export const FIREBASE_CONFIG = {
  // Firebase configuration keys would typically go here.
  // However, for mobile apps, it's often better to use the
  // platform-specific configuration files (google-services.json and GoogleService-Info.plist)
  // and let the Firebase SDK handle initialization automatically.
};

export const IPFS_CONFIG = {
  // The public IPFS gateway to use for fetching media.
  GATEWAY: 'https://ipfs.io/ipfs/',
};

export const APP_CONFIG = {
  // A flag to enable or disable developer-specific features.
  IS_DEV_MODE: __DEV__,
  // The default language for the application.
  DEFAULT_LANGUAGE: 'en',
};