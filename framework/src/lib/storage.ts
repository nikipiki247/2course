import type { LoginData, StoredLogin } from "../types";

const STORAGE_KEY = "hse-login-data";

export function saveLoginData(data: LoginData): void {
    if (!data.keepSession) {
        sessionStorage.removeItem(STORAGE_KEY);
        return;
    }

    const stored: StoredLogin = {
        email: data.email,
        password: data.password,
    };

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
}

export function restoreLoginData(): StoredLogin | null {
    const raw = sessionStorage.getItem(STORAGE_KEY);

    if (!raw) {
        return null;
    }

    try {
        const parsed: unknown = JSON.parse(raw);

        if (!isStoredLogin(parsed)) {
            sessionStorage.removeItem(STORAGE_KEY);
            return null;
        }

        return parsed;
    } catch (error) {
        console.warn("Не удалось прочитать сохраненные данные", error);
        sessionStorage.removeItem(STORAGE_KEY);
        return null;
    }
}

export function clearLoginData(): void {
    sessionStorage.removeItem(STORAGE_KEY);
}

/** Проверяет, что из хранилища пришел объект нужной формы. */
function isStoredLogin(value: unknown): value is StoredLogin {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const candidate = value as Record<string, unknown>;

    return typeof candidate.email === "string" && typeof candidate.password === "string";
}
