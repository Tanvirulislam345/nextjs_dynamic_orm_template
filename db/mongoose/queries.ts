import { User, Post, type IUser, type IPost } from "./schemas";
import type { Types } from "mongoose";

export class MongooseQueries {
  // User queries
  async createUser(data: { email: string; name?: string }) {
    const user = new User(data);
    return await user.save();
  }

  async getUserById(id: string | Types.ObjectId) {
    return await User.findById(id);
  }

  async getUserByEmail(email: string) {
    return await User.findOne({ email });
  }

  async getAllUsers() {
    return await User.find();
  }

  async updateUser(
    id: string | Types.ObjectId,
    data: { email?: string; name?: string }
  ) {
    return await User.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteUser(id: string | Types.ObjectId) {
    return await User.findByIdAndDelete(id);
  }

  // Post queries
  async createPost(data: {
    title: string;
    content?: string;
    authorId: string | Types.ObjectId;
  }) {
    const post = new Post(data);
    return await post.save();
  }

  async getPostById(id: string | Types.ObjectId) {
    return await Post.findById(id).populate("authorId");
  }

  async getPostsByAuthor(authorId: string | Types.ObjectId) {
    return await Post.find({ authorId }).populate("authorId");
  }

  async getAllPosts() {
    return await Post.find().populate("authorId");
  }

  async updatePost(
    id: string | Types.ObjectId,
    data: { title?: string; content?: string }
  ) {
    return await Post.findByIdAndUpdate(id, data, { new: true }).populate(
      "authorId"
    );
  }

  async deletePost(id: string | Types.ObjectId) {
    return await Post.findByIdAndDelete(id);
  }
}
