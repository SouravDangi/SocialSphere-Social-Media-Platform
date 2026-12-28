import { Message } from "../models/Message.js";

export async function getMessages(req, res) {
  const messages = await Message.find({
    $or: [
      { sender: req.uid, recipient: req.params.id },
      { sender: req.params.id, recipient: req.uid },
    ],
  })
    .sort({ createdAt: -1 })
    .limit(100);

  res.json(messages.reverse());
}
