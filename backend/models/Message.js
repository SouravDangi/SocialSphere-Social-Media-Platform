import mongoose from "mongoose";

const { Schema, model } = mongoose;
const ref = (name) => ({ type: Schema.Types.ObjectId, ref: name, required: true });

export const Message = model(
  "Message",
  new Schema(
    {
      sender: ref("User"),
      recipient: ref("User"),
      text: { type: String, required: true, maxlength: 4000 },
      readAt: Date,
    },
    { timestamps: true },
  ),
);
