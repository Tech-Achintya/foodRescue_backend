const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const foodRoutes = require('./routes/food');
const packageRoutes = require('./routes/packages');

const app = express();

// ✅ CORS Configuration
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'https://food-rescue-frontend-fdqq.vercel.app'
];

app.use(cors({
  origin: function (origin, callback) {
    // allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  }
}));

app.use(express.json());

// ✅ Test Endpoint (Unauthenticated)
app.get('/api/test', (req, res) => {
  res.json({ 
    message: '🚀 Backend is live and connected!',
    timestamp: new Date().toISOString(),
    status: 'healthy'
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/food', foodRoutes);
app.use('/api/packages', packageRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT,()=>console.log(`Server listening on ${PORT}`));

