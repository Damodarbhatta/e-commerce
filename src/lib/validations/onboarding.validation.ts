import { z } from "zod";

const usernameRegex = /^[a-z][a-zA-Z0-9.]*$/;

export const OnboardingValidationSchema = z.object({
  userId: z.string(),
  username: z.string()
    .min(4, {
      message: "Username must be at least 4 characters.",
    })
    .regex(usernameRegex, {
      message: "Username must start with a lowercase letter and can only contain lowercase and uppercase letters, numbers, and the '.' character.",
    }),
  fullName: z.string().min(5, {
    message: "Fullname must be at least 5 characters.",
  }),
  email: z
    .string()
    .email({
      message: "Invalid email address."
    }),
  profileImage: z.string(),

  role: z
    .enum(["visitor", "admin"], {
      required_error: "Please select a role."
    }),
})