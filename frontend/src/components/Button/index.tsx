interface ButtonProps {
    value: string;
    type?: 'button' | 'submit' | 'reset';
    variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark' | 'outline-secondary';
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
}
export const Button = (
    { value, type = 'button', variant = 'primary', onClick, disabled = false, className = '' }: ButtonProps
) => {
    return (
        <button
            type={type}
            className={`btn btn-${variant} fw-bold shadow-sm ${className}`}
            onClick={onClick}
            disabled={disabled}
        >
            {value}
        </button>
    );
};
