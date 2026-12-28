import { Notification } from "../models/Notification.js";

export async function listNotifications(req, res) {
  const notifications = await Notification.find({ recipient: req.uid })
    .populate("actor", "username")
    .sort({ createdAt: -1 })
    .limit(100);
  res.json(notifications);
}

export async function markNotificationsRead(req, res) {
  await Notification.updateMany(
    { recipient: req.uid },
    { $set: { read: true } },
  );
  res.json({ ok: true });
}
