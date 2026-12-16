import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './Pages/Home';
import Signup from './Pages/Signup';
import Login from './Pages/Login';
import Search from './Pages/Search';
import Favorites from './Pages/Favorites';
import Logout from './Pages/Logout';
import Authorize from './components/Authorize';
import AuthProvider from './Pages/AuthContext';

const App = () => {
    return (
        <AuthProvider>
            <Layout>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/search' element={<Search />} />
                    <Route path='/signup' element={<Signup />} />
                    <Route path='/login' element={<Login />} />
                    <Route path='/favorites' element={<Authorize><Favorites /></Authorize>} />
                    <Route path='/logout' element={<Logout />} />
                </Routes>
            </Layout>
        </AuthProvider>
    );
}

export default App;