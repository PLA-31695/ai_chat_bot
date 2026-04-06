'use server';

import { db } from "@/src/db";
import { user } from "@/src/lib/db/migrations/schema";
import { eq } from "drizzle-orm";
import { saltAndHashPassword } from "@/src/utils/password";

export type RegisterActionStatus = {
    status: "idle" | "success" | "failed" | "user_exists" | "invalid_data";
    message?: string;
}
export async function Register(
    _: RegisterActionStatus,
    data: FormData
): Promise<RegisterActionStatus> {
    const email = data.get("email") as string;
    const password = data.get("password") as string;
    try {
        const existingUser = await db
            .select()
            .from(user)
            .where(eq(user.email, email))
            .limit(1);
        if (existingUser.length > 0) {
            return { status: "user_exists", message: "User with this email already exists" };
        }
        const hashedPassword = await saltAndHashPassword(password);
        console.log("Hashed Password:", hashedPassword);
        await db.insert(user).values({
            email: email,
            password: hashedPassword,  
        });
        return { status: "success", message: "User registered successfully" };
    } catch (error) {
        
        return { status: "failed", message: "Registration failed due to server error" };
    }

}