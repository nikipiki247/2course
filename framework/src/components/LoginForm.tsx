import { useState, type FormEvent } from "react";
import confetti from "canvas-confetti";
import { InputField } from "./InputField";
import { Button } from "./Button";
import { SocialButton } from "./SocialButton";
import { useLoginStore } from "../store/loginStore";

function launchConfetti() {
    confetti({
        particleCount: 120,
        spread: 75,
        origin: { y: 0.6 },
    });
}

export function LoginForm() {
    // берем только нужные поля, чтобы форма не перерисовывалась целиком
    const email = useLoginStore((state) => state.email);
    const password = useLoginStore((state) => state.password);
    const keepSession = useLoginStore((state) => state.keepSession);
    const isSubmitting = useLoginStore((state) => state.isSubmitting);
    const emailError = useLoginStore((state) => state.emailError);
    const passwordError = useLoginStore((state) => state.passwordError);
    const message = useLoginStore((state) => state.message);
    const messageType = useLoginStore((state) => state.messageType);

    const setEmail = useLoginStore((state) => state.setEmail);
    const setPassword = useLoginStore((state) => state.setPassword);
    const setKeepSession = useLoginStore((state) => state.setKeepSession);
    const submit = useLoginStore((state) => state.submit);

    // видимость пароля нужна только этой форме, поэтому храним локально
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const isSuccess = await submit();

        if (isSuccess) {
            launchConfetti();
        }
    }

    function togglePasswordVisibility() {
        setIsPasswordVisible((isVisible) => !isVisible);
    }

    const messageClassName = ["form-message", messageType ? `is-${messageType}` : ""]
        .filter(Boolean)
        .join(" ");

    return (
        <section className="auth-card" aria-labelledby="auth-title">
            <h1 id="auth-title" className="auth-title">
                Вход
            </h1>
            <p className="auth-subtitle">Используйте корпоративный аккаунт HSE</p>

            <div className="social-buttons">
                <SocialButton icon="G" iconClass="icon-google" label="Войти через Google" />
                <SocialButton icon="VK" iconClass="icon-vk" label="Войти через ВКонтакте" />
            </div>

            <div className="divider">
                <span>или</span>
            </div>

            <form className="login-form" id="login-form" noValidate onSubmit={handleSubmit}>
                <InputField
                    id="email"
                    label="Email"
                    type="email"
                    value={email}
                    placeholder="student@edu.hse.ru"
                    autoComplete="username"
                    error={emailError}
                    onChange={setEmail}
                />

                <InputField
                    id="password"
                    label="Пароль"
                    type={isPasswordVisible ? "text" : "password"}
                    value={password}
                    placeholder="Введите пароль"
                    autoComplete="current-password"
                    error={passwordError}
                    onChange={setPassword}
                    trailing={
                        <button
                            className="password-toggle"
                            type="button"
                            aria-label={isPasswordVisible ? "Скрыть пароль" : "Показать пароль"}
                            aria-pressed={isPasswordVisible}
                            onClick={togglePasswordVisibility}
                        >
                            {isPasswordVisible ? "Скрыть" : "Показать"}
                        </button>
                    }
                />

                <a className="link-forgot" href="#">
                    Забыли пароль?
                </a>

                <label className="checkbox">
                    <input
                        className="checkbox-input"
                        id="keep-session"
                        name="keepSession"
                        type="checkbox"
                        checked={keepSession}
                        onChange={(event) => setKeepSession(event.target.checked)}
                    />
                    <span className="checkbox-text">Сохранять сессию</span>
                </label>

                <Button isLoading={isSubmitting} label="Войти" />

                <p className={messageClassName} id="form-message" aria-live="polite">
                    {message}
                </p>
            </form>

            <p className="auth-footer">
                Нет аккаунта?{" "}
                <a className="link-join" href="#">
                    Зарегистрироваться
                </a>
            </p>
        </section>
    );
}
