// Reference only: adapt names to your backend (model paths, field names, how your auth middleware sets req.user)
import bcrypt from "bcryptjs";
import User from "../models/AuthSchema.js";
import UrlSchema from "../models/UrlSchema.js";

const MIN_LENGTH = 8;

// PUT /api/auth/change-password   (protected)
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Both passwords are required." });
    }
    if (newPassword.length < MIN_LENGTH) {
      return res.status(400).json({ message: `New password must be at least ${MIN_LENGTH} characters.` });
    }

    // .select("+password") is only needed if your schema has `select: false` on password
    console.log(req.user);
    const user = await User.findById(req.user.id).select("+password");
    if (!user) return res.status(404).json({ message: "User not found." });

    const matches = await bcrypt.compare(currentPassword, user.password);
    if (!matches) {
      // 400, not 401, so the frontend does not treat it as an expired login
      return res.status(400).json({ message: "Current password is incorrect." });
    }

    // If your User model already hashes in a pre("save") hook, assign the plain password instead
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: "Password updated." });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Could not update the password." });
  }
};

// DELETE /api/auth/account   (protected)
export const deleteAccount = async (req, res) => {
  try {
    const { password } = req.body;
    if (!password) return res.status(400).json({ message: "Password is required." });

    const user = await User.findById(req.user.id).select("+password");
    if (!user) return res.status(404).json({ message: "User not found." });

    const matches = await bcrypt.compare(password, user.password);
    if (!matches) return res.status(400).json({ message: "Password is incorrect." });

    await UrlSchema.deleteMany({ user: user._id }); // use your Url model's owner field name
    // also delete this user's click/analytics documents here if you store them separately
    await user.deleteOne();

    res.json({ message: "Account deleted." });
  } catch (err) {
    res.status(500).json({ message: "Could not delete the account." });
  }
};

/* routes/authRoutes.js
const { protect } = require("../middleware/authMiddleware");
router.put("/change-password", protect, changePassword);
router.delete("/account", protect, deleteAccount);
*/