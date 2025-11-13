import { eq } from "drizzle-orm";
import { getDrizzleClient } from "./client";
import { users, posts, type NewUser, type NewPost } from "./schema";

export class DrizzleQueries {
  private db: Awaited<ReturnType<typeof getDrizzleClient>>;

  constructor(db: Awaited<ReturnType<typeof getDrizzleClient>>) {
    this.db = db;
  }

  // User queries
  async createUser(data: NewUser) {
    const [user] = await this.db.insert(users).values(data).returning();
    return user;
  }

  async getUserById(id: number) {
    const [user] = await this.db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string) {
    const [user] = await this.db
      .select()
      .from(users)
      .where(eq(users.email, email));
    return user;
  }

  async getAllUsers() {
    return await this.db.select().from(users);
  }

  async updateUser(id: number, data: Partial<NewUser>) {
    const [user] = await this.db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async deleteUser(id: number) {
    await this.db.delete(users).where(eq(users.id, id));
    return true;
  }

  // Post queries
  async createPost(data: NewPost) {
    const [post] = await this.db.insert(posts).values(data).returning();
    return post;
  }

  async getPostById(id: number) {
    const [post] = await this.db.select().from(posts).where(eq(posts.id, id));
    return post;
  }

  async getPostsByAuthor(authorId: number) {
    return await this.db
      .select()
      .from(posts)
      .where(eq(posts.authorId, authorId));
  }

  async getAllPosts() {
    return await this.db.select().from(posts);
  }

  async updatePost(id: number, data: Partial<NewPost>) {
    const [post] = await this.db
      .update(posts)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(posts.id, id))
      .returning();
    return post;
  }

  async deletePost(id: number) {
    await this.db.delete(posts).where(eq(posts.id, id));
    return true;
  }
}
