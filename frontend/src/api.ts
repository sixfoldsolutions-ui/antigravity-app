const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const startCall = async (userId: string) => {
    const response = await fetch(`${API_URL}/start-call`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId }),
    });
    return response.json();
};

export const updateUser = async (userId: string, userData: any) => {
    const response = await fetch(`${API_URL}/api/user`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, ...userData }),
    });
    return response.json();
};

export const createGoal = async (userId: string, goalData: any) => {
    const response = await fetch(`${API_URL}/api/goals`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, ...goalData }),
    });
    return response.json();
};

export const getDashboardData = async (userId: string) => {
    const response = await fetch(`${API_URL}/api/dashboard/${userId}`);
    return response.json();
};
