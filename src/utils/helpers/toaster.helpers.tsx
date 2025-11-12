import { toast } from 'react-toastify';

export const notify = (type: 'success' | 'error', message: string) => {
    toast.dismiss();
    toast[type](message);
};
