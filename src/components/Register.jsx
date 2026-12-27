import { useState } from "react";
import "./LoginForms.css"
import { Link,useNavigate } from "react-router";

function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ full_name: "", email: "", username: "", password: "", confirmPassword: "" });
    const [error, setError] = useState("");
    const [showError, setShowError] = useState(false);

    function handleChange(e) {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        try {
            if (formData.password !== formData.confirmPassword) {
                setShowError(true);
                return;
            }

            const { confirmPassword, ...payload } = formData;

            const res = await fetch("http://localhost:3001/user/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await res.json();
            
            if (!res.ok) {
                setError(data.error || "Registration failed");
                setShowError(true);
                return;
            }

            navigate("/login");

        } catch (err) {
            setError(err.message);
            console.log(error);
        }
    }

    return (
        <main>
            <h1>Sign up as an Author</h1>
            <form onSubmit={handleSubmit}>
                <div className="inputSection">
                    <label htmlFor="fullname">Full Name</label>
                    <input type="text" name="full_name" id="" required onChange={handleChange} value={formData.full_name} />
                </div>
                <div className="inputSection">
                    <label htmlFor="username">Username</label>
                    <input type="text" name="username" id="" required onChange={handleChange} value={formData.username} />
                </div>
                <div className="inputSection">
                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="" required onChange={handleChange} value={formData.email} />
                </div>
                <div className="inputSection">
                    <label htmlFor="password">Enter Password:</label>
                    <input type="password" name="password" id="" required onChange={handleChange} value={formData.password} />
                </div>
                <div className="inputSection">
                    <label htmlFor="confirmPassword">Confirm Password:</label>
                    <input type="password" name="confirmPassword" id="" required onChange={handleChange} value={formData.confirmPassword} />
                </div>
                <div className="submitSection">
                    <input type="submit" value="Register" />
                    <p>or</p>
                    <Link to="/login" className="formLinks">Login instead</Link>
                </div>
            </form>
            {showError && <p className="ErrorMessage">{error||`Validation Error. Please try again`}</p>}
        </main>
    )
}

export default Register