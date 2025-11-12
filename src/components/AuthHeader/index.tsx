import { Images } from '../../resources';

const AuthHeader = () => {
    return (
        <div className="bg-white px-8 text-center flex-shrink-0">
            <img
                className="h-40 w-50 mx-auto"
                src={Images.StatusDaily}
                alt="Kaloroo Logo"
            />
        </div>
    );
};

export { AuthHeader };
