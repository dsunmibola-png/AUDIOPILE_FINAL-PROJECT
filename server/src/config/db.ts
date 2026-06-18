import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI as string);

    console.log(`✅MongoDB Connected : ${conn.connection.host}`);
  } catch (error) {
    console.log(`💥MongoDB Connection Error: ${(error as Error).message}`);
    process.exit(1);
  }
};

export default connectDB;

// dsunmibola_db_user
// pjc5zfKZZywmgrFG
// mongodb+srv://dsunmibola_db_user:pjc5zfKZZywmgrFG@cluster0.ylhkeir.mongodb.net/?appName=Cluster0
