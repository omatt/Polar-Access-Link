import {TOKEN_BASE_URL} from "./config";

const TAG = 'Activities';

/**
 * List activities for past 28 days
 * @param accessToken
 */

export const getActivities = async (accessToken: string) => {
    const payload = `${TOKEN_BASE_URL}/activities`;
    console.log(TAG, `getActivities payload: ${payload}`);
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
            // console.log('Activity Transaction Response:', data['transaction-id']);

            return data;
        } else {
            console.warn('⚠️ Failed to fetch activities:', response);
            return null;
        }
    } catch (error) {
        console.error('Error fetching activities:', error);
        return null;
    }
};

export const getActivityDate = async (accessToken: string, date: string) => {
    const payload = `${TOKEN_BASE_URL}/activities/${date}`;
    console.log(TAG, `getActivityDate payload: ${payload}`);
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
            // console.log('Activity Transaction Response:', data['transaction-id']);

            return data;
        } else {
            console.warn('⚠️ Failed to fetch activities:', response);
            return null;
        }
    } catch (error) {
        console.error('Error fetching activities:', error);
        return null;
    }
};

export const getActivityDateSamples = async (accessToken: string, date: string) => {
    const payload = `${TOKEN_BASE_URL}/activities/samples/${date}`;
    console.log(TAG, `getActivityDateSamples payload: ${payload}`);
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
            // console.log('Activity Transaction Response:', data['transaction-id']);

            return data;
        } else {
            console.warn('⚠️ Failed to fetch activities:', response);
            return null;
        }
    } catch (error) {
        console.error('Error fetching activities:', error);
        return null;
    }
};

/**
 * Daily Activities Legacy API
 *
 */

export const createActivityTransaction = async (accessToken: string, userId: string) => {
    const payload = `${TOKEN_BASE_URL}/${userId}/activity-transactions`;
    console.log(TAG, `createActivityTransaction payload: ${payload}`);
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
            console.log('Activity Transaction Response:', data['transaction-id']);

            return data['transaction-id'];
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
    console.log(TAG, `getListActivities payload: ${payload}`);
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

            return data;
        } else {
            console.warn('⚠️ Failed to create transaction id:', response);
            return null;
        }
    } catch (error) {
        console.error('Error creating transaction id:', error);
        return null;
    }
};

export const getActivitySummary = async (accessToken: string, userId: string, transactionId: string, activityId: string) => {
    const payload = `${TOKEN_BASE_URL}/${userId}/activity-transactions/${transactionId}/activities/${activityId}`;
    console.log(TAG, `getActivitySummary payload: ${payload}`);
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

export const getStepSamples = async (accessToken: string, payload: string) => {
    console.log(TAG, `getStepSamples payload: ${payload}/step-samples`);
    try {
        const response = await fetch(`${payload}/step-samples`, {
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

// After successfully retrieving activity summary data within a transaction, partners are expected to commit the transaction.
// See: https://www.polar.com/accesslink-api/#commit-transaction
export const commitTransaction = async (accessToken: string, userId: string, transactionId: string) => {
    const payload = `${TOKEN_BASE_URL}/${userId}/activity-transactions/${transactionId}`;
    console.log(TAG, `commitTransaction payload: ${payload}`);
    try {
        const response = await fetch(payload, {
            method: 'PUT',
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
        });

        if (response.status === 200) {
            const data = await response.json();
            console.log('Commit Transaction Response:', data);


        } else {
            console.warn('⚠️ Failed to commit transaction:', response);
            return null;
        }
    } catch (error) {
        console.error('Error commiting transaction:', error);
        return null;
    }
};

