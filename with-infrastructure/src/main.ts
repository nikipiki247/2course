import confetti from "canvas-confetti";
import "./style.css";
import { validateEmail, validatePassword } from "./validation";
import { restoreLoginData, saveLoginData, clearLoginData } from "./storage";
import type { LoginData } from "./types";

// Захардкоженные правильные данные
const VALID_EMAIL = "HSEstudent@edu.hse.ru";
const VALID_PASSWORD = "123456";

// ===== Поиск элементов =====

function getElement<T extends HTMLElement>(selector: string): T {
    const element = document.querySelector<T>(selector);

    if (!element) {
        throw new Error(`Не найден элемент: ${selector}`);
    }

    return element;
}

const form = getElement<HTMLFormElement>("#login-form");
const emailInput = getElement<HTMLInputElement>("#email");
const passwordInput = getElement<HTMLInputElement>("#password");
const passwordToggle = getElement<HTMLButtonElement>("#password-toggle");
const keepSession = getElement<HTMLInputElement>("#keep-session");
const submitButton = getElement<HTMLButtonElement>("#submit-button");
const emailError = getElement<HTMLParagraphElement>("#email-error");
const passwordError = getElement<HTMLParagraphElement>("#password-error");
const formMessage = getElement<HTMLParagraphElement>("#form-message");
const logo = getElement<HTMLAnchorElement>(".logo");

// ===== Ошибки полей =====

function setFieldError(input: HTMLInputElement, errorElement: HTMLElement, message: string): void {
    errorElement.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");

    if (message) {
        input.classList.add("is-invalid", "shake");
        window.setTimeout(() => input.classList.remove("shake"), 400);
    } else {
        input.classList.remove("is-invalid");
    }
}

function validateForm(): boolean {
    const emailResult = validateEmail(emailInput.value);
    const passwordResult = validatePassword(passwordInput.value);

    setFieldError(emailInput, emailError, emailResult.message);
    setFieldError(passwordInput, passwordError, passwordResult.message);

    return emailResult.isValid && passwordResult.isValid;
}

// ===== Сообщения формы =====

type MessageType = "error" | "success";

function showMessage(text: string, type: MessageType): void {
    formMessage.textContent = text;
    formMessage.classList.remove("is-error", "is-success");
    formMessage.classList.add(`is-${type}`);
}

function clearMessage(): void {
    formMessage.textContent = "";
    formMessage.classList.remove("is-error", "is-success");
}

// ===== Загрузка кнопки =====

function setLoading(isLoading: boolean): void {
    submitButton.disabled = isLoading;
    submitButton.classList.toggle("is-loading", isLoading);
}

// ===== Пасхалки =====

function launchConfetti(): void {
    confetti({
        particleCount: 120,
        spread: 75,
        origin: { y: 0.6 },
    });
}

let logoClicks = 0;

logo.addEventListener("click", (event) => {
    event.preventDefault();
    logoClicks += 1;

    if (logoClicks === 3) {
        logoClicks = 0;
        launchConfetti();
    }
});

// ===== Восстановление сохраненных данных =====

function fillFormFromStorage(): void {
    const stored = restoreLoginData();

    if (!stored) {
        return;
    }

    emailInput.value = stored.email;
    passwordInput.value = stored.password;
    keepSession.checked = true;
}

// ===== Обработчики =====

emailInput.addEventListener("input", () => {
    setFieldError(emailInput, emailError, validateEmail(emailInput.value).message);
    clearMessage();
});

passwordInput.addEventListener("input", () => {
    setFieldError(passwordInput, passwordError, validatePassword(passwordInput.value).message);
    clearMessage();
});

passwordToggle.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";
    passwordToggle.textContent = isHidden ? "Скрыть" : "Показать";
    passwordToggle.setAttribute("aria-pressed", String(isHidden));
    passwordToggle.setAttribute("aria-label", isHidden ? "Скрыть пароль" : "Показать пароль");
});

keepSession.addEventListener("change", () => {
    if (!keepSession.checked) {
        clearLoginData();
    }
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
        showMessage("Проверьте поля формы", "error");
        return;
    }

    setLoading(true);
    clearMessage();

    window.setTimeout(() => {
        const data: LoginData = {
            email: emailInput.value.trim(),
            password: passwordInput.value,
            keepSession: keepSession.checked,
        };

        if (data.email === VALID_EMAIL && data.password === VALID_PASSWORD) {
            saveLoginData(data);
            showMessage("Добро пожаловать!", "success");
            launchConfetti();
        } else {
            showMessage("Неверный email или пароль", "error");
            setFieldError(passwordInput, passwordError, "Неверный пароль");
        }

        setLoading(false);
    }, 700);
});

// ===== Старт =====

fillFormFromStorage();
