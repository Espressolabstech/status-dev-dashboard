import { endpoints } from '../../config/apiEndpoints';
import apiClient from '../client/apiClient';

export const dashboardCounter = async (): Promise<DashboardCounterResponse> => {
    return apiClient({ url: endpoints.dashboardCounter, method: 'GET' });
};

export const dashboardUpdatesPerDay = async (
    data: DashboardUpdatesPerDayRequest
): Promise<DashboardUpdatesPerDayResponse> => {
    return apiClient({
        url: `${endpoints.dashboardUpdatesPerDay}?startDate=${data.startDate}&endDate=${data.endDate}`,
        method: 'GET',
    });
};
