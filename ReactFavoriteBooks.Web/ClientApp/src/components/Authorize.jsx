import { Navigate } from "react-router-dom";
import { useAuth } from "../Pages/AuthContext";

const Authorize = ({ children }) => {
    const { user } = useAuth();

    return user ? children : <Navigate to='/login' replace />;
}

export default Authorize;