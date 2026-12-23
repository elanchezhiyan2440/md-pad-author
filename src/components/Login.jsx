import { useState } from "react";
import { Link } from "react-router";
import "./LoginForms.css"


function LoginPage() {

    const [formData, setFormData] = useState({ email: "", password: "" });
    const [err, setError] = useState("");
    const [showError, setShowError] = useState(false);

    function handleChange(e) {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        try {
            const res = await fetch("http://localhost:3001/user/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            })

            const data = await res.json();
            if (!res.ok) {
                setError(data.error || "Invalid credentials");
                setShowError(true);
                console.error(err);
                return;
            }

            localStorage.setItem("token", data.token);
        } catch (error) {
            setError(error.message);
        }

    }

    return (
        <main>
            <h1>Login to MDPad</h1>
            <form onSubmit={handleSubmit} >
                
                <div className="inputSection">
                    <label htmlFor="email">Email:</label>
                    <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="inputSection">
                    <label htmlFor="password">Password:</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} id="password" required />
                </div>
                <div className="submitSection">
                    <input type="submit" value="Sign in" />
                    <Link to="/register" className="formLinks">Forgot password?</Link>
                </div>
            </form>
            {showError && <p className="ErrorMessage">Invalid Credentials. Please try again.</p>}
            <p>or</p>
            <Link to="/register" className="formLinks">Register a new Account</Link>
        </main>
    )
}

export default LoginPage;