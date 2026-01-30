import React, { useState, useEffect } from 'react';
import './Navbar.scss';
import logo from './../../assets/Logo PNG.png';
import {Link, useNavigate, useLocation} from 'react-router-dom';
import LoginSignup from '../../pages/LoginSignup';
import API_BASE_URL from '../../api/config';

const Navbar = () => {
    const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const currentUser = localStorage.getItem('currentUser');
        setIsLoggedIn(!!currentUser);
    }, []);

    const handleLoginSuccess = async () => {
        setShowModal(false);
        setIsLoggedIn(true);
        
        // Check if user has already submitted a career application
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_BASE_URL}/api/career/my-application`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            const data = await response.json();
            if (data.application) {
                // Store in localStorage for profile display
                localStorage.setItem('careerApplication', JSON.stringify(data.application));
                navigate('/profile');
            } else {
                navigate('/career');
            }
        } catch (error) {
            console.error('Error checking career application:', error);
            // If error, assume no application and go to career
            navigate('/career');
        }
    };

    const navbarItems = [
        {
            name: 'Home',
            path: '/',
        },
        {
            name: 'About Us',
            path: '/about',
        },
        {
            name: 'Work With Us',
            path: '/career',
            requiresLogin: true,
        },
        {
            name: 'Services',
            path: '/services',
         
        },
      
        {
            name: 'Contact Us',
            path: '/contact',
        }
    ];
    

    return (
        <div className='main-nav'>
            <div className="container">
                <nav className="navbar navbar-expand-lg">
                    <div className="container-fluid">
                        {/* Logo */}
                        <Link className="navbar-brand" to="/">
                            <img src={logo} alt="logo" />
                        </Link>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            {/* Navbar Link */}
                            <ul className="navbar-nav m-auto mb-2 mb-lg-0">
    {navbarItems.map((navItem, index) => (
        <li className={`nav-item ${navItem.submenu ? 'dropdown' : ''}`} key={index}>
            {navItem.submenu ? (
                <>
                    <Link
                        className="nav-link dropdown-toggle"
                        to="#"
                        role="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        {navItem.name}
                    </Link>
                    <ul className="dropdown-menu">
                        {navItem.submenu.map((subItem, subIndex) => (
                            <li key={subIndex}>
                                <Link className="dropdown-item" to={subItem.path}>
                                    {subItem.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </>
            ) : (
                <Link 
                    className="nav-link" 
                    to={navItem.path}
                    onClick={(e) => {
                        if (navItem.requiresLogin && !isLoggedIn) {
                            e.preventDefault();
                            setShowModal(true);
                        }
                    }}
                >
                    {navItem.name}
                </Link>
            )}
        </li>
    ))}
</ul>

                            
                            {/* Navbar Button */}
                            {location.pathname === '/' && (
                                <div className="theme-btn">
                                    {isLoggedIn ? (
                                        <Link to="/profile">Profile</Link>
                                    ) : (
                                        <button onClick={() => setShowModal(true)}>Login / Signup</button>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </nav>
            </div>
            {location.pathname === '/' && showModal && (
                <div className="modal show d-block">
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header">
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <LoginSignup isModal={true} onSuccess={handleLoginSuccess} />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Navbar;