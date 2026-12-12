import type { ValidationResult } from "../types";

export const MIN_PASSWORD_LENGTH = 6;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function result(message: string): ValidationResult {
    return { message, isValid: message === "" };
}

export function validateEmail(value: string): ValidationResult {
    const email = value.trim();

    if (email === "") {
        return result("Введите email");
    }

    if (!EMAIL_PATTERN.test(email)) {
        return result("Похоже, это не email");
    }

    return result("");
}

export function validatePassword(value: string): ValidationResult {
    if (value === "") {
        return result("Введите пароль");
    }

    if (value.length < MIN_PASSWORD_LENGTH) {
        return result(`Минимум ${MIN_PASSWORD_LENGTH} символов`);
    }

    return result("");
}
