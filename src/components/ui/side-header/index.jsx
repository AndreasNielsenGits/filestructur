import Link from "next/link";
import LoginForm from "../login-form";
import ThemeSwitch from "../theme-switch";

export default function SiteHeader() {
    return (
        <header className="flex justify-between bg-gradient-to-b from-pink-500 to-pink-800">
            <Link href="/">Repetition med WU12</Link>
            <ThemeSwitch />
            <LoginForm />
        </header>
    )
}