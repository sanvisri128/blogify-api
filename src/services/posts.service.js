import { Post } from "../models/post.model.js";

export const createPost = (data) => {
  return Post.create(data);
};

export const getAllPosts = () => {
  return Post.find().populate("author", "username");
};

export const getPostById = (id) => {
  return Post.findById(id).populate("author", "username");
};

export const updatePost = (id, data) => {
  return Post.findByIdAndUpdate(id, data, { new: true });
};

export const deletePost = (id) => {
  return Post.findByIdAndDelete(id);
};