# Backend Connection Setup Guide

## ✅ All Done! Backend Connected Successfully

Your Dentalist frontend is now connected to the live backend at **https://dentalist-backend.onrender.com**

### Changes Made:

#### 1. **Created `.env.local` File**
   - Location: Project root
   - Sets `REACT_APP_BACKEND_URL=https://dentalist-backend.onrender.com`
   - Contains Stripe publishable key

#### 2. **Created API Configuration Utility**
   - Location: `src/api/config.js`
   - Provides centralized API base URL management
   - Falls back to `localhost:5000` if environment variable not set

#### 3. **Updated Components to Use Dynamic API URL**
   - ✅ `src/pages/LoginSignup.js` - Authentication
   - ✅ `src/pages/CaseStudies/CaseStudy.js` - Career applications
   - ✅ `src/pages/Profile.js` - User profile & payments
   - ✅ `src/components/Navbar/Navbar.js` - Navigation career check

### Key Benefits:

- **Environment Specific**: Different URLs for development/production
- **Easy Maintenance**: Change API URL in `.env.local` only
- **Secure**: No hardcoded URLs in code
- **Fallback Support**: Works with `localhost:5000` for local development

### How to Use:

#### For Production (Already Set):
```env
REACT_APP_BACKEND_URL=https://dentalist-backend.onrender.com
```

#### For Local Development:
```env
REACT_APP_BACKEND_URL=http://localhost:5000
```

### API Endpoints Connected:

1. **Authentication**
   - `POST /api/auth/register`
   - `POST /api/auth/login`
   - `GET /api/auth/profile`
   - `PUT /api/auth/profile`

2. **Career Applications**
   - `POST /api/career/apply`
   - `GET /api/career/my-application`

3. **Payments**
   - `POST /api/create-payment-intent`

### Testing:

1. Start your frontend: `npm start`
2. Try logging in - should work with the live backend
3. Submit a career application - should upload files to backend
4. Make a payment - should create payment intent on live backend

All API calls are now routed through the live backend! 🚀
