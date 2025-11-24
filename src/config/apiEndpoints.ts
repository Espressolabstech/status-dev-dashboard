export const endpoints = {
    login: '/login',
    dashboardCounter: '/dashboard/counter',
    dashboardUpdatesPerDay: '/dashboard/updates/per/day',
    organizationList: '/organizations/list/all',
    organizationView: (sId: string) => `/organizations/${sId}/view`,
    organizationDepartments: (sId: string) =>
        `/organizations/${sId}/departments`,
    organizationUsers: (sId: string) => `/organizations/${sId}/users`,
    organizationUpdates: (sId: string) => `/organizations/${sId}/updates`,

    // Register
    register: '/create/organization',
};
