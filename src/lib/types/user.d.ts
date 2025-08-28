interface SessionUser {
    id: string,
    name: string,
    image: string,
    email: string,
}

declare type Roles = "admin" | "visitor"

declare type User = {
    userId: string
    username: string
    email: string
    fullName: string
    profileImage: string
    role: Role
    createdAt: string
}

declare type UserForm = {
    userId: string;
    username: string;
    email: string;
    fullName: string;
    profileImage: string;
    role: Roles;
}

declare type SlugNames = {
    username: string;
}
