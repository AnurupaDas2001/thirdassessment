const express = require('express');
const { upload } = require('../middlewares/uploadMiddleware');
const { userAuth } = require('../middlewares/authMiddleware');
const {
    listBlogs,
    createPage,
    createBlog,
    viewBlog,
    editPage,
    updateBlog,
    deleteBlog
} = require('../controller/blogController');

const router = express.Router();

// Show all blogs
router.get('/', listBlogs);

// Create blog
router.get('/create', userAuth, createPage);
router.post('/create', userAuth, upload.single('image'), createBlog);

// View single blog
router.get('/:id', viewBlog);

// Edit blog
router.get('/edit/:id', userAuth, editPage);
router.post('/edit/:id', userAuth, upload.single('image'), updateBlog);

// Delete blog
router.get('/delete/:id', userAuth, deleteBlog);

module.exports = router;
