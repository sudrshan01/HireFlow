import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "CANDIDATE",
        skills: ""
    });

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);

    const change = (event) => {

        setForm({
            ...form,
            [event.target.name]:
                event.target.value
        });
    };

    const register = async (event) => {

        event.preventDefault();

        setError("");
        setLoading(true);

        try {

            const response = await api.post(
                "/auth/register",
                form
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            const role = response.data.user.role;

            if (role === "CANDIDATE") {
                navigate("/candidate/dashboard");
            }

            else {
                navigate("/recruiter/dashboard");
            }

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Registration failed."
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <main className="auth-page">

            <div className="auth-card">

                <p className="eyebrow">
                    JOIN HIREFLOW
                </p>

                <h1>
                    Create Account
                </h1>

                {error && (
                    <div className="error">
                        {error}
                    </div>
                )}

                <form onSubmit={register}>

                    <label>
                        Full Name
                    </label>

                    <input
                        name="name"
                        value={form.name}
                        onChange={change}
                        placeholder="Your name"
                        required
                    />

                    <label>
                        Email
                    </label>

                    <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={change}
                        placeholder="you@example.com"
                        required
                    />

                    <label>
                        Password
                    </label>

                    <input
                        name="password"
                        type="password"
                        value={form.password}
                        onChange={change}
                        placeholder="Minimum 6 characters"
                        minLength="6"
                        required
                    />

                    <label>
                        Account Type
                    </label>

                    <select
                        name="role"
                        value={form.role}
                        onChange={change}
                    >
                        <option value="CANDIDATE">
                            Candidate
                        </option>

                        <option value="RECRUITER">
                            Recruiter
                        </option>
                    </select>

                    <label>
                        Skills
                    </label>

                    <input
                        name="skills"
                        value={form.skills}
                        onChange={change}
                        placeholder="Java, React, SQL"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Creating..."
                            : "Create Account"}
                    </button>

                </form>

                <p className="auth-link">
                    Already have an account?{" "}
                    <Link to="/login">
                        Login
                    </Link>
                </p>

            </div>

        </main>
    );
}

export default Register;