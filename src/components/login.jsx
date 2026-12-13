import { useState } from "react";
import "./login.css"
import { useNavigate } from "react-router-dom";


function LoginPage() {

    const [formData, setFormData] = useState({ email: "", password: "" });
    const [err, setError] = useState("");
    // const navigate = useNavigate();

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
            const res = await fetch("http:localhost:3001/user/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            })

            const data = await res.json();
            if (!res.ok) {
                setError(data.error || "Invalid credentials");
                return;
            }

            localStorage.setItem("token", data.token);
            // navigate("/");
        } catch (error) {
            setError(error);
        }

    }

    return (
        <main>
            <h1>Login to MDPad</h1>
            <form action={handleSubmit} >
                
                <div className="inputSection">
                    <label htmlFor="email">Email:</label>
                    <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="inputSection">
                    <label htmlFor="password">Password:</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} id="password required" />
                </div>
                <div className="submitSection">
                    <input type="submit" value="Sign in" />
                    <a href="#" className="formLinks">Forgot password?</a>
                </div>
            </form>
            <p>or</p>
            <a href="#" className="formLinks">Register a new Account</a>
        </main>
    )
}

export default LoginPage;