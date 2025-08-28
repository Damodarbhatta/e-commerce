"use server"

import UserModel from "@/lib/models/user.model";
import { connectToDb } from "@/lib/utils/connectDB";

export const getUser = async (userId: string) => {
    await connectToDb();
    const userData = await UserModel.findOne({ userId: userId });
    if(!userData) return {message: "404"}
    const formatedUserData: User = {
        userId: userData.userId,
        username: userData.username,
        email: userData.email,
        fullName: userData.fullName,
        role: userData.role,
        profileImage: userData.profileImage,
        createdAt: new Date(userData.createdAt).toISOString(),
    }
    console.log(formatedUserData)
    return formatedUserData;
}