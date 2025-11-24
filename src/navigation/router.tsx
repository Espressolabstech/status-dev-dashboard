import { createBrowserRouter } from 'react-router-dom';
import { path } from './commanPaths';
import {
    AuthWrapper,
    ProtectedComponentWrapper,
} from '../utils/helpers/wrapper';
import Login from '../screens/Auth/Login';
import ForgotPassword from '../screens/Auth/ForgotPassword';
import ResetPassword from '../screens/Auth/ResetPassword';
import Dashboard from '../screens/DevDashboard/Dashboard';
import AdminLayout from '../layouts/AdminLayout';
import Organization from '../screens/DevDashboard/Organization';
import ViewOrganization from '../screens/DevDashboard/Organization/ViewOrganization';

export const router = createBrowserRouter([
    {
        path: path.login,
        element: <AuthWrapper children={<Login />} />,
    },
    {
        path: path.forgotPassword,
        element: <AuthWrapper children={<ForgotPassword />} />,
    },
    {
        path: path.resetPassword,
        element: <AuthWrapper children={<ResetPassword />} />,
    },
    {
        path: path.dashboard,
        element: (
            <ProtectedComponentWrapper
                children={<AdminLayout children={<Dashboard />} />}
            />
        ),
    },
    {
        path: path.organization,
        element: (
            <ProtectedComponentWrapper
                children={<AdminLayout children={<Organization />} />}
            />
        ),
    },
    {
        path: path.viewOrganization,
        element: (
            <ProtectedComponentWrapper
                children={<AdminLayout children={<ViewOrganization />} />}
            />
        ),
    },
]);
