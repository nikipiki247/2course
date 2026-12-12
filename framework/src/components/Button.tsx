type ButtonProps = {
    isLoading: boolean;
    label: string;
};

export function Button({ isLoading, label }: ButtonProps) {
    const className = ["btn", "btn-primary", isLoading ? "is-loading" : ""]
        .filter(Boolean)
        .join(" ");

    return (
        <button className={className} type="submit" disabled={isLoading}>
            <span className="btn-label">{label}</span>
            <span className="btn-spinner" aria-hidden="true"></span>
        </button>
    );
}
