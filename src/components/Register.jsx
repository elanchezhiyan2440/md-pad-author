import { useState } from "react";
import "./LoginForms.css"
import { Link } from "react-router";

function Register() {

    const [formData, setFormData] = useState({fullname:"",email:"",password:"",confirmPassword:""});
    const [error, setError] = useState("");
    const [showError, setShowError] = useState(false);

    function handleChange(e){
        setFormData((prev)=>({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }
    
    async function handleSubmit(e){
        e.preventDefault();
        setError("");

        try {
            if(formData.password === formData.confirmPassword){
                setShowError(true);
                return;
            }

            const res = await fetch("http://localhost:3001/user/register",{
                method:"POST"
            });
        } catch (error) {
            
        }
    }

    return (
        <main>
            <h1>Sign up as an Author</h1>
            <form onSubmit={handleSubmit}>
            <div className="inputSection">
                <label htmlFor="fullname">Full Name</label>
                <input type="text" name="fullname" id="" required onChange={handleChange} value={formData.fullname}/>
            </div>
            <div className="inputSection">
                <label htmlFor="email">Email</label>
                <input type="email" name="email" id="" required onChange={handleChange} value={formData.email}/>
            </div>
            <div className="inputSection">
                <label htmlFor="password">Enter Password:</label>
                <input type="password" name="password" id="" required onChange={handleChange} value={formData.password}/>
            </div>
            <div className="inputSection">
                <label htmlFor="confirmPassword">Confirm Password:</label>
                <input type="password" name="confirmPassword" id="" required onChange={handleChange} value={formData.confirmPassword}/>
            </div>
            <div className="submitSection">
                <input type="submit" value="Register" />
                <p>or</p>
                <Link to="/login" className="formLinks">Login instead</Link>
            </div>
            </form>
                {showError && <p className="ErrorMessage">Validation Error. Please try again</p>}
        </main>
    )
}

export default Register