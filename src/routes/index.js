import express from "express";
import postRoutes from "./posts.routes.js";

const router = express.Router();

router.use("/posts", postRoutes);

export default router;