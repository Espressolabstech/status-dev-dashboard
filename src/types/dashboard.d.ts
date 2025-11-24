declare global {
    type DashboardCounterResponse = {
        message: string;
        data: {
            oCounts: {
                nTotalOrganizations: {
                    count: number;
                    percentage: number;
                    isIncrease: boolean;
                };
                totalUsers: {
                    count: number;
                    percentage: number;
                    isIncrease: boolean;
                };
                updatesToday: {
                    count: number;
                    percentage: number;
                    isIncrease: boolean;
                };
                averageUpdateLength: {
                    words: number;
                };
            };
        };
    };

    type DashboardUpdatesPerDayRequest = {
        startDate: string;
        endDate: string;
    };

    type DashboardUpdatesPerDayResponse = {
        message: string;
        data: {
            aUpdatesPerDay: Array<{
                date: string;
                count: number;
            }>;
            startDate: string;
            endDate: string;
        };
    };
}

export {};
