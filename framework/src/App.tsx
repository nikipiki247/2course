import { useRef } from "react";
import confetti from "canvas-confetti";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { LoginForm } from "./components/LoginForm";

const LOGO_CLICKS_TO_EASTER_EGG = 3;

export function App() {
    const logoClicks = useRef(0);

    function handleLogoClick() {
        logoClicks.current += 1;

        if (logoClicks.current === LOGO_CLICKS_TO_EASTER_EGG) {
            logoClicks.current = 0;
            confetti({ particleCount: 120, spread: 75, origin: { y: 0.3 } });
        }
    }

    return (
        <>
            <a className="skip-link" href="#main-content">
                Перейти к содержимому
            </a>
            <Header onLogoClick={handleLogoClick} />
            <main id="main-content" className="page-main">
                <LoginForm />
            </main>
            <Footer />
        </>
    );
}
