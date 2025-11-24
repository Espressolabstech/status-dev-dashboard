import { endpoints } from '../../config/apiEndpoints';
import apiClient from '../client/apiClient';

export const listAllOrganizations = async (
    data: organizationListRequest
): Promise<OrganizationListResponse> => {
    return apiClient({
        url: `${endpoints.organizationList}?sStart=${data.sStart}&sLimit=${
            data.sLimit
        }&sSearch=${data.sSearch || ''}`,
        method: 'GET',
    });
};

export const registerOrganization = async (
    data: FormData
): Promise<RegisterOrganizationResponse> => {
    return apiClient({
        url: endpoints.register,
        method: 'POST',
        data,
    });
};

export const viewOrganization = async (
    sId: string
): Promise<OrganizationViewResponse> => {
    return apiClient({
        url: endpoints.organizationView(sId),
        method: 'GET',
    });
};

export const getOrganizationDepartments = async (
    sId: string
): Promise<OrganizationDepartmentsResponse> => {
    return apiClient({
        url: endpoints.organizationDepartments(sId),
        method: 'GET',
    });
};

export const getOrganizationUsers = async (
    data: OrganizationUsersRequest,
    sId: string
): Promise<OrganizationUsersResponse> => {
    return apiClient({
        url: `${endpoints.organizationUsers(sId)}?sStart=${
            data.sStart
        }&sLimit=${data.sLimit}${
            data.sSearch ? `&sSearch=${data.sSearch}` : ''
        }`,
        method: 'GET',
    });
};

export const getOrganizationUpdates = async (
    sId: string,
    data: OrganizationUpdatesRequest
): Promise<OrganizationUpdatesResponse> => {
    return apiClient({
        url: `${endpoints.organizationUpdates(sId)}?sStart=${
            data.sStart
        }&sLimit=${data.sLimit}${
            data.startDate ? `&startDate=${data.startDate}` : ''
        }${data.endDate ? `&endDate=${data.endDate}` : ''}`,
        method: 'GET',
    });
};
