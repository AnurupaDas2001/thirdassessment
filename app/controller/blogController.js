
const { unlinkFile } = require('../middlewares/uploadMiddleware');
const { BlogModel } = require('../model/Blog');


class BlogController {

    // List all blogs
    async listBlogs(req, res) {
        try {
            const blogs = await BlogModel.find({ isDeleted: false }).populate('author', 'name');
            res.render('blogs/list', { blogs, message: req.flash("message") });
        } catch (err) {
            console.error(err);
            req.flash("message", "Error loading blogs");
            res.redirect('/');
        }
    }

    // Show create blog form
    createPage(req, res) {
        res.render('blogs/create', { message: req.flash("message") });
    }

    // Create a new blog
    async createBlog(req, res) {
        try {
            const { title, content } = req.body;
            const blog = new BlogModel({
                title,
                content,
                author: req.user.id,
                image: req.file ? req.file.filename : ''
            });
            await blog.save();
            req.flash("message", "Blog created successfully");
            res.redirect('/blogs');
        } catch (err) {
            console.error(err);
            req.flash("message", "Error creating blog");
            res.redirect('/blogs/create');
        }
    }

    // View single blog
    async viewBlog(req, res) {
        try {
            const blog = await BlogModel.findById(req.params.id).populate('author', 'name');
            if (!blog || blog.isDeleted) {
                req.flash("message", "Blog not found");
                return res.redirect('/blogs');
            }
            res.render('blogs/view', { blog, message: req.flash("message") });
        } catch (err) {
            console.error(err);
            req.flash("message", "Error loading blog");
            res.redirect('/blogs');
        }
    }

    // Show edit page
    async editPage(req, res) {
        try {
            const blog = await BlogModel.findById(req.params.id);
            if (!blog) {
                req.flash("message", "Blog not found");
                return res.redirect('/blogs');
            }
            res.render('blogs/edit', { blog, message: req.flash("message") });
        } catch (err) {
            console.error(err);
            req.flash("message", "Error loading blog");
            res.redirect('/blogs');
        }
    }

    // Update blog
    async updateBlog(req, res) {
        try {
            const blog = await BlogModel.findById(req.params.id);
            if (!blog) {
                req.flash("message", "Blog not found");
                return res.redirect('/blogs');
            }

            if (req.file) {
                if (blog.image) unlinkFile(blog.image);
                blog.image = req.file.filename;
            }

            blog.title = req.body.title;
            blog.content = req.body.content;
            await blog.save();

            req.flash("message", "Blog updated successfully");
            res.redirect('/blogs');
        } catch (err) {
            console.error(err);
            req.flash("message", "Error updating blog");
            res.redirect('/blogs');
        }
    }

    // Delete blog (soft for user, hard for admin)
    async deleteBlog(req, res) {
        try {
            const blog = await BlogModel.findById(req.params.id);
            if (!blog) {
                req.flash("message", "Blog not found");
                return res.redirect('/blogs');
            }

            if (req.user.role === 'admin') {
                // Hard delete
                if (blog.image) unlinkFile(blog.image);
                await blog.remove();
                req.flash("message", "Blog permanently deleted");
            } else {
                // Soft delete
                blog.isDeleted = true;
                blog.deletedAt = Date.now();
                await blog.save();
                req.flash("message", "Blog moved to trash");
            }

            res.redirect('/blogs');
        } catch (err) {
            console.error(err);
            req.flash("message", "Error deleting blog");
            res.redirect('/blogs');
        }
    }

}

module.exports = new BlogController();
