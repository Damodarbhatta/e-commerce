"use server"

import UserModel from "@/lib/models/user.model";
import { connectToDb } from "@/lib/utils/connectDB";
import { revalidatePath } from "next/cache";

interface CreateUserProps {
    userData: UserForm;
}
export const createUser = async ({
    userData,
}: CreateUserProps) => {
    await connectToDb()
    try {
        const createdUser = await UserModel.create({
            userId: userData.userId,
            username: userData.username,
            email: userData.email,
            fullName: userData.fullName,
            role: userData.role,
            profileImage: userData.profileImage,
        })
        if (!createdUser) return { status: "something went wrong" }
        revalidatePath("/onboarding")
    } catch (error) {
        console.log("User creation error:\n")
        console.log("Error: ", error)
        return { status: "something went wrong" }
    }
}