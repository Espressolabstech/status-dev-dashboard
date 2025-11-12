import { AuthHeader, Button, MyLink, TextField } from '../../../components';
import { path } from '../../../navigation/commanPaths';
import Strings from '../../../resources/localization';

const ForgotPassword = () => {
    return (
        <div className="h-screen w-full flex items-center justify-center overflow-hidden">
            <div className="w-[508px] h-[689px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
                <AuthHeader />
                <div className="bg-gray-50 px-8 py-8 flex-1 flex flex-col">
                    <h2 className="text-center text-gray-800 text-lg font-bold mb-8">
                        {Strings.forgot_password}
                    </h2>
                    <div className="space-y-4 mb-6">
                        <TextField
                            label={Strings.email_mobile_number}
                            placeHolder={
                                Strings.email_mobile_number_placeholder
                            }
                            type="text"
                        />
                    </div>
                    <Button
                        title={Strings.send_link}
                        btnVariant="primary"
                        type="submit"
                    />
                    <div className="text-center">
                        <MyLink
                            to={path.login}
                            className="text-blue-600 text-sm font-medium hover:underline"
                        >
                            {Strings.back_to_login}{' '}
                        </MyLink>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
