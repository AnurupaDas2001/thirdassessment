const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const { userModel } = require('../model/User');

class AuthController {

    // Register page (GET)
    registerPage(req, res) {
        res.render('auth/register', { message: req.flash("message") });
    }

    // Register logic (POST)
    async register(req, res) {
        try {
            const { name, email, password } = req.body;
            const existing = await userModel.findOne({ email });
            if (existing) {
                req.flash("message", "Email already exists!");
                return res.redirect('/register');
            }

            const hashed = await bcrypt.hash(password, 10);
            const user = new userModel({ name, email, password: hashed, role: "user" });
            await user.save();

            req.flash("message", "Registration successful. Please login.");
            res.redirect('/login');
        } catch (err) {
            console.error(err);
            req.flash("message", "Error during registration.");
            res.redirect('/register');
        }
    }

    // Login page (GET)
    loginPage(req, res) {
        res.render('auth/login', { message: req.flash("message") });
    }

    // Login logic (POST)
    async login(req, res) {
        try {
            const { email, password } = req.body;
            const user = await userModel.findOne({ email });
            if (!user) {
                req.flash("message", "Invalid credentials!");
                return res.redirect('/login');
            }

            const match = await bcrypt.compare(password, user.password);
            if (!match) {
                req.flash("message", "Invalid credentials!");
                return res.redirect('/login');
            }

            const token = jwt.sign(
                { id: user._id, role: user.role },
                process.env.JWT_SECRET_KEY,
                { expiresIn: "1d" }
            );

            if (user.role === "admin") {
                res.cookie("adminToken", token);
            } else {
                res.cookie("userToken", token);
            }

            req.flash("message", "Login successful!");
            res.redirect('/dashboard');
        } catch (err) {
            console.error(err);
            req.flash("message", "Error during login.");
            res.redirect('/login');
        }
    }

    // Logout
    logout(req, res) {
        res.clearCookie("userToken");
        res.clearCookie("adminToken");
        req.flash("message", "Logged out successfully.");
        res.redirect('/login');
    }

    // Dashboard
    dashboard(req, res) {
        res.render('/dashboard', { message: req.flash("message") });
    }
}

module.exports = new AuthController();


