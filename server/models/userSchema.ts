import mongoose, { model, Model, Schema } from "mongoose";
import bcrypt from "bcryptjs";
import { Document } from "mongoose";

export interface IUser extends Document {
      username: string,
      email:string,
      password:string,
      avatar?:string,
      preferredLanguage:string,
      status:"online"|"offline",
      matchPassword(password:string):Promise<boolean>
}

const userSchema:Schema<IUser> = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    avatar: {
      type: String,
      default: "",
    },
    preferredLanguage: {
      type:String,
      default:'en'
    },
    status: {
      type: String,
      enum: ["online", "offline"],
      default: "offline",
    },
  },
  { timestamps: true }
);



userSchema.pre<IUser>("save", async function () {
  if (!this.isModified("password")) return

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  
});


userSchema.methods.matchPassword = async function (enteredPassword:string) {
    return await bcrypt.compare(enteredPassword,this.password)
}

const User:Model<IUser> = model<IUser>("User",userSchema);

export default User
