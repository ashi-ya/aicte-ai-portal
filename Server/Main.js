
// require('dotenv').config();

// const express = require('express');
// const mongoose = require('mongoose');
// const authRoutes = require('./routes/auth'); // ✅ Make sure this path is valid
// const userRoutes = require('./routes/user');
// const uploadRoutes = require('./routes/upload');



// const app = express();

// const PORT = process.env.PORT || 5000;
// const MONGO_URI = process.env.MONGO_URI;

// app.use(express.json());
// app.use('/api/auth', authRoutes);
//  app.use('/api/user', userRoutes);
//  app.use('/api/upload', uploadRoutes);

// mongoose.connect(MONGO_URI)
//   .then(() => {
//     console.log('✅ Connected to MongoDB');

//     app.get('/', (req, res) => {
//       res.send('Hello from AICTE Portal backend!');
//     });

//     app.listen(PORT, () => {
//       console.log(`🚀 Server started at http://localhost:${PORT}`);
//     });
//   })
//   .catch((error) => {
//     console.error('❌ MongoDB connection error:', error);
//     process.exit(1);
//   });
//require export 
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const uploadRoutes = require('./routes/upload');
const userDocumentsRoute = require('./routes/userDocuments');
const InstitutionalDetail=require('./routes/institutionaldetail');
const institutionRoutes = require('./routes/institute');

const app = express();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Enable CORS for all origins (you can restrict to your frontend URL in production)
app.use(cors());

// Middleware to parse JSON bodies
app.use(express.json());

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/user', userDocumentsRoute);
app.use('/api/institute',InstitutionalDetail);
app.use('/api/institutee',institutionRoutes);
// Connect to MongoDB and start server
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');

    app.get('/', (req, res) => {
      res.send('Hello from AICTE Portal backend!');
    });

    app.listen(PORT, () => {
      console.log(`🚀 Server started at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  });
