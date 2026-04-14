"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        if (email === "admin@gmail.com" && password === "admin1234") {
            localStorage.setItem("auth", "true");
            localStorage.setItem("isAdmin", "true");
            router.push("/");
        } else if (email === "user@gmail.com" && password === "user1234") {
            localStorage.setItem("auth", "true");
            localStorage.setItem("isAdmin", "false");
            router.push("/");
        } else {
            alert("Identifiants incorrects");
        }
    };

    return (
        <div className="flex min-h-screen flex-col gap-10 bg-linear-to-br from-pink-300 to-purple-300 p-10 font-space-grotesk">
            <h1 className="text-4xl font-bold text-gray-800 mx-auto">Page de connexion</h1>

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded border border-gray-500 px-3 py-2"
            />

            <input
                type="password"
                placeholder="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded border border-gray-500 px-3 py-2"
            />

            <button
                onClick={handleLogin}
                className="rounded bg-green-400 px-4 py-2 text-sm font-semibold text-white"
            >
                Se connecter
            </button>
        </div>
    );
}