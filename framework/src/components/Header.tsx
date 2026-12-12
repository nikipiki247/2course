import type { MouseEvent } from "react";

type HeaderProps = {
    onLogoClick: () => void;
};

export function Header({ onLogoClick }: HeaderProps) {
    function handleLogoClick(event: MouseEvent<HTMLAnchorElement>) {
        event.preventDefault();
        onLogoClick();
    }

    return (
        <header className="page-header">
            <div className="header-inner">
                <a
                    className="logo"
                    href="#"
                    aria-label="На главную страницу HSE"
                    onClick={handleLogoClick}
                >
                    <span className="logo-mark" aria-hidden="true">
                        HSE
                    </span>
                    <span className="logo-text">Student Portal</span>
                </a>
            </div>
        </header>
    );
}
