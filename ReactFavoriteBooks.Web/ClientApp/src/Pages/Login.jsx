import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import getAxios from "./AuthAxios";
import { useAuth } from './AuthContext';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();
    const { setUser } = useAuth();

    const [userData, setUserData] = useState({ email: '', password: '' });
    const [isValidLogin, setIsValidLogin] = useState(true);

    const onTextChange = e => {
        const copy = { ...userData };
        copy[e.target.name] = e.target.value;
        setUserData(copy);
        if (!isValidLogin) setIsValidLogin(true);
    }

    const handleSubmit = async e => {
        try {
            e.preventDefault();
            const { data } = await getAxios().post('/api/account/login', userData);
            const { token } = data;
            localStorage.setItem('auth-token', token);
            setIsValidLogin(true);
            const { data: user } = await getAxios().get('/api/account/getcurrentuser');
            setUser(user);
            navigate('/');
        }
        catch (e) {
            setIsValidLogin(false);
        }
    }

    const { email, password } = userData;

    return (
        <div className="container mt-5 pt-4">
            <div className="row justify-content-center">
                <div className="col-11 col-sm-8 col-md-5 col-lg-4">
                    <form onSubmit={handleSubmit} className="p-4 border rounded-3 bg-white shadow-sm">
                        {!isValidLogin && <div className="alert alert-danger py-2 small text-center mb-3">Invalid email or password.</div>}

                        <div className="mb-2">
                            <label htmlFor="email" className="form-label small fw-semibold mb-1">Email Address</label>
                            <input onChange={onTextChange} value={email} type="email" className="form-control form-control-sm" name="email" id="email" placeholder="Enter your email" required />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="password" className="form-label small fw-semibold mb-1">Password</label>
                            <div className="input-group input-group-sm">
                                <input onChange={onTextChange} value={password} type={showPassword ? "text" : "password"} className="form-control" name="password" id="password" placeholder="Enter your password" required />
                                <button type="button" className="btn btn-outline-secondary" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"}</button>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary btn-sm w-100 fw-bold py-2">Login</button>

                        <div className="text-center mt-3 small">
                            <span className="text-muted">Don't have an account? </span>
                            <Link to="/signup" className="text-decoration-none fw-bold">Sign Up</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;
