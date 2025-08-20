import { POLAR_CLIENT_ID } from '@env';

// Set STATE parameter
// See: https://developer.withings.com/developer-guide/v3/integration-guide/public-health-data-api/get-access/oauth-authorization-url
const STATE = Date.now().toString();

export const END_DATE = Math.floor(Date.now() / 1000); // now
export const START_DATE = END_DATE - 7 * 24 * 60 * 60;   // last 7 days
export const LAST_48_HOURS = END_DATE - 2 * 24 * 60 * 60;   // last 24 hours
export const LAST_24_HOURS = END_DATE - 24 * 60 * 60;   // last 2 days

// Withings OAuth2 URLs
export const BASE_URL = 'https://account.withings.com/oauth2_user/authorize2';
// Set OAuth Scope
// See: https://developer.withings.com/developer-guide/v3/integration-guide/public-health-data-api/get-access/oauth-authorization-url#scopes
export const SCOPE = 'accesslink.read_all';

export const REDIRECT_URI = 'idm://callback'; //Ensure this callback is set in Withings settings
export const AUTHORIZATION_URL = `https://flow.polar.com/oauth2/authorization?client_id=${POLAR_CLIENT_ID}&response_type=code&scope=${SCOPE}&redirect_uri=${REDIRECT_URI}&state=${STATE}`;
export const TOKEN_BASE_URL = 'https://www.polaraccesslink.com/v3/users';
export const TOKEN_OAUTH2_URL = 'https://polarremote.com/v2/oauth2/token';
export const TOKEN_SLEEP_URL = `${TOKEN_BASE_URL}/sleep/`;
export const TOKEN_HEART_URL = `${TOKEN_BASE_URL}/continuous-heart-rate/`;

