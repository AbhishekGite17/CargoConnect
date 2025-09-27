const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ✅ Middleware
app.use(cors());          // must call the function
app.use(express.json());  // must call the function

// ✅ Routes
const userRoutes = require('./routes/user'); // your router file
app.use('/users', userRoutes); // userRoutes must be a router

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
