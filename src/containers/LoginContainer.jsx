import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginSuccess } from '../slices/authSlice';
import { useLoginMutation } from '../slices/authApiSlice';
import LoginView from '../components/Login/LoginView';

const LoginContainer = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [username, setUsername] = useState('admin_user');
    const [role, setRole] = useState('admin');
    const [showPassword, setShowPassword] = useState(false);
    const [login, { isLoading }] = useLoginMutation();

    const handleRoleChange = (e) => {
        const selectedRole = e.target.value;
        setRole(selectedRole);
        if (selectedRole === 'admin') setUsername('admin_user');
        else if (selectedRole === 'manager') setUsername('manager_user');
        else if (selectedRole === 'staff') setUsername('staff_user');
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await login({ username, password: 'password123' }).unwrap();
            const { user, token } = response;
            dispatch(loginSuccess({ user, token }));
            navigate('/');
        } catch (error) {
            console.error('Login failed:', error);
        }
    };

    return (
        <LoginView
            username={username}
            role={role}
            showPassword={showPassword}
            isLoading={isLoading}
            onUsernameChange={(e) => setUsername(e.target.value)}
            onRoleChange={handleRoleChange}
            onTogglePassword={() => setShowPassword((prev) => !prev)}
            onSubmit={handleLogin}
        />
    );
};

export default LoginContainer;
