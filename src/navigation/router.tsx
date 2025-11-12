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
]);
