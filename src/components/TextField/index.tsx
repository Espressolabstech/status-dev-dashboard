import type { FunctionComponent } from 'react';
import React, { useState } from 'react';
import { Images } from '../../resources';

const TextFieldComponent = React.forwardRef<HTMLInputElement, TextFieldProps>(
    (
        {
            type,
            label,
            onChange,
            value,
            placeHolder,
            error,
            maxLength,
            isDisabled,
            ...rest
        },
        ref
    ) => {
        const [showPassword, setShowPassword] = useState(false);

        const handleShowPassword = () => {
            setShowPassword(!showPassword);
        };

        const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            if (
                maxLength &&
                (e.target as HTMLInputElement)?.value?.length > maxLength
            ) {
                (e.target as HTMLInputElement).value = (
                    e.target as HTMLInputElement
                ).value?.slice(0, maxLength);
            }
            onChange && onChange(e);
        };
        return (
            <>
                <div className="space-y-2">
                    <label className="block text-gray-700 text-xs font-medium text-left">
                        {label}
                    </label>
                    <div className="relative">
                        <input
                            type={
                                type === 'password' && showPassword
                                    ? 'text'
                                    : type
                            }
                            value={value}
                            placeholder={placeHolder}
                            onChange={handleInputChange}
                            autoComplete="off"
                            maxLength={maxLength}
                            disabled={isDisabled}
                            ref={ref}
                            {...rest}
                            className={`w-full px-4 py-3 rounded-lg border text-sm placeholder-gray-400 focus:outline-none bg-white ${
                                error
                                    ? 'border-red-500 focus:ring-2 focus:ring-red-500 focus:border-red-500'
                                    : 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                            }`}
                        />
                        {type === 'password' && (
                            <button
                                onClick={handleShowPassword}
                                type="button"
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600"
                            >
                                <img
                                    src={
                                        showPassword
                                            ? Images.ShowPasswordIc
                                            : Images.HidePasswordIc
                                    }
                                    className="w-8 h-8"
                                    alt={
                                        showPassword
                                            ? 'Hide password'
                                            : 'Show password'
                                    }
                                />
                            </button>
                        )}
                    </div>
                    {error && (
                        <div className="text-red-500 text-xs font-medium text-left">
                            {error}
                        </div>
                    )}
                </div>
            </>
        );
    }
);

const TextField =
    TextFieldComponent as unknown as FunctionComponent<TextFieldProps>;

export { TextField };
