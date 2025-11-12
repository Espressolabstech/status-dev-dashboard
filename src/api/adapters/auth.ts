import { endpoints } from '../../config/apiEndpoints';
import apiClient from '../client/apiClient';

export const login = async (data: LoginRequest): Promise<LoginResponse> => {
    return apiClient({ url: endpoints.login, method: 'POST', data });
};
