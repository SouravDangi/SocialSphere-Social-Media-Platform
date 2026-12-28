import { Notification } from "../models/Notification.js";

export function createNotificationService(io) {
  return async function notify(recipient, actor, kind) {
    if (String(recipient) === String(actor)) return;
    const notification = await Notification.create({ recipient, actor, kind });
    io.to(String(recipient)).emit("notification", notification);
    return notification;
  };
}
