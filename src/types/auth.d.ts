declare global {
    type LoginRequest = {
        sEmail: string;
        sPassword: string;
    };

    type LoginResponse = {
        message: string;
        data: {
            token: string;
            sEmail: string;
            sFirstName: string;
            sLastName: string;
        };
    };
}

export {};
