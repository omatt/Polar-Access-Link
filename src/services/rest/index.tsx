// Start auth process
// Check for existing accessToken and refreshToken and check for token validity
// Start OAuthFlow if there's no existing tokens and use the returned authCode to
// generate an accessToken.
import { POLAR_CLIENT_ID, POLAR_SECRET } from '@env';
import {Linking} from "react-native";
import {useCallback, useEffect, useState} from "react";
import {encodeToBase64, formatDateYYYYMMDDHHMMSS} from "../utils";
import {AUTHORIZATION_URL, REDIRECT_URI} from "./config";
import {parseUrl} from "query-string/base";
import {storeUserTokens} from "../storage/async_storage_helper.tsx";

export const usePolarAuth = () => {
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [userId, setUserId] = useState<string | null>(null);
    const [expiration, setExpiration] = useState<number | null>(null);
    const [hasHandledRedirect, setHasHandledRedirect] = useState(false); // Manage this in state

    // Create an Auth Token
    // See: https://www.polar.com/accesslink-api/#token-endpoint
    const exchangeAuthCodeForToken = useCallback(async (authCode: string) => {
        try {
            const authBearer = encodeToBase64(`${POLAR_CLIENT_ID}:${POLAR_SECRET}`);
            console.log(`Auth Code: ${authCode}`);
            console.log(`Auth Bearer: ${authBearer}`);
            console.log(`Redirect URI: ${REDIRECT_URI}`);
            const response = await fetch('https://polarremote.com/v2/oauth2/token', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'Authorization': `Basic ${authBearer}`,
                    'Accept': 'application/json;charset=UTF-8',
                },
                body: new URLSearchParams({
                    grant_type: 'authorization_code',
                    code: authCode,
                    redirect_uri: REDIRECT_URI,
                }).toString(),
            });

            const data = await response.json();
            console.log('🎟️ Token response:', data);

            // Check if these properties exist on the response
            if (data && data.access_token && data.x_user_id) {
                const aToken = data.access_token;
                const tokenType = `${data.token_type}`;
                const uId = data.x_user_id;
                const expiresIn = data.expires_in; // Seconds till expiration (not unixTime!)

                setAccessToken(aToken);
                setUserId(uId);
                const expirationDate = Date.now() + (expiresIn * 1000); // Convert expiresIn to ms
                setExpiration(expirationDate);

                console.log('🤖 User ID:', uId);
                console.log('✅ Token Type:', tokenType); // will always have type "bearer"
                console.log('🔄 Access Token:', aToken);
                console.log('⏱️ Expiration:', formatDateYYYYMMDDHHMMSS(expirationDate));

                // Save to AsyncStorage
                await storeUserTokens(aToken, uId, expirationDate);
            } else {
                console.warn('⚠️ No tokens received from Polar');
            }
        } catch (error) {
            console.error('❌ Token exchange failed:', error);
        }
    }, []);

    const handleRedirect = useCallback((url: string) => {
        if (hasHandledRedirect) { return; }

        console.log('🔁 Redirected back to app with URL:', url);
        const parsed = parseUrl(url);
        const authCode = parsed.query.code;

        if (authCode) {
            console.log('✅ Auth Code:', authCode);
            exchangeAuthCodeForToken(authCode).then();
            setHasHandledRedirect(true); // Mark the redirect as handled
        } else {
            console.warn('⚠️ No auth code found in redirect URL');
        }
    }, [hasHandledRedirect, exchangeAuthCodeForToken]);

    useEffect(() => {
        const handleDeepLink = (event: URLLinkingEvent) => {
            handleRedirect(event.url);
        };

        let event = Linking.addEventListener('url', handleDeepLink);
        return () => {
            Linking.removeAllListeners(`${event}`);
        };
    }, [handleRedirect]);
    return {
        accessToken,
        setAccessToken,
        userId,
        setUserId,
        expiration,
        setExpiration,
        startOAuthFlow,
    };
};

type URLLinkingEvent = {
    url: string;
};

export const startOAuthFlow = () => {
    console.log('🚀 Starting OAuth flow');
    Linking.openURL(AUTHORIZATION_URL).then();
};
