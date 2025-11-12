import type { FunctionComponent } from 'react';
import { ThreeDots } from 'react-loader-spinner';
import { Link } from 'react-router-dom';

const MyLink: FunctionComponent<MyLinkProps> = ({
    onClick,
    children,
    isLoading,
    to = '#',
    className,
}) => {
    const handleClick = (e: React.MouseEvent) => {
        if (onClick) onClick(e);
    };

    return (
        <div className={className}>
            {isLoading ? (
                <ThreeDots
                    height="20"
                    width="20"
                    radius="9"
                    color="#4254bc"
                    ariaLabel="loading"
                    visible={true}
                />
            ) : (
                <Link to={to} onClick={handleClick}>
                    {children}
                </Link>
            )}
        </div>
    );
};

export { MyLink };
