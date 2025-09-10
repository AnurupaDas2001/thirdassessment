const { userModel } = require('../model/User');


class UserController {

    // List all users (admin only)
    async listUsers(req, res) {
        try {
            const users = await userModel.find().sort({ createdAt: -1 });
            res.render('users/list', { users, message: req.flash("message") });
        } catch (err) {
            console.error(err);
            req.flash("message", "Error loading users");
            res.redirect('/dashboard');
        }
    }

    // Delete user (admin only)
    async deleteUser(req, res) {
        try {
            const user = await userModel.findById(req.params.id);
            if (!user) {
                req.flash("message", "User not found");
                return res.redirect('/users');
            }

            await user.remove();
            req.flash("message", "User deleted successfully");
            res.redirect('/users');
        } catch (err) {
            console.error(err);
            req.flash("message", "Error deleting user");
            res.redirect('/users');
        }
    }

}

module.exports = new UserController();
