
import { useState } from "react";
import { loginUser } from "../api/auth";

function Login({ onLogin, onSwitch }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const response = await loginUser({
                email,
                password
            });

            onLogin(response.data);

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Login failed"
            );
        }
    };

    return (
        <div className="auth-container">

            <form className="auth-form" onSubmit={handleLogin}>

                <h2>Welcome Back</h2>
                <p>Login to your account</p>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    Login
                </button>

                {message && <p className="message">{message}</p>}

                <p>
                    Don't have an account?{" "}
                    <span onClick={onSwitch}>Register</span>
                </p>

            </form>

        </div>
    );
}

export default Login;
