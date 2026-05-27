const mongoose = require("mongoose");
const { EMAIL_REGEX } = require("./utils/regex");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email Id is required"],
      trim: true,
      lowercase: true,
      match: [EMAIL_REGEX, "Please fill a valid email address"],
      unique: [true, "Email Id is already registered"],
    },
    name: {
      type: String,
      required: [true, "Name is required for creating an account"],
    },
    password: {
      type: String,
      required: [true, "Password is required for creating an account"],
      minlength: [6, "Password must be at least 6 characters long"],
    },
  },
  {
    timestamps: true,
  },
);

userSchema.pre("save", async (next) => {
  if (!this.isModified("password")) {
    return next();
  }
  const hash = await bcrypt.hash(this.password, 10);
  this.password = hash;
  return next();
});

userSchema.method.comparePassword = async (password) => {
  return await bcrypt.compare(password, this.password);
};

const user = mongoose.model("user", userSchema);
module.exports = user;
