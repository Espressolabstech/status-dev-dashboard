declare global {
    type organizationListRequest = {
        sStart: number;
        sLimit: number;
        sSearch?: string;
    };

    type OrganizationListResponse = {
        message: string;
        data: {
            aOrganizations: Array<{
                sId: string;
                sName: string;
                sPhoneNumber: string;
                sAddressLineOne: string;
                sAddressLineTwo: string | null;
                sCity: string;
                sState: string;
                sCountry: string;
                sPinCode: string;
                sGstNumber: string | null;
                bIsActive: boolean;
                bIsDeleted: boolean;
                dCreatedAt: Date;
                dUpdatedAt: Date;
                _count: {
                    User: number;
                    Updates: number;
                    Department: number;
                };
            }>;
            nRecordsTotal: number;
        };
    };

    type RegisterOrganizationResponse = {
        message: string;
    };

    interface OrganizationFormData {
        sEmail: string;
        sPhoneNumber: string;
        sFirstName: string;
        sLastName: string;
        sOrgName: string;
        sAddressLineOne: string;
        sAddressLineTwo: string;
        sCity: string;
        sState: string;
        sCountry: string;
        sPinCode: string;
        sGstNumber: string;
        bIsAllUpdated: boolean;
    }

    type OrganizationViewResponse = {
        data: {
            oOrganization: {
                sId: string;
                sName: string;
                sPhoneNumber: string;
                sAddressLineOne: string;
                sAddressLineTwo: string | null;
                sCity: string;
                sState: string;
                sCountry: string;
                sPinCode: string;
                sGstNumber: string | null;
                bIsActive: boolean;
                bIsDeleted: boolean;
                dCreatedAt: Date;
                dUpdatedAt: Date;
                _count: {
                    User: number;
                    Updates: number;
                    Department: number;
                };
            };
        };
    };

    type OrganizationDepartmentsResponse = {
        data: {
            aDepartments: Array<{
                sId: string;
                sName: string;
                nTotalUpdates: number;
                sDescription: string | null;
                bIsActive: boolean;
                bIsDeleted: boolean;
                dCreatedAt: Date;
                dUpdatedAt: Date;
                _count: {
                    User: number;
                };
            }>;
        };
    };

    type OrganizationUsersRequest = {
        sSearch?: string;
        sStart: number;
        sLimit: number;
    };

    type OrganizationUsersResponse = {
        data: {
            aUsers: Array<{
                sId: string;
                sFirstName: string;
                sLastName: string;
                dLastLogin: Date | null;
                sEmail: string;
                sPhoneNumber: string;
                bIsActive: boolean;
                bIsDeleted: boolean;
                dCreatedAt: Date;
                dUpdatedAt: Date;
                department: {
                    sId: string;
                    sName: string;
                } | null;
                _count: {
                    Updates: number;
                };
            }>;
            nRecordsTotal: number;
        };
    };

    type OrganizationUpdatesRequest = {
        startDate?: string;
        endDate?: string;
        sStart: number;
        sLimit: number;
    };

    type OrganizationUpdatesResponse = {
        data: {
            aUpdates: Array<{
                sId: string;
                sSummary: string;
                sTranscription: string;
                bIsPublished: boolean;
                bIsDeleted: boolean;
                dCreatedAt: Date;
                dUpdatedAt: Date;
                user: {
                    sId: string;
                    sFirstName: string;
                    sLastName: string;
                };
                department: {
                    sId: string;
                    sName: string;
                } | null;
            }>;
            nRecordsTotal: number;
        };
    };
}

export {};
