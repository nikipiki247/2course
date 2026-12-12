/** Данные, которые вводит пользователь. */
export type LoginData = {
    email: string;
    password: string;
    keepSession: boolean;
};

/** Результат проверки одного поля. */
export type ValidationResult = {
    message: string;
    isValid: boolean;
};

/** То, что хранится в sessionStorage. */
export type StoredLogin = {
    email: string;
    password: string;
};

/** Тип сообщения под формой. */
export type MessageType = "" | "error" | "success";
