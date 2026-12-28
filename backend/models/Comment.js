import mongoose from "mongoose";

const { Schema, model } = mongoose;
const ref = (name) => ({ type: Schema.Types.ObjectId, ref: name, required: true });

export const Comment = model(
  "Comment",
  new Schema(
    {
      post: ref("Post"),
      author: ref("User"),
      text: { type: String, required: true, maxlength: 1000 },
    },
    { timestamps: true },
  ),
);
