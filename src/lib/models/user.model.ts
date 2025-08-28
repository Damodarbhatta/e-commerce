import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true
    },
    fullName: {
        type: String,
    },
    profileImage: {
        type: String,
    },
    role: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now()
    },
})

const UserModel = mongoose.models.UserModel || mongoose.model('UserModel', userSchema);

export default UserModel;