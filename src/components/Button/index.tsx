import { ThreeDots } from 'react-loader-spinner';
import { Link } from 'react-router-dom';

const Button = ({
    title,
    id = 'btn',
    onClick,
    isLoading,
    btnVariant,
    btnLink,
    url = '/',
    icon,
    isDisabled,
    type = 'button',
}: ButtonProps) => {
    const getButtonStyle = () => {
        switch (btnVariant) {
            case 'primary':
                return 'w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-md transition duration-200 mb-4';
            default:
                return '';
        }
    };

    if (btnLink) {
        return (
            <Link to={url} className={`${getButtonStyle()}`}>
                {isLoading ? (
                    <div className="flex items-center justify-center">
                        <ThreeDots
                            height="40"
                            width="40"
                            radius="9"
                            color="white"
                            ariaLabel="three-dots-loading"
                            visible={true}
                        />
                    </div>
                ) : (
                    <>
                        {icon && (
                            <div className="w-4 h-4 relative">
                                <img src={icon} alt="" />
                            </div>
                        )}
                        {title}
                    </>
                )}
            </Link>
        );
    }

    return (
        <button
            id={id}
            type={type}
            onClick={onClick}
            disabled={isDisabled || isLoading}
            data-testid={id}
            className={`${getButtonStyle()}`}
        >
            {isLoading ? (
                <div className="flex items-center justify-center">
                    <ThreeDots
                        height="40"
                        width="40"
                        radius="9"
                        color="white"
                        ariaLabel="three-dots-loading"
                        visible={true}
                    />
                </div>
            ) : (
                <>
                    {icon && (
                        <div className="w-4 h-4 relative">
                            <img src={icon} alt="" />
                        </div>
                    )}
                    {title}
                </>
            )}
        </button>
    );
};

export { Button };
