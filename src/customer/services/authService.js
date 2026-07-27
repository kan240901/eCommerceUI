const apiBaseUrl = "http://localhost:5454";

export const login = async (credentials) => {
    const response = await fetch(`${apiBaseUrl}/auth/signin`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
    });

    return response.json();
};

export const signup = async (user) => {
    return await fetch(`${apiBaseUrl}/auth/signup`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
    });
};