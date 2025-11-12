import { AuthHeader, Button, TextField } from '../../../components';
import Strings from '../../../resources/localization';

const ResetPassword = () => {
    return (
        <div className="h-screen w-full flex items-center justify-center overflow-hidden">
            <div className="w-[508px] h-[689px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
                <AuthHeader />
                <div className="bg-gray-50 px-8 py-8 flex-1 flex flex-col">
                    <h2 className="text-center text-gray-800 text-lg font-bold mb-8">
                        {Strings.reset_password}
                    </h2>
                    <div className="space-y-4 mb-6">
                        <TextField
                            label={Strings.new_password}
                            placeHolder={Strings.new_password_placeholder}
                            type="password"
                        />
                        <TextField
                            label={Strings.confirm_password}
                            placeHolder={Strings.confirm_password_placeholder}
                            type="password"
                        />
                    </div>
                    <Button
                        title={Strings.reset_password}
                        btnVariant="primary"
                        type="submit"
                    />
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
