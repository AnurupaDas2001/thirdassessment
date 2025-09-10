// app.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const flash = require('connect-flash');
const connectDB = require('./app/config/dbcon'); // your DB connection

// Routes
const authRoutes = require('./app/routes/authRouter');
const blogRoutes = require('./app/routes/blogRouter');
const userRoutes = require('./app/routes/userRouter');




const app = express();

// Connect to DB
connectDB();

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookie & session
app.use(cookieParser());
app.use(session({
    secret: process.env.SESSION_SECRET || "secret",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 60 * 60 * 1000 } // 1 hour
}));

// Flash messages
app.use(flash());


app.use(flash())
app.use(express.json());
app.use(express.urlencoded({extended:true}))
// Static files
app.use(express.static('public'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));



// Routes 
app.use('/', authRoutes);             // frontend auth routes

app.use('/blogs', blogRoutes);        // blog routes
app.use('/users', userRoutes);        // user management routes

// Default redirect
app.get('/', (req, res) => res.redirect('/blogs'));

// Start server
const PORT = process.env.PORT || 3004;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
