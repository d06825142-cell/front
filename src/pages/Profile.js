import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../sections/Footer/Footer';
import SectionTitle from '../components/SectionTitle/SectionTitle';
import { useStripe, useElements, CardNumberElement, CardExpiryElement, CardCvcElement } from '@stripe/react-stripe-js';
import { toast } from 'react-toastify';
import './Profile.scss';
import API_BASE_URL from '../api/config';

// Helper function to get current user
const getCurrentUser = () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    return currentUser;
};

const Profile = () => {
    const navigate = useNavigate();
    const stripe = useStripe();
    const elements = useElements();
    
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isWalletOpen, setIsWalletOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentError, setPaymentError] = useState(null);
    const [paymentCompleted, setPaymentCompleted] = useState(false);
    const [editData, setEditData] = useState({
        name: '',
        email: '',
        whatsapp: '',
        password: '',
        profileImage: null,
        balance: 0
    });
    const [careerApp, setCareerApp] = useState(null);

    // Check authentication and load user data
    React.useEffect(() => {
        const loadUserData = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/');
                return;
            }

            try {
                const response = await fetch(`${API_BASE_URL}/api/auth/profile`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error('Failed to fetch profile');
                }

                const data = await response.json();
                
                // Update localStorage with fresh data
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                
                setUser(data.user);
                setEditData({
                    name: data.user.name,
                    email: data.user.email,
                    whatsapp: data.user.phone || data.user.whatsapp,
                    password: '',
                    profileImage: data.user.profileImage,
                    balance: data.user.balance || 0
                });

                // Fetch career application
                try {
                    const careerResponse = await fetch(`${API_BASE_URL}/api/career/my-application`, {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    });

                    if (careerResponse.ok) {
                        const careerData = await careerResponse.json();
                        if (careerData.application) {
                            setCareerApp(careerData.application);
                            // Update localStorage with fresh data from database
                            localStorage.setItem('careerApplication', JSON.stringify(careerData.application));
                        } else {
                            setCareerApp(null);
                            localStorage.removeItem('careerApplication');
                        }
                    }
                } catch (careerError) {
                    console.error('Error loading career application:', careerError);
                    // Fallback to localStorage
                    const localCareerApp = JSON.parse(localStorage.getItem('careerApplication'));
                    setCareerApp(localCareerApp);
                }
            } catch (error) {
                console.error('Error loading user data:', error);
                // Fallback to localStorage if API fails
                const currentUser = getCurrentUser();
                if (!currentUser) {
                    navigate('/');
                    return;
                }
                
                setUser(currentUser);
                setEditData({
                    name: currentUser.name,
                    email: currentUser.email,
                    whatsapp: currentUser.whatsapp,
                    password: currentUser.password,
                    profileImage: currentUser.profileImage,
                    balance: currentUser.balance || 0
                });
            }
        };

        loadUserData();
    }, [navigate]);

    const handleEditChange = (e) => {
        const { name, value, files } = e.target;
        if (files) {
            setEditData({ ...editData, [name]: files[0] });
        } else {
            setEditData({ ...editData, [name]: value });
        }
    };

    const handleSave = async () => {
        // Basic validation
        if (!editData.name.trim()) {
            toast.error('Name is required!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
            return;
        }

        if (!editData.email.trim()) {
            toast.error('Email is required!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
            return;
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(editData.email)) {
            toast.error('Please enter a valid email address!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
            return;
        }

        if (!editData.whatsapp.trim()) {
            toast.error('WhatsApp number is required!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnHover: true,
                draggable: true,
            });
            return;
        }

        // Make API call to update profile in database
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_BASE_URL}/api/auth/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: editData.name,
                    whatsapp: editData.whatsapp,
                    password: editData.password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to update profile');
            }

            // Update localStorage with API response data
            const updatedUserData = {
                ...user,
                ...editData,
                wallet: data.user.wallet // Include wallet from API response
            };
            
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const updatedUsers = users.map(u => {
                if (u.email === user.email) {
                    return updatedUserData;
                }
                return u;
            });
            
            localStorage.setItem('users', JSON.stringify(updatedUsers));
            localStorage.setItem('currentUser', JSON.stringify(updatedUserData));
            setUser(updatedUserData);
            setIsEditing(false);
            toast.success('Profile updated successfully!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        } catch (error) {
            console.error('Profile update error:', error);
            toast.error(error.message || 'Failed to update profile. Please try again.', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('currentUser');
        window.location.href = '/';
    };

    const handlePaymentSubmit = async (event) => {
        event.preventDefault();

        if (!stripe || !elements) {
            toast.error('Payment system is not loaded. Please refresh the page and try again.', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
            return;
        }

        if (isProcessing || paymentCompleted) {
            return;
        }

        setIsProcessing(true);
        setPaymentError(null);

        // In a real application, you would create a payment intent on your server
        // For demo purposes, we'll simulate a successful payment
        try {
            // Step 1: Create payment intent on backend
            const response = await fetch(`${API_BASE_URL}/api/create-payment-intent`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    amount: 370, // $370 total (350 + 20 fee)
                    currency: 'usd',
                    metadata: {
                        user_email: user.email,
                        payment_type: 'wallet_topup',
                        amount_added: 350
                    }
                })
            });

            if (!response.ok) {
                throw new Error('Failed to create payment intent');
            }

            const { clientSecret, error } = await response.json();

            if (error) {
                throw new Error(error);
            }

            // Step 2: Confirm payment with Stripe
            const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: elements.getElement(CardNumberElement),
                    billing_details: {
                        name: user.name,
                        email: user.email,
                    },
                }
            });

            if (stripeError) {
                throw new Error(stripeError.message);
            }

            // Step 3: Payment successful - update balance
            if (paymentIntent.status === 'succeeded') {
                const newBalance = (user.balance || 0) + 350;
                const updatedUser = { ...user, balance: newBalance };

                // Update localStorage
                try {
                    const users = JSON.parse(localStorage.getItem('users')) || [];
                    const updatedUsers = users.map(u => u.email === user.email ? updatedUser : u);
                    localStorage.setItem('users', JSON.stringify(updatedUsers));
                    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

                    setUser(updatedUser);
                    setPaymentCompleted(true);
                    setIsProcessing(false);
                    toast.success('Payment successful! $350 has been added to your balance.', {
                        position: "top-right",
                        autoClose: 3000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                    });

                    // Close modal after a short delay
                    setTimeout(() => {
                        setIsWalletOpen(false);
                        setPaymentCompleted(false); // Reset for next time
                    }, 2000);
                } catch (storageError) {
                    setPaymentError('Payment completed but failed to update balance. Please contact support.');
                    setIsProcessing(false);
                    toast.error('Payment completed but failed to update balance. Please contact support.', {
                        position: "top-right",
                        autoClose: 10000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                    });
                }
            } else {
                throw new Error('Payment was not completed successfully');
            }

        } catch (error) {
            console.error('Payment error:', error);
            setPaymentError(error.message || 'Payment failed. Please try again.');
            setIsProcessing(false);
            toast.error(error.message || 'Payment failed. Please try again.', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        }
    };

    // Don't render if user data not loaded yet
    if (!user) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <div>Loading...</div>
            </div>
        );
    }

    return (
        <>
            <Navbar />
            <section className='profile-section pt-100 pb-70 section-bg'>
                <div className="container">
                    <SectionTitle
                        subTitle="PROFILE"
                        title="Your Account Details"
                        description="Manage your profile information and settings."
                    />

                    <div className="profile-card">
                        <div className="profile-header">
                         
                            <h3>{user.name}</h3>
                            <p>{user.email}</p>
                        </div>

                        <div className="profile-body">
                            {isEditing ? (
                                <div className="edit-form">
                                    <div className="form-group">
                                        <label>Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={editData.name}
                                            onChange={handleEditChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={editData.email}
                                            onChange={handleEditChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>WhatsApp</label>
                                        <input
                                            type="text"
                                            name="whatsapp"
                                            value={editData.whatsapp}
                                            onChange={handleEditChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Password</label>
                                        <input
                                            type="password"
                                            name="password"
                                            value={editData.password}
                                            onChange={handleEditChange}
                                        />
                                    </div>
                                    <div className="form-actions">
                                        <button onClick={handleSave} className="btn-save">Save</button>
                                        <button onClick={() => setIsEditing(false)} className="btn-cancel">Cancel</button>
                                    </div>
                                </div>
                            ) : (
                                <div className="info-display">
                                    <div className="info-row">
                                        <label>Name:</label>
                                        <span>{user.name}</span>
                                    </div>
                                    <div className="info-row">
                                        <label>Email:</label>
                                        <span>{user.email}</span>
                                    </div>
                                    <div className="info-row">
                                        <label>WhatsApp:</label>
                                        <span>{user.whatsapp}</span>
                                    </div>
                                    <div className="form-actions">
                                        <button onClick={() => setIsEditing(true)} className="btn-edit">Edit Profile</button>
                                        {user.wallet === 'yes' && (
                                            <button onClick={() => setIsWalletOpen(true)} className="btn-wallet">Open Wallet</button>
                                        )}
                                        <button onClick={handleLogout} className="btn-logout">Logout</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Career Application Data */}
                    {(() => {
                        const careerApp = JSON.parse(localStorage.getItem('careerApplication'));
                        return careerApp && (
                            <div className="profile-card career-application-card" style={{ marginTop: '30px' }}>
                                <div className="profile-header">
                                    <h3><i className="fas fa-briefcase"></i> Career Application</h3>
                                    <span className="application-status">Submitted</span>
                                </div>
                                <div className="profile-body">
                                    {/* Profile Image Display */}
                                    {careerApp.profileImage && (
                                        <div className="application-profile-image">
                                            <img
                                                src={`${API_BASE_URL}${careerApp.profileImage.url}`}
                                                alt="Profile"
                                                className="profile-image-display"
                                            />
                                        </div>
                                    )}

                                    {/* Application Details */}
                                    <div className="application-details">
                                        <div className="detail-section">
                                            <h4><i className="fas fa-user"></i> Personal Information</h4>
                                            <div className="info-grid">
                                                <div className="info-item">
                                                    <label>Full Name</label>
                                                    <span>{careerApp.fullName}</span>
                                                </div>
                                                <div className="info-item">
                                                    <label>Email Address</label>
                                                    <span>{careerApp.email}</span>
                                                </div>
                                                <div className="info-item">
                                                    <label>WhatsApp Number</label>
                                                    <span>{careerApp.whatsapp}</span>
                                                </div>
                                                <div className="info-item">
                                                    <label>Date of Birth</label>
                                                    <span>{new Date(careerApp.dateOfBirth).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="detail-section">
                                            <h4><i className="fas fa-building"></i> Application Details</h4>
                                            <div className="info-grid">
                                                <div className="info-item full-width">
                                                    <label>Position Applied For</label>
                                                    <span className="position-badge">{careerApp.position}</span>
                                                </div>
                                                <div className="info-item full-width">
                                                    <label>Qualifications</label>
                                                    <span>{careerApp.qualifications}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Documents Section */}
                                        <div className="detail-section">
                                            <h4><i className="fas fa-file-alt"></i> Submitted Documents</h4>
                                            <div className="documents-grid">
                                                {careerApp.cvFile && (
                                                    <div className="document-item">
                                                        <i className="fas fa-file-pdf"></i>
                                                        <div className="document-info">
                                                            <span className="document-name">CV/Resume</span>
                                                            <span className="document-size">
                                                                {(careerApp.cvFile.size / 1024 / 1024).toFixed(2)} MB
                                                            </span>
                                                        </div>
                                                        <a
                                                            href={`${API_BASE_URL}${careerApp.cvFile.url}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="document-link"
                                                        >
                                                            <i className="fas fa-eye"></i> View
                                                        </a>
                                                    </div>
                                                )}

                                                {careerApp.cnicFile && (
                                                    <div className="document-item">
                                                        <i className="fas fa-id-card"></i>
                                                        <div className="document-info">
                                                            <span className="document-name">Government ID Document</span>
                                                            <span className="document-size">
                                                                {(careerApp.cnicFile.size / 1024 / 1024).toFixed(2)} MB
                                                            </span>
                                                        </div>
                                                        <a
                                                            href={`${API_BASE_URL}${careerApp.cnicFile.url}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="document-link"
                                                        >
                                                            <i className="fas fa-eye"></i> View
                                                        </a>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Application Status */}
                                        <div className="application-status-section">
                                            <div className="status-info">
                                                <div className="status-item">
                                                    <label>Application Status</label>
                                                    {(() => {
                                                        // Use actual status from database instead of time-based calculation
                                                        const statusMap = {
                                                            'pending': { text: 'Pending Review', class: 'pending' },
                                                            'reviewed': { text: 'Under Review', class: 'pending' },
                                                            'interviewed': { text: 'Interview Scheduled', class: 'interviewed' },
                                                            'accepted': { text: 'Selected', class: 'accepted' },
                                                            'rejected': { text: 'Not Selected', class: 'rejected' }
                                                        };

                                                        const statusInfo = statusMap[careerApp.status] || statusMap['pending'];

                                                        return (
                                                            <span className={`status-badge ${statusInfo.class}`}>
                                                                {statusInfo.text}
                                                            </span>
                                                        );
                                                    })()}
                                                </div>
                                                <div className="status-item">
                                                    <label>Submitted Date</label>
                                                    <span>{new Date(careerApp.appliedDate).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })()}
                </div>
            </section>

            {/* Wallet Modal */}
            {isWalletOpen && (
                <div className="wallet-modal-overlay" onClick={() => setIsWalletOpen(false)}>
                    <div className="wallet-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="wallet-header">
                            <h3>Digital Wallet</h3>
                            <button className="close-btn" onClick={() => setIsWalletOpen(false)}>&times;</button>
                        </div>
                        <div className="wallet-body">
                            <div className="balance-section">
                                <div className="balance-card">
                                    <h4>Current Balance</h4>
                                    <div className="balance-amount">${(user?.balance || 0).toFixed(2)}</div>
                                </div>
                            </div>
                            <div className="add-funds-section">
                                <h4>Add Funds</h4>
                                <div className="payment-summary">
                                    <p>Amount: $350.00</p>
                                    <p>Processing Fee: $20.00</p>
                                    <p><strong>Total: $370.00</strong></p>
                                </div>
                                <form onSubmit={handlePaymentSubmit} className="payment-form">
                                    <div className="card-fields-grid">
                                        <div className="card-field-group">
                                            <label>Card Number</label>
                                            <div className="card-element-container">
                                                <CardNumberElement
                                                    options={{
                                                        style: {
                                                            base: {
                                                                fontSize: '16px',
                                                                color: '#424770',
                                                                '::placeholder': {
                                                                    color: '#aab7c4',
                                                                },
                                                            },
                                                            invalid: {
                                                                color: '#9e2146',
                                                            },
                                                        },
                                                        showIcon: true,
                                                        iconStyle: 'solid',
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="card-field-row">
                                            <div className="card-field-group">
                                                <label>Expiry Date</label>
                                                <div className="card-element-container">
                                                    <CardExpiryElement
                                                        options={{
                                                            style: {
                                                                base: {
                                                                    fontSize: '16px',
                                                                    color: '#424770',
                                                                    '::placeholder': {
                                                                        color: '#aab7c4',
                                                                    },
                                                                },
                                                                invalid: {
                                                                    color: '#9e2146',
                                                                },
                                                            },
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                            <div className="card-field-group">
                                                <label>CVV</label>
                                                <div className="card-element-container">
                                                    <CardCvcElement
                                                        options={{
                                                            style: {
                                                                base: {
                                                                    fontSize: '16px',
                                                                    color: '#424770',
                                                                    '::placeholder': {
                                                                        color: '#aab7c4',
                                                                    },
                                                                },
                                                                invalid: {
                                                                    color: '#9e2146',
                                                                },
                                                            },
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {paymentError && <div className="error-message">{paymentError}</div>}
                                    {paymentCompleted && <div className="success-message">✅ Payment successful! $350 has been added to your balance.</div>}
                                    <button 
                                        type="submit" 
                                        disabled={!stripe || isProcessing || paymentCompleted} 
                                        className="btn-add-funds"
                                    >
                                        {paymentCompleted ? 'Payment Completed!' : isProcessing ? 'Processing Payment...' : 'Pay $370.00'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </>
    );
};

export default Profile;
