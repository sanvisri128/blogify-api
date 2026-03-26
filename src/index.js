const express = require("express");
const app = express();

const PORT = 3000;

// Import routes
const postsRoutes = require("./routes/posts.routes");

// Root route
app.get("/", (req, res) => {
  res.send("Blogify API is running!");
});

// Use routes
app.use("/api/v1/posts", postsRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});