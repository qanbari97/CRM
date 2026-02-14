import mongoose from "mongoose";

async function conectDB() {
  if (mongoose.connections[0].readyState) return;
  mongoose.set("strictQuery",false)
  await mongoose.connect(process.env.MONGO_URI);
  console.log("conect db");
}
export default conectDB;
