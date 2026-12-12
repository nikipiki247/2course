// ===== Константы =====
const VALID_EMAIL = "HSEstudent@edu.hse.ru";
const VALID_PASSWORD = "123456";
const STORAGE_KEY = "hse-login-data";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

// ===== Элементы =====
const form = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const passwordToggle = document.getElementById("password-toggle");
const keepSession = document.getElementById("keep-session");
const submitButton = document.getElementById("submit-button");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const formMessage = document.getElementById("form-message");
const logo = document.querySelector(".logo");

// ===== Валидация =====

// Именованная функция: проверяет email и возвращает текст ошибки или пустую строку
function validateEmail(value) {
    const email = value.trim();

    if (email === "") {
        return "Введите email";
    }
    if (!EMAIL_PATTERN.test(email)) {
        return "Похоже, это не email";
    }
    return "";
}

// Именованная функция: проверяет пароль
function validatePassword(value) {
    if (value === "") {
        return "Введите пароль";
    }
    if (value.length < MIN_PASSWORD_LENGTH) {
        return "Минимум " + MIN_PASSWORD_LENGTH + " символов";
    }
    return "";
}

// Показывает ошибку поля и запускает анимацию дрожания
function setFieldError(input, errorElement, message) {
    errorElement.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");

    if (message) {
        input.classList.add("is-invalid", "shake");
        // Убираем класс, чтобы анимация могла запуститься снова
        setTimeout(() => input.classList.remove("shake"), 400);
    } else {
        input.classList.remove("is-invalid");
    }
}

// Проверяет оба поля, возвращает true, если всё в порядке
function validateForm() {
    const emailMessage = validateEmail(emailInput.value);
    const passwordMessage = validatePassword(passwordInput.value);

    setFieldError(emailInput, emailError, emailMessage);
    setFieldError(passwordInput, passwordError, passwordMessage);

    return emailMessage === "" && passwordMessage === "";
}

// ===== Сообщения =====

function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.classList.remove("is-error", "is-success");

    if (type) {
        formMessage.classList.add("is-" + type);
    }
}

function clearMessage() {
    formMessage.textContent = "";
    formMessage.classList.remove("is-error", "is-success");
}

// ===== Хранение данных в sessionStorage =====

function saveLoginData() {
    if (!keepSession.checked) {
        sessionStorage.removeItem(STORAGE_KEY);
        return;
    }

    const data = {
        email: emailInput.value.trim(),
        password: passwordInput.value,
    };

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function restoreLoginData() {
    const raw = sessionStorage.getItem(STORAGE_KEY);

    if (!raw) {
        return;
    }

    try {
        const data = JSON.parse(raw);
        emailInput.value = data.email || "";
        passwordInput.value = data.password || "";
        keepSession.checked = true;
    } catch (error) {
        console.warn("Не удалось прочитать сохранённые данные", error);
        sessionStorage.removeItem(STORAGE_KEY);
    }
}

// ===== Загрузка кнопки =====

function setLoading(isLoading) {
    submitButton.disabled = isLoading;
    submitButton.classList.toggle("is-loading", isLoading);
}

// ===== Пасхалки =====

// Конфетти после успешного входа
function launchConfetti() {
    if (typeof confetti !== "function") {
        return;
    }

    confetti({
        particleCount: 120,
        spread: 75,
        origin: { y: 0.6 },
    });
}

// Секрет: тройной клик по логотипу тоже запускает конфетти
let logoClicks = 0;
logo.addEventListener("click", (event) => {
    event.preventDefault();
    logoClicks += 1;

    if (logoClicks === 3) {
        logoClicks = 0;
        launchConfetti();
    }
});

// ===== Обработчики =====

// Стрелочная функция: проверяем поле сразу при вводе
emailInput.addEventListener("input", () => {
    setFieldError(emailInput, emailError, validateEmail(emailInput.value));
    clearMessage();
});

passwordInput.addEventListener("input", () => {
    setFieldError(passwordInput, passwordError, validatePassword(passwordInput.value));
    clearMessage();
});

// Кнопка «Показать / скрыть пароль»
passwordToggle.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";
    passwordToggle.textContent = isHidden ? "Скрыть" : "Показать";
    passwordToggle.setAttribute("aria-pressed", String(isHidden));
    passwordToggle.setAttribute("aria-label", isHidden ? "Скрыть пароль" : "Показать пароль");
});

// Отправка формы
form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
        showMessage("Проверьте поля формы", "error");
        return;
    }

    setLoading(true);
    clearMessage();

    // Небольшая задержка, чтобы было видно загрузку кнопки
    setTimeout(() => {
        const email = emailInput.value.trim();
        const password = passwordInput.value;

        if (email === VALID_EMAIL && password === VALID_PASSWORD) {
            saveLoginData();
            showMessage("Добро пожаловать!", "success");
            launchConfetti();
        } else {
            showMessage("Неверный email или пароль", "error");
            setFieldError(passwordInput, passwordError, "Неверный пароль");
        }

        setLoading(false);
    }, 700);
});

// ===== Инициализация =====
restoreLoginData();
