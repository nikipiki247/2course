import type { ReactNode } from "react";

type InputFieldProps = {
    id: string;
    label: string;
    type: string;
    value: string;
    placeholder: string;
    autoComplete: string;
    error: string;
    onChange: (value: string) => void;
    trailing?: ReactNode;
};

export function InputField({
    id,
    label,
    type,
    value,
    placeholder,
    autoComplete,
    error,
    onChange,
    trailing,
}: InputFieldProps) {
    const inputClassName = ["field-input", error ? "is-invalid" : ""].filter(Boolean).join(" ");

    const input = (
        <input
            className={inputClassName}
            id={id}
            name={id}
            type={type}
            value={value}
            placeholder={placeholder}
            autoComplete={autoComplete}
            aria-describedby={`${id}-error`}
            aria-invalid={error !== ""}
            onChange={(event) => onChange(event.target.value)}
            required
        />
    );

    return (
        <div className="field">
            <label className="field-label" htmlFor={id}>
                {label}
            </label>
            {trailing ? (
                <div className="password-wrap">
                    {input}
                    {trailing}
                </div>
            ) : (
                input
            )}
            <p className="field-error" id={`${id}-error`} role="alert">
                {error}
            </p>
        </div>
    );
}
