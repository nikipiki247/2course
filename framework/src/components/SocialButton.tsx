type SocialButtonProps = {
    icon: string;
    iconClass: string;
    label: string;
};

export function SocialButton({ icon, iconClass, label }: SocialButtonProps) {
    return (
        <button className="btn btn-social" type="button">
            <span className={`icon ${iconClass}`} aria-hidden="true">
                {icon}
            </span>
            {label}
        </button>
    );
}
