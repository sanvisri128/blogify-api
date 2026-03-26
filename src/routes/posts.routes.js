const express = require("express");
const router = express.Router();

// ✅ correct import
const postController = require("../controllers/posts.controller");

// ✅ route
router.get("/:postId", postController.getPostById);

module.exports = router;