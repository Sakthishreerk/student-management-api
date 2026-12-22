
import { useState } from "react";
import { registerUser } from "../api/auth";

function Register({ onSwitch }) {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [profilePic, setProfilePic] = useState(null);
    const [message, setMessage] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const formData = new FormData();

            formData.append("username", username);
            formData.append("email", email);
            formData.append("password", password);

            if (profilePic) {
                formData.append("profilePic", profilePic);
            }

            const response = await registerUser(formData);

            setMessage(response.data.message);

            setUsername("");
            setEmail("");
            setPassword("");
            setProfilePic(null);

            e.target.reset();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    return (
        <div className="auth-container">

            <form className="auth-form" onSubmit={handleRegister}>

                <h2>Create Account</h2>
                <p>Register to get started</p>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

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

                <label>Profile Picture (Optional)</label>

                <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) =>
                        setProfilePic(e.target.files[0] || null)
                    }
                />

                <button type="submit">
                    Register
                </button>

                {message && <p className="message">{message}</p>}

                <p>
                    Already have an account?{" "}
                    <span onClick={onSwitch}>Login</span>
                </p>

            </form>

        </div>
    );
}

export default Register;
