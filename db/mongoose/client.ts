import mongoose from "mongoose";

let isConnected = false;

export async function getMongooseClient(databaseUrl: string) {
  if (isConnected && mongoose.connection.readyState === 1) {
    return mongoose;
  }

  try {
    await mongoose.connect(databaseUrl, {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    isConnected = true;
    console.log("MongoDB connected successfully");

    mongoose.connection.on("error", (err) => {
      console.error("MongoDB connection error:", err);
      isConnected = false;
    });

    mongoose.connection.on("disconnected", () => {
      console.log("MongoDB disconnected");
      isConnected = false;
    });

    return mongoose;
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
}

export async function closeMongooseConnection() {
  if (isConnected) {
    await mongoose.disconnect();
    isConnected = false;
  }
}

export { mongoose };
