# Dynamic ORM Setup Guide

This Next.js template supports **three different ORMs** that you can switch between dynamically using environment variables:

- **Drizzle ORM** (PostgreSQL/MySQL)
- **Prisma ORM** (PostgreSQL/MySQL/SQLite)
- **Mongoose** (MongoDB)

## Quick Start

### 1. Configure Your ORM

Copy the `.env.example` file to `.env`:

```bash
cp .env.example .env
```

Edit the `.env` file and set your preferred ORM:

```env
DB_ORM_TYPE=drizzle  # or prisma or mongoose
DATABASE_URL=your_connection_string_here
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 3. Setup Your Database

Choose the setup instructions based on your selected ORM:

## Drizzle ORM Setup

### Configuration

Set in `.env`:
```env
DB_ORM_TYPE=drizzle
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
```

### Commands

```bash
# Generate migrations from schema
npm run drizzle:generate

# Run migrations
npm run drizzle:migrate

# Push schema directly to database (development)
npm run drizzle:push

# Open Drizzle Studio (database GUI)
npm run drizzle:studio
```

### Schema Location
- Schema: `db/drizzle/schema.ts`
- Migrations: `db/drizzle/migrations/`
- Config: `drizzle.config.ts`

### Example Usage

```typescript
import { getDb, getDbQueries } from "@/lib";

// Get database client and queries
const { client, queries } = await getDb();

// Create a user
const user = await queries.createUser({
  email: "user@example.com",
  name: "John Doe",
});

// Get user by email
const foundUser = await queries.getUserByEmail("user@example.com");

// Use raw client for custom queries
const customResult = await client.select().from(users).where(eq(users.id, 1));
```

---

## Prisma ORM Setup

### Configuration

Set in `.env`:
```env
DB_ORM_TYPE=prisma
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
```

### Commands

```bash
# Generate Prisma Client
npm run prisma:generate

# Create and run migrations
npm run prisma:migrate

# Push schema directly to database (development)
npm run prisma:push

# Open Prisma Studio (database GUI)
npm run prisma:studio
```

### Schema Location
- Schema: `db/prisma/schema.prisma`
- Migrations: `db/prisma/migrations/`
- Generated Client: `db/prisma/generated/client/`

### Example Usage

```typescript
import { getDb, getDbQueries } from "@/lib";

// Get database client and queries
const { client, queries } = await getDb();

// Create a user
const user = await queries.createUser({
  email: "user@example.com",
  name: "John Doe",
});

// Get user with posts
const userWithPosts = await queries.getUserById(1);

// Use raw Prisma client for custom queries
const customResult = await client.user.findMany({
  where: { email: { contains: "@example.com" } },
  include: { posts: true },
});
```

---

## Mongoose Setup

### Configuration

Set in `.env`:
```env
DB_ORM_TYPE=mongoose
DATABASE_URL=mongodb://localhost:27017/mydb
# Or for MongoDB Atlas:
# DATABASE_URL=mongodb+srv://user:password@cluster0.mongodb.net/mydb
```

### Setup

No migration commands needed - Mongoose creates collections automatically.

### Schema Location
- Schemas: `db/mongoose/schemas.ts`
- Models: User, Post

### Example Usage

```typescript
import { getDb, getDbQueries } from "@/lib";

// Get database client and queries
const { client, queries } = await getDb();

// Create a user
const user = await queries.createUser({
  email: "user@example.com",
  name: "John Doe",
});

// Get user by email
const foundUser = await queries.getUserByEmail("user@example.com");

// Use Mongoose models directly for custom queries
import { User } from "@/db/mongoose/schemas";
const customResult = await User.find({ email: /example.com$/ });
```

---

## Using the Dynamic Database API

The template provides a unified API that works across all three ORMs:

### Basic Usage

```typescript
import { getDb, getDbClient, getDbQueries, getOrmType } from "@/lib";

// Get everything (client + queries + type)
const db = await getDb();
console.log(`Using ${db.type} ORM`);

// Just get the client
const client = await getDbClient();

// Just get the query interface
const queries = await getDbQueries();

// Check which ORM is active
const ormType = getOrmType(); // 'drizzle' | 'prisma' | 'mongoose'
```

### Common Query Methods

All ORMs support these methods through the unified queries interface:

```typescript
const queries = await getDbQueries();

// User operations
await queries.createUser({ email, name });
await queries.getUserById(id);
await queries.getUserByEmail(email);
await queries.getAllUsers();
await queries.updateUser(id, { name: "New Name" });
await queries.deleteUser(id);

// Post operations
await queries.createPost({ title, content, authorId });
await queries.getPostById(id);
await queries.getPostsByAuthor(authorId);
await queries.getAllPosts();
await queries.updatePost(id, { title: "New Title" });
await queries.deletePost(id);
```

### Cleanup (Optional)

For serverless environments or when you need to explicitly close connections:

```typescript
import { closeDbConnection } from "@/lib";

await closeDbConnection();
```

---

## Example: Next.js API Route

```typescript
// app/api/users/route.ts
import { getDbQueries } from "@/lib";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const queries = await getDbQueries();
    const users = await queries.getAllUsers();
    return NextResponse.json(users);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const queries = await getDbQueries();
    const user = await queries.createUser(body);
    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}
```

---

## Database Schema

All three ORMs include example schemas with the same structure:

### User Model
- `id`: Primary key (auto-increment for SQL, ObjectId for MongoDB)
- `email`: Unique string, required
- `name`: Optional string
- `createdAt`: Timestamp (auto)
- `updatedAt`: Timestamp (auto)

### Post Model
- `id`: Primary key
- `title`: Required string
- `content`: Optional text
- `authorId`: Foreign key to User
- `createdAt`: Timestamp (auto)
- `updatedAt`: Timestamp (auto)

---

## Switching Between ORMs

To switch between ORMs:

1. Update `DB_ORM_TYPE` in your `.env` file
2. Update `DATABASE_URL` to match your new database
3. Run the appropriate setup commands for your new ORM
4. Restart your dev server

Example:
```bash
# Switch from Drizzle to Prisma
# 1. Edit .env
DB_ORM_TYPE=prisma

# 2. Generate Prisma client
npm run prisma:generate

# 3. Run migrations or push schema
npm run prisma:migrate

# 4. Restart dev server
npm run dev
```

---

## Directory Structure

```
.
├── db/
│   ├── drizzle/
│   │   ├── schema.ts       # Drizzle schema definition
│   │   ├── client.ts       # Drizzle client setup
│   │   ├── queries.ts      # Drizzle query methods
│   │   └── index.ts        # Exports
│   ├── prisma/
│   │   ├── schema.prisma   # Prisma schema
│   │   ├── client.ts       # Prisma client setup
│   │   ├── queries.ts      # Prisma query methods
│   │   └── index.ts        # Exports
│   └── mongoose/
│       ├── schemas.ts      # Mongoose models & schemas
│       ├── client.ts       # Mongoose connection
│       ├── queries.ts      # Mongoose query methods
│       └── index.ts        # Exports
├── lib/
│   ├── config.ts          # Environment configuration
│   └── index.ts           # Dynamic ORM switcher
├── drizzle.config.ts      # Drizzle configuration
└── .env                   # Your configuration (not in git)
```

---

## Tips

1. **Development**: Use `push` commands for quick schema updates during development
2. **Production**: Always use migrations (`migrate` commands) for production databases
3. **Type Safety**: All ORMs provide TypeScript types automatically
4. **Performance**: Each ORM has its own strengths - choose based on your needs:
   - **Drizzle**: Lightweight, type-safe, great for complex queries
   - **Prisma**: Developer-friendly, great migration tools, auto-generated types
   - **Mongoose**: Flexible schemas, great for MongoDB, rich plugin ecosystem

---

## Need Help?

- [Drizzle Documentation](https://orm.drizzle.team/docs/overview)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Mongoose Documentation](https://mongoosejs.com/docs)
