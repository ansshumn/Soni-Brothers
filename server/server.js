const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB().catch(err => console.error('Database connection failed, running in limited mode:', err.message));

const app = express();

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(helmet({
    crossOriginResourcePolicy: false,
}));

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api', limiter);

// Placeholder Routes
app.get('/', (req, res) => {
    res.send('Soni Brothers API is running...');
});

// Import and use routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/rates', require('./routes/rateRoutes'));
app.use('/api/gift-cards', require('./routes/giftCardRoutes'));
app.use('/api/bespoke', require('./routes/bespokeRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/coupon', require('./routes/couponRoutes'));
app.use('/api/settings', require('./routes/settingRoutes'));
app.use('/api/upload-image', require('./routes/uploadRoutes'));

const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));
app.use('/images', express.static(path.join(__dirname, '..', 'app', 'public', 'images')));

const { getNewArrivals } = require('./controllers/productController');
app.get('/api/new-arrivals', getNewArrivals);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
