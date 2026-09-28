import Note from "../models/note.model.js";
import User from "../models/user.model.js";
import AppError from "../utils/AppError.js";

class AdminService {
    async getAllUsers(page: number, limit: number) {
        const skip = (page - 1) * limit;
        const [users, totalUsers] = await Promise.all([
            User.find({ role: "USER" })
                .select("-password")
                .sort({ createdAt: -1 })
                .limit(limit)
                .skip(skip),

            User.countDocuments({ role: "USER" }),
        ]);

        return { users, totalUsers };
    }

    async getDashboardStats() {
        const [totalUsers, totalVerifiedUsers, totalNotes] = await Promise.all([
            User.countDocuments(),
            User.countDocuments({ emailVerified: true }),
            Note.countDocuments(),
        ]);

        return {
            totalUsers,
            totalVerifiedUsers,
            totalNotes,
        };
    }

    async getUserById(userId: string) {
        const user = await User.findById(userId);

        if (!user) {
            throw new AppError("User not found", 404);
        }

        return user;
    }
}

export default new AdminService();
