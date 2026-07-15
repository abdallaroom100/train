// import mongoose, { InferSchemaType } from "mongoose";

// const userSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//       min: [3, "name field must be atleast 3 chars"],
//     },
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//     },

//     gender: {
//       type: String,
//       required: true,
//       enum: ["male", "female"],
//     },
//     password: {
//       type: String,
//       required: true,
//       min: [6, "password field must be atleast 6 chars"],
//     },
//   },
//   {
//     timestamps: true,
//   },
// );

// export type UserType = InferSchemaType<typeof userSchema>

// const User = mongoose.model("trainuser",userSchema)
// userSchema.index({
//   email:"text",
//   name:"text"
// })
// export default User

import BaseModel, { CastModel, TypesMap } from "@/abstracts/model";

class UserModel extends BaseModel {
  protected timestamps: boolean = true;
  protected modelName = "User";
  cast: CastModel = {
    name: "string",
    email: "unique",
    password: "string",
    gender: "string",
  };
}

  const User = new UserModel().createSchema()
export default User