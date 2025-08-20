import {formatDateYYYYMMDD} from "../utils";
import {TOKEN_HEART_URL} from "./config";

const TAG = 'Heart';

// Fetch 24-hour heart rate data
// See: https://www.polar.com/accesslink-api/#continuous-heart-rate
export const fetchHeartData = async (accessToken: string) => {
    const payload = `${TOKEN_HEART_URL}${formatDateYYYYMMDD(new Date().getTime())}`;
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
            console.log(TAG, 'Polar User:', data.polar_user);
            console.log(TAG, 'Date:', data.date);
            const heartRates = data.heart_rate_samples.map((entry: HeartRateSample) => ({
                timestamp: entry.sample_time,
                bpm: entry.heart_rate,
            }));
            console.log('❤️ Heart Rate Series:', heartRates);
            return heartRates;
        } else {
            console.warn('⚠️ Failed to fetch heart rate data:', response);
            return null;
        }
    } catch (error) {
        console.error('Error fetching heart rate data:', error);
        return null;
    }
};

type HeartRateSample = {
    heart_rate: number;
    sample_time: string;
};
