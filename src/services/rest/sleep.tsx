import {formatDateYYYYMMDD} from "../utils";
import {TOKEN_SLEEP_URL} from "./config";

const TAG = 'Sleep';

export const fetchSleepData = async (accessToken: string) => {
    const payload = `${TOKEN_SLEEP_URL}${formatDateYYYYMMDD(new Date().getTime())}`;
    console.log(TAG, `Payload: ${payload}`);
    try {
        const response = await fetch(payload, {
            method: 'GET',
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
        });

        if (response.status === 200) {
            const data = await response.json();
            console.log('Sleep Get Response:', data);
        } else {
            console.warn('⚠️ Failed to fetch sleep data:', response);
            return null;
        }
    } catch (error) {
        console.error('Error fetching sleep data:', error);
        return null;
    }
};
