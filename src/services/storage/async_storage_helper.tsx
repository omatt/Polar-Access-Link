// Define constants for token keys in AsyncStorage
import AsyncStorage from "@react-native-async-storage/async-storage";
import {startOAuthFlow} from "../rest";
import {formatDateYYYYMMDDHHMMSS} from "../utils";
import {Alert} from "react-native";
import React from "react";

export const KEY_ACCESS_TOKEN = 'accessToken';
export const KEY_ACCESS_TOKEN_EXPIRATION = 'accessTokenExpiration';
export const KEY_USER_ID = 'userId';


export const storeUserTokens = async (accessToken: string, userId: string, expiresIn: number) => {
    await AsyncStorage.multiSet([
        [KEY_ACCESS_TOKEN, accessToken],
        [KEY_USER_ID, userId.toString()],
        [KEY_ACCESS_TOKEN_EXPIRATION, `${expiresIn}`]]);
};

export const clearAsyncStorage = async () => {
    try {
        await AsyncStorage.clear();
        console.log('AsyncStorage cleared successfully!');
    } catch (error) {
        console.error('Error clearing AsyncStorage:', error);
    }
};

export const checkAuthToken = async (setAccessToken: React.Dispatch<React.SetStateAction<string | null>>,
                                     setUserId: React.Dispatch<React.SetStateAction<string | null>>,
                                     setExpiration: React.Dispatch<React.SetStateAction<number | null>>,
                                     launchWebAuthFlow: boolean) => {
    try {
        // Retrieve tokens and expiration times from AsyncStorage
        const accessToken = await AsyncStorage.getItem(KEY_ACCESS_TOKEN);
        const userId = await AsyncStorage.getItem(KEY_USER_ID);
        const accessTokenExpiration = await AsyncStorage.getItem(KEY_ACCESS_TOKEN_EXPIRATION);

        if (!accessToken || !accessTokenExpiration ) {
            console.log('⚠️ Tokens or expiration times not found in AsyncStorage');
            if(launchWebAuthFlow){startOAuthFlow();}  // Call the hook to initiate OAuth flow
            return;
        }

        // Convert expiration times from string to number
        const accessTokenExpTime = Number(accessTokenExpiration);
        const currentTime = Date.now();

        // Check if access token is expired
        if (currentTime > accessTokenExpTime) {
            console.log('❌ Access token has expired');

            console.log('❌ Both tokens are expired. Proceed with Web Auth Flow...');
            if(launchWebAuthFlow) {startOAuthFlow();}  // Call the hook to initiate OAuth flow
        } else {
            if(launchWebAuthFlow) {Alert.alert('Web Auth Flow', 'Tokens are still valid, failed to launch Web Auth Flow.');}
            console.log('✅ Access token is still valid');
            console.log(`Current Time: ${formatDateYYYYMMDDHHMMSS(currentTime)}\n
            AccessToken Expiration: ${formatDateYYYYMMDDHHMMSS(accessTokenExpTime)}`);
            setAccessToken(accessToken);
            setUserId(userId);
            setExpiration(Number(accessTokenExpiration));
        }

        // Fetch and log all the stored data from AsyncStorage
        const storedData = await AsyncStorage.multiGet([
            KEY_ACCESS_TOKEN,
            KEY_USER_ID,
            KEY_ACCESS_TOKEN_EXPIRATION,
        ]);

        // Print all stored data
        storedData.forEach(([key, value]) => {
            console.log(`Key: ${key}, Value: ${value}`);
        });
    } catch (error) {
        console.error('❌ Error checking token expiration:', error);
    }
};
