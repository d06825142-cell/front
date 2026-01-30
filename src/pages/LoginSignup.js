import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../sections/Footer/Footer';
import './LoginSignup.scss';
import API_BASE_URL from '../api/config';

const LoginSignup = ({ isModal = false, onSuccess }) => {
    const [isSignup, setIsSignup] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
    });

    const handleToggle = () => {
        setIsSignup(!isSignup);
        setFormData({ name: '', email: '', phone: '', password: '' });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const endpoint = isSignup ? '/api/auth/register' : '/api/auth/login';
            const payload = isSignup
                ? {
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    password: formData.password
                }
                : {
                    email: formData.email,
                    password: formData.password
                };

            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (response.ok) {
                // Store token in localStorage
                localStorage.setItem('token', data.token);
                localStorage.setItem('currentUser', JSON.stringify(data.user));

                toast.success(isSignup ? 'Account created successfully! Welcome!' : 'Login successful! Welcome back.', {
                    position: 'top-right',
                    autoClose: 3000,
                });

                if (onSuccess) onSuccess();
            } else {
                toast.error(data.error || 'An error occurred. Please try again.', {
                    position: 'top-right',
                    autoClose: 5000,
                });
            }
        } catch (error) {
            console.error('Auth error:', error);
            toast.error('Network error. Please check your connection and try again.', {
                position: 'top-right',
                autoClose: 5000,
            });
        } finally {
            setIsLoading(false);
        }

        setFormData({ name: '', email: '', phone: '', password: '' });
    };

    return (
        <>
            <ToastContainer />
            {/* <Navbar /> */}
            <section className="login-signup-section pt-100 pb-70 section-bg">
                <div className="container">
                    <div className="login-signup-form">
                        <h2 className="text-center mb-4">
                            {isSignup ? 'Create an Account' : 'Login to Your Account'}
                        </h2>

                        <form onSubmit={handleSubmit}>
                            {/* Name (Signup) */}
                            {isSignup && (
                                <div className="form-group">
                                    <label>Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>
                            )}

                            {/* Email */}
                            <div className="form-group">
                                <label>Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            {/* WhatsApp Number (Signup) */}
                            {isSignup && (
                                <div className="form-group">
                                    <label>WhatsApp Number *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your WhatsApp number"
                                        required
                                    />
                                </div>
                            )}

                            {/* Password */}
                            <div className="form-group">
                                <label>Password *</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter password"
                                    required
                                    minLength="6"
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100 mt-3"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Please wait...' : (isSignup ? 'Sign Up' : 'Login')}
                            </button>
                        </form>

                        <p className="text-center mt-3">
                            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
                            <span className="toggle-link" onClick={handleToggle}>
                                {isSignup ? 'Login here' : 'Sign up here'}
                            </span>
                        </p>
                    </div>
                </div>
            </section>
            {/* <Footer /> */}
        </>
    );
};

export default LoginSignup;
