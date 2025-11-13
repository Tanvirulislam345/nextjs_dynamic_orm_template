import { PrismaClient } from "./generated/client";

export class PrismaQueries {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  // User queries
  async createUser(data: { email: string; name?: string }) {
    return await this.prisma.user.create({
      data,
    });
  }

  async getUserById(id: number) {
    return await this.prisma.user.findUnique({
      where: { id },
      include: { posts: true },
    });
  }

  async getUserByEmail(email: string) {
    return await this.prisma.user.findUnique({
      where: { email },
      include: { posts: true },
    });
  }

  async getAllUsers() {
    return await this.prisma.user.findMany({
      include: { posts: true },
    });
  }

  async updateUser(id: number, data: { email?: string; name?: string }) {
    return await this.prisma.user.update({
      where: { id },
      data,
    });
  }

  async deleteUser(id: number) {
    return await this.prisma.user.delete({
      where: { id },
    });
  }

  // Post queries
  async createPost(data: { title: string; content?: string; authorId: number }) {
    return await this.prisma.post.create({
      data,
      include: { author: true },
    });
  }

  async getPostById(id: number) {
    return await this.prisma.post.findUnique({
      where: { id },
      include: { author: true },
    });
  }

  async getPostsByAuthor(authorId: number) {
    return await this.prisma.post.findMany({
      where: { authorId },
      include: { author: true },
    });
  }

  async getAllPosts() {
    return await this.prisma.post.findMany({
      include: { author: true },
    });
  }

  async updatePost(id: number, data: { title?: string; content?: string }) {
    return await this.prisma.post.update({
      where: { id },
      data,
      include: { author: true },
    });
  }

  async deletePost(id: number) {
    return await this.prisma.post.delete({
      where: { id },
    });
  }
}
