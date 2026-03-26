const posts = [
  { id: "1", title: "Post 1" },
  { id: "2", title: "Post 2" }
];

const getAllPosts = (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      posts: posts
    }
  });
};

const getPostById = (req, res) => {
  const { id } = req.params;

  const post = posts.find(p => p.id === id);

  res.status(200).json({
    success: true,
    data: {
      post: post || null
    }
  });
};

module.exports = {
  getAllPosts,
  getPostById
};