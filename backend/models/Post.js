import mongoose from "mongoose";

const { Schema, model } = mongoose;
const ref = (name) => ({ type: Schema.Types.ObjectId, ref: name, required: true });

const postSchema = new Schema(
  {
    author: ref("User"),
    caption: { type: String, maxlength: 2000, default: "" },
    media: { type: String, default: "" },
    mediaFileId: { type: String, default: "" },
    kind: { type: String, enum: ["post", "reel", "story"], default: "post" },
    likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
    expiresAt: Date,
  },
  { timestamps: true },
);

postSchema.index({ createdAt: -1, _id: -1 });
postSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const Post = model("Post", postSchema);
