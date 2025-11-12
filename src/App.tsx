import { RouterProvider } from 'react-router-dom';
import './App.css';
import { router } from './navigation/router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
import { TooltipProvider } from './components/ui/tooltip';
import { Toaster } from './components/ui/sonner';
import 'react-day-picker/dist/style.css';

const queryClient = new QueryClient();

function App() {
    return (
        <>
            <QueryClientProvider client={queryClient}>
                <TooltipProvider>
                    <Toaster />
                    <RouterProvider router={router} />
                    <ToastContainer />
                </TooltipProvider>
            </QueryClientProvider>
        </>
    );
}

export default App;
