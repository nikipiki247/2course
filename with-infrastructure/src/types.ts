/** Данные, которые пользователь вводит в форму входа. */
export type LoginData = {
    email: string;
    password: string;
    keepSession: boolean;
};

/** Результат проверки одного поля: текст ошибки или пустая строка. */
export type ValidationResult = {
    message: string;
    isValid: boolean;
};

/** То, что попадает в sessionStorage. */
export type StoredLogin = {
    email: string;
    password: string;
};
