import mongoose from "mongoose";

const { Schema, model } = mongoose;
const ref = (name) => ({ type: Schema.Types.ObjectId, ref: name, required: true });

export const Notification = model(
  "Notification",
  new Schema(
    {
      recipient: ref("User"),
      actor: ref("User"),
      kind: String,
      read: { type: Boolean, default: false },
    },
    { timestamps: true },
  ),
);
