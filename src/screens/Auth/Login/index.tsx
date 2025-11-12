import { useNavigate } from 'react-router-dom';
import { AuthHeader, Button, MyLink, TextField } from '../../../components';
import { path } from '../../../navigation/commanPaths';
import Strings from '../../../resources/localization';
import { useMutation } from '@tanstack/react-query';
import { login } from '../../../api/adapters/auth';
import { notify } from '../../../utils/helpers/toaster.helpers';
import { useForm } from 'react-hook-form';
import validation from '../../../utils/validation';
import { setToken } from '../../../utils/helpers/cookies.helpers';

const Login = () => {
    const navigate = useNavigate();

    const { mutate: loginMutate, isPending } = useMutation({
        mutationFn: (data: LoginRequest) => login(data),
        onSuccess: (data) => {
            navigate(path.dashboard);
            notify('success', data.message);
            setToken(data.data.token);
        },
        onError: (error) => {
            notify('error', error.message);
        },
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginRequest>();

    return (
        <div className="h-screen w-full flex items-center justify-center overflow-hidden">
            <div className="w-[508px] h-[689px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
                <AuthHeader />
                <div className="bg-gray-50 px-8 py-8 flex-1 flex flex-col">
                    <h2 className="text-center text-gray-800 text-lg font-bold mb-8">
                        {Strings.login}
                    </h2>{' '}
                    <form onSubmit={handleSubmit((data) => loginMutate(data))}>
                        <div className="space-y-4 mb-6">
                            <TextField
                                label={Strings.email_}
                                placeHolder={Strings.email_placeholder}
                                type="text"
                                error={errors.sEmail?.message}
                                {...register('sEmail', {
                                    required: Strings.email_is_required,
                                    validate: (value) => {
                                        return validation.fieldIsEmail(
                                            value,
                                            'Email',
                                            'email'
                                        );
                                    },
                                })}
                            />

                            <TextField
                                label={Strings.password}
                                placeHolder={Strings.password_placeholder}
                                type="password"
                                error={errors.sPassword?.message}
                                {...register('sPassword', {
                                    required: Strings.password_is_required,
                                })}
                            />
                        </div>
                        <Button
                            title={Strings.login}
                            btnVariant="primary"
                            type="submit"
                            isLoading={isPending}
                            // onClick={handleSubmit((data) => loginMutate(data))}
                        />
                    </form>
                    <div className="text-center">
                        <MyLink
                            to={path.forgotPassword}
                            className="text-blue-600 text-sm font-medium hover:underline"
                        >
                            {Strings.forgot_password}{' '}
                        </MyLink>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
