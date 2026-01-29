
# Dentalist Dental Clinic Website

A modern, professional dental clinic website built with React and Node.js, featuring Stripe payment integration for wallet top-ups.

## 🚀 Features

### Frontend (React)
- ✅ **Modern UI**: Professional design with responsive layout
- ✅ **User Authentication**: Login/Signup system with localStorage
- ✅ **Profile Management**: Edit user details with validation
- ✅ **Stripe Payment Integration**: Secure card payments with Elements
- ✅ **Toast Notifications**: Beautiful success/error messages
- ✅ **Wallet System**: Balance management with payment history
- ✅ **Career Applications**: Job application form with file uploads

### Backend (Node.js + Express)
- ✅ **Stripe Payment Intents**: Secure payment processing
- ✅ **Webhook Support**: Real-time payment confirmations
- ✅ **CORS Enabled**: Frontend integration ready
- ✅ **Error Handling**: Comprehensive error management
- ✅ **Environment Config**: Secure key management

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Stripe account with live/test keys

### 1. Clone and Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
npm run install:backend
```

### 2. Environment Configuration

#### Frontend (.env)
```env
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_live_your_publishable_key_here
```

#### Backend (backend/.env)
```env
STRIPE_SECRET_KEY=sk_live_your_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
PORT=5000
NODE_ENV=development
```

### 3. Stripe Setup

1. **Create Stripe Account**: [stripe.com](https://stripe.com)
2. **Get API Keys**: Dashboard → Developers → API Keys
3. **Configure Webhooks** (for production):
   - URL: `https://yourdomain.com/api/webhook`
   - Events: `payment_intent.succeeded`, `payment_intent.payment_failed`

## 🏃‍♂️ Running the Application

### Development Mode (Both Frontend & Backend)
```bash
npm run dev
```

This will start:
- ✅ Frontend: http://localhost:3000
- ✅ Backend: http://localhost:5000

### Individual Services

```bash
# Frontend only
npm start

# Backend only
npm run dev:backend
```

## 💳 Payment Testing

### Test Cards
- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- **CVV Fail**: `4000 0025 0000 3155`

### Payment Flow
1. User logs in → Profile page
2. Click "Open Wallet" → Enter card details
3. Pay $370 ($350 + $20 fee)
4. Balance updated with $350
5. Success notification shown

## 📁 Project Structure

```
dentalist-clinic/
├── src/                    # React Frontend
│   ├── components/         # Reusable components
│   ├── pages/             # Page components
│   ├── sections/          # Section components
│   ├── sass/              # Stylesheets
│   └── App.js             # Main app component
├── backend/               # Node.js Backend
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── .env              # Backend environment
├── public/                # Static assets
└── package.json          # Frontend dependencies
```

## 🔧 API Endpoints

### Backend API (http://localhost:5000)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/create-payment-intent` | Create payment intent |
| POST | `/api/confirm-payment` | Confirm payment status |
| POST | `/api/webhook` | Stripe webhook handler |

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy build/ folder
```

### Backend (Heroku/Railway)
```bash
cd backend
npm start
# Configure environment variables
```

## 🧪 Testing

### Frontend Tests
```bash
npm test
```

### Manual Testing Checklist
- [ ] User registration/login
- [ ] Profile editing with validation
- [ ] Wallet balance display
- [ ] Payment form display
- [ ] Stripe Elements loading
- [ ] Payment processing
- [ ] Balance updates
- [ ] Error handling
- [ ] Toast notifications

## 🆘 Troubleshooting

### Common Issues

**Backend not starting:**
```bash
cd backend
npm install
npm run dev
```

**Stripe keys not working:**
- Check .env files are in correct locations
- Verify keys start with `pk_live_` and `sk_live_`
- Ensure no extra spaces in .env files

**CORS errors:**
- Backend runs on port 5000
- Frontend expects backend at localhost:5000
- Check CORS configuration in server.js

**Payment fails:**
- Check Stripe dashboard for payment attempts
- Verify webhook endpoint (if using webhooks)
- Check browser console for errors

## 📝 Notes

- All payments are processed in USD
- User data stored in localStorage (demo only)
- Production deployment requires proper database
- Webhook secret required for live payments
- Test payments don't require real cards

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support:
- Check Stripe documentation: [stripe.com/docs](https://stripe.com/docs)
- React documentation: [reactjs.org](https://reactjs.org)
- Express documentation: [expressjs.com](https://expressjs.com)

---

**Built with ❤️ by Next8Freights**
"# dentalist" 
"# dentalist-frontend" 
"# dentalist-frontend" 
"# front" 
