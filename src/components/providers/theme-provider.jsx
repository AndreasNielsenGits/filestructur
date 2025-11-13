"use client";

import { createContext, useEffect, useState } from "react";

export const themeContext = createContext("lightTheme");

export default function ThemeProvider({ children }) {
    const [theme, setTheme] = useState("lightTheme");

    useEffect(function () {
        if (window.matchMedia && window.matchMedia ('(prefers-color-scheme: dark)').matches){
            setTheme("darkTheme");
        } else {
            setTheme(localStorage.getItem("theme") || "lightTheme");
        }
    }, [])

    return (
        <themeContext.Provider value={{ theme, setTheme}}>
            <body className="theme">
            {children}
        </body>
        </themeContext.Provider>
    )
}