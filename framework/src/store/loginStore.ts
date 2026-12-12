import { create } from "zustand";
import { validateEmail, validatePassword } from "../lib/validation";
import { clearLoginData, restoreLoginData, saveLoginData } from "../lib/storage";
import type { LoginData, MessageType } from "../types";

const VALID_EMAIL = "HSEstudent@edu.hse.ru";
const VALID_PASSWORD = "123456";
const SUBMIT_DELAY = 700;

type LoginState = {
    email: string;
    password: string;
    keepSession: boolean;
    isSubmitting: boolean;
    emailError: string;
    passwordError: string;
    message: string;
    messageType: MessageType;

    setEmail: (email: string) => void;
    setPassword: (password: string) => void;
    setKeepSession: (keepSession: boolean) => void;
    submit: () => Promise<boolean>;
    clearMessage: () => void;
};

/** Начальные значения берутся из sessionStorage, если там что-то есть. */
const stored = restoreLoginData();

export const useLoginStore = create<LoginState>((set, get) => ({
    email: stored?.email ?? "",
    password: stored?.password ?? "",
    keepSession: stored !== null,
    isSubmitting: false,
    emailError: "",
    passwordError: "",
    message: "",
    messageType: "",

    setEmail: (email) => {
        const emailResult = validateEmail(email);
        set({ email, emailError: emailResult.message, message: "", messageType: "" });
    },

    setPassword: (password) => {
        const passwordResult = validatePassword(password);
        set({ password, passwordError: passwordResult.message, message: "", messageType: "" });
    },

    setKeepSession: (keepSession) => {
        set({ keepSession });

        if (!keepSession) {
            clearLoginData();
        }
    },

    clearMessage: () => set({ message: "", messageType: "" }),

    submit: async () => {
        const { email, password, keepSession } = get();
        const emailResult = validateEmail(email);
        const passwordResult = validatePassword(password);

        set({
            emailError: emailResult.message,
            passwordError: passwordResult.message,
        });

        if (!emailResult.isValid || !passwordResult.isValid) {
            set({ message: "Проверьте поля формы", messageType: "error" });
            return false;
        }

        set({ isSubmitting: true, message: "", messageType: "" });

        // Имитация запроса на сервер
        await new Promise((resolve) => setTimeout(resolve, SUBMIT_DELAY));

        const data: LoginData = { email: email.trim(), password, keepSession };
        const isSuccess = data.email === VALID_EMAIL && data.password === VALID_PASSWORD;

        if (isSuccess) {
            saveLoginData(data);
            set({ isSubmitting: false, message: "Добро пожаловать!", messageType: "success" });
        } else {
            set({
                isSubmitting: false,
                message: "Неверный email или пароль",
                messageType: "error",
                passwordError: "Неверный пароль",
            });
        }

        return isSuccess;
    },
}));
