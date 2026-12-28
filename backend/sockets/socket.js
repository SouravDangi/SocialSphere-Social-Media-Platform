import { User } from "../models/User.js";
import { Message } from "../models/Message.js";
import { verifyToken } from "../utils/jwt.js";

export function configureSocket(io, notify) {
  io.use((socket, next) => {
    try {
      socket.uid = verifyToken(socket.handshake.auth.token);
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    socket.join(socket.uid);

    socket.on("message", async (data, acknowledge) => {
      try {
        await User.findById(data.recipient).orFail();
        const message = await Message.create({
          sender: socket.uid,
          recipient: data.recipient,
          text: data.text,
        });
        io.to(socket.uid).to(String(data.recipient)).emit("message", message);
        await notify(data.recipient, socket.uid, "message");
        if (typeof acknowledge === "function") acknowledge({ ok: true });
      } catch {
        if (typeof acknowledge === "function") acknowledge({ error: "Message failed" });
      }
    });
  });
}
