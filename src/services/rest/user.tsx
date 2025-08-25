import {TOKEN_BASE_URL} from "./config";

const TAG = 'User';

// Grant access to user data
// See: https://www.polar.com/accesslink-api/#register-user
export const registerUser = async (accessToken: string, userId: string) => {
    const endpoint = `${TOKEN_BASE_URL}`;
    const inputBody = `{
        "member-id" : "User_id_${userId}"
    }`;

    console.log(TAG, `Payload: ${endpoint}`);
    console.log(TAG, `Input Body: ${inputBody}`);
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${accessToken}`,
            },
            body: inputBody,
        });


        if (response.status === 200) {
            const data = await response.json();
            console.log('User data:', data);
        } else {
            console.warn('⚠️ Failed to register user:', response);
            return null;
        }
    } catch (error) {
        console.error('Error registering user:', error);
        return null;
    }
};

// Fetch user data
// See: https://www.polar.com/accesslink-api/#get-user-information
export const fetchUserData = async (accessToken: string, userId: string) => {
    const payload = `${TOKEN_BASE_URL}/${userId}`;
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
            console.log('Fetch user data response:', data);
        } else {
            console.warn('⚠️ Failed to fetch user data:', response);
            return null;
        }
    } catch (error) {
        console.error('Error fetching user data:', error);
        return null;
    }
};

// Revoke access to user data
// See: https://www.polar.com/accesslink-api/#delete-user
export const deleteUser = async (accessToken: string, userId: string) => {
    const payload = `${TOKEN_BASE_URL}/${userId}`;
    console.log(TAG, `Payload: ${payload}`);
    try {
        const response = await fetch(payload, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        });

        if (response.status === 204) {
            const data = await response.json();
            console.log('Successfully deregistered! Response:', data);
        } else{
            console.warn('⚠️ Failed to delete user data:', response);
            return null;
        }
    } catch (error) {
        console.error('Error deleting user data:', error);
        return null;
    }
};


