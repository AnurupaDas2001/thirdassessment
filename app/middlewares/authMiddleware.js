const jwt = require('jsonwebtoken');

// Protect normal user routes
const userAuth = (req, res, next) => {
    if (req.cookies && req.cookies.userToken) {
        jwt.verify(req.cookies.userToken, process.env.JWT_SECRET_KEY, (err, data) => {
            if (!err) {
                req.user = data;
                return next();
            }
            req.flash("message", "You need to login first!!");
            return res.redirect("/login");
        });
    } else {
        req.flash("message", "You need to login first!!");
        return res.redirect("/login");
    }
};

// Protect admin-only routes
const adminAuth = (req, res, next) => {
    if (req.cookies && req.cookies.adminToken) {
        jwt.verify(req.cookies.adminToken, process.env.JWT_SECRET_KEY, (err, data) => {
            if (!err) {
                req.user = data;
                return next();
            }
            req.flash("message", "You need to login first!!");
            return res.redirect("/login");
        });
    } else {
        req.flash("message", "You need to login first!!");
        return res.redirect("/login");
    }
};

module.exports = { userAuth, adminAuth };

