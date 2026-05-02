import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  pass: {
    type: String,
    required: true,
  },
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('pass')) {
    return next();
  }
  this.pass = await bcrypt.hash(this.pass, 10);
  next();
});

const Student = mongoose.model("Student", userSchema);

export default Student;