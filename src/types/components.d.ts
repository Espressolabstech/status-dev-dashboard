import type React from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';

declare global {
    interface TextFieldProps extends UseFormRegisterReturn {
        type?: inputType;
        value?: string;
        label?: string;
        error?: string;
        placeHolder?: string;
        onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
        maxLength?: number;
        isDisabled?: boolean;
        ref?: React.Ref<HTMLInputElement>;
        onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
        name?: string;
    }

    type MyLinkProps = {
        onClick?: (e?: React.MouseEvent) => void;
        children?: React.ReactNode;
        isLoading?: boolean;
        to?: string | object;
        className?: string;
    };

    type ButtonProps = {
        title?: string;
        id?: string;
        onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
        isLoading?: boolean;
        btnVariant?: string;
        btnLink?: string;
        url?: string;
        icon?: string;
        isDisabled?: boolean;
        type?: 'button' | 'submit' | 'reset';
    };
}
