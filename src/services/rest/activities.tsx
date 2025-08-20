import {TOKEN_BASE_URL} from "./config";

const TAG = 'Activities';

export const createActivityTransaction = async (accessToken: string, userId: string) => {
    const payload = `${TOKEN_BASE_URL}/${userId}/activity-transactions`;
    console.log(TAG, `Payload: ${payload}`);
    try {
        const response = await fetch(payload, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
        });

        if (response.status === 201) {
            const data = await response.json();
            console.log('Activity Transaction Response:', data);

            return data.transaction_id;
        } else {
            console.warn('⚠️ Failed to create transaction id:', response);
            return null;
        }
    } catch (error) {
        console.error('Error creating transaction id:', error);
        return null;
    }
};

export const getListActivities = async (accessToken: string, userId: string, transactionId: string) => {
    const payload = `${TOKEN_BASE_URL}/${userId}/activity-transactions/${transactionId}`;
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
            console.log('Activity Transaction Response:', data);


        } else {
            console.warn('⚠️ Failed to create transaction id:', response);
            return null;
        }
    } catch (error) {
        console.error('Error creating transaction id:', error);
        return null;
    }
};
