/**
 * @file This service manages Firebase Cloud Messaging (FCM) for push notifications.
 * It handles token registration, foreground message listening, and background message handling.
 */

import messaging from '@react-native-firebase/messaging';
import {Platform} from 'react-native';

/**
 * Requests permission for push notifications and initializes message listeners.
 * This should be called once when the application starts.
 */
export const initializeFCM = async () => {
  if (Platform.OS === 'ios') {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (!enabled) {
      console.log('FCM: Notification permission not granted.');
      return;
    }
  }

  // Get the device token
  try {
    const token = await messaging().getToken();
    console.log('FCM Token:', token);
    // Here you would typically send the token to your server to associate it with the user.
  } catch (error) {
    console.error('FCM: Failed to get token.', error);
  }

  // Listen for foreground messages
  const unsubscribe = messaging().onMessage(async remoteMessage => {
    console.log('FCM Message Handled in the Foreground:', remoteMessage);
    // You can display a custom in-app notification here.
  });

  // Handle background messages
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log('Message handled in the background!', remoteMessage);
  });

  return unsubscribe;
};