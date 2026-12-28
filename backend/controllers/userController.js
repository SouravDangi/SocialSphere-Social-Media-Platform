import { User } from "../models/User.js";

export async function getMe(req, res) {
  res.json(await User.findById(req.uid).orFail());
}

export async function updateMe(req, res) {
  const user = await User.findByIdAndUpdate(
    req.uid,
    { $set: { bio: String(req.body.bio || "").slice(0, 300) } },
    { new: true },
  );
  res.json(user);
}

export async function listUsers(req, res) {
  const users = await User.find({ _id: { $ne: req.uid } })
    .select("username bio following")
    .limit(100);
  res.json(users);
}

export function createFollowUser(notify) {
  return async function followUser(req, res) {
    if (req.params.id === req.uid) return res.sendStatus(400);
    await User.findById(req.params.id).orFail();
    const user = await User.findById(req.uid);
    const exists = user.following.some((id) => String(id) === req.params.id);

    await User.updateOne(
      { _id: req.uid },
      exists
        ? { $pull: { following: req.params.id } }
        : { $addToSet: { following: req.params.id } },
    );

    if (!exists) await notify(req.params.id, req.uid, "follow");
    res.json({ following: !exists });
  };
}
