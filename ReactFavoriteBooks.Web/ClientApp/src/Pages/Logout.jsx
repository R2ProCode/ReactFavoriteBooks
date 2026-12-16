import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const Logout = () => {
    const navigate = useNavigate();
    const { setUser } = useAuth();

    useEffect(() => {
        const doLogout = async () => {
            localStorage.removeItem('auth-token');
            setUser(null);
            navigate('/');
        }
        doLogout();
    })

    return (<></>);
}

export default Logout;