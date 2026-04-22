import mongoose from "mongoose";

const mongoURI = process.env.MONGODB_CONNECTION_STRING;

if (!mongoURI) throw new Error("No MongoDB URI found");

mongoose
  .connect(mongoURI)
  .then(() => console.log("database connected"))
  .catch(() => console.error);

export default mongoose;
