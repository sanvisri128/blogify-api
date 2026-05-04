import express from "express";
import * as postController from "../controllers/posts.controller.js";

const router = express.Router();

router.post("/", postController.createPost);
router.get("/", postController.getAllPosts);
router.get("/:id", postController.getPostById);
router.patch("/:id", postController.updatePost);
router.delete("/:id", postController.deletePost);

export default router; // 🔥 MUST