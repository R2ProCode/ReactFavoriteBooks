import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import getAxios from "./AuthAxios";

export default function SignUpForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [userData, setUserData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: ''
    });

    const navigate = useNavigate();

    const onTextChange = e => {
        const copy = { ...userData };
        copy[e.target.name] = e.target.value;
        setUserData(copy);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        await getAxios().post('/api/account/signup', userData);
        navigate('/login');
    };

    const { firstName, lastName, email, password } = userData;

    return (
        <div className="container mt-5 pt-4">
            <div className="row justify-content-center">
                <div className="col-11 col-sm-8 col-md-5 col-lg-4">

                    <form onSubmit={handleSubmit} className="p-4 border rounded-3 bg-white shadow-sm">
                        <div className="row g-2 mb-2">

                            <div className="col-6">
                                <label className="form-label small fw-semibold mb-1">First Name</label>
                                <input onChange={onTextChange} value={firstName} type="text" className="form-control form-control-sm" name="firstName" placeholder="First name" required />
                            </div>

                            <div className="col-6">
                                <label className="form-label small fw-semibold mb-1">Last Name</label>
                                <input onChange={onTextChange} value={lastName} type="text" className="form-control form-control-sm" name="lastName" placeholder="Last name" required />
                            </div>

                        </div>

                        <div className="mb-2">
                            <label className="form-label small fw-semibold mb-1">Email Address</label>
                            <input onChange={onTextChange} value={email} type="email" className="form-control form-control-sm" name="email" placeholder="Enter your email" required />
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-semibold mb-1">Password</label>
                            <div className="input-group input-group-sm">
                                <input onChange={onTextChange} value={password} type={showPassword ? "text" : "password"} className="form-control" name="password" placeholder="Create a password" required />
                                <button type="button" className="btn btn-outline-secondary" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"}</button>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary btn-sm w-100 fw-bold py-2">Sign Up</button>

                        <div className="text-center mt-3 small">
                            <span className="text-muted">Already have an account? </span>
                            <Link to="/login" className="text-decoration-none fw-bold">Log In</Link>
                        </div>

                    </form>

                </div>
            </div>
        </div>
    );
}
