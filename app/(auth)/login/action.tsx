'use server'

import { db } from "@/src/db";
import { user } from "@/src/lib/db/migrations/schema";
import { eq } from "drizzle-orm";
import { saltAndHashPassword } from "@/src/utils/password";
import { signIn } from "../auth";

export type LoginActionStatus = {
    status: "idle" | "success" | "failed" | "invalid_credentials" | "invalid_data";
    message?: string;
}

export async function Login(
    _: LoginActionStatus,
    data: FormData): Promise<LoginActionStatus> {
    try {
        const email = data.get("email") as string;
        const password = data.get("password") as string;

        await signIn("credentials",
            {
                email,
                password,
                redirect: false
            },

        );

        return { status: "success", message: "Login successful" };
    } catch (error) {
        console.error("Login failed:", error);
        return { status: "failed", message: "Login failed due to server error" };
    }




}