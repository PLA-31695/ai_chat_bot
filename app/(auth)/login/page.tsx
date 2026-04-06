'use client'
import { AuthForm } from "@/components/auth/auth-form"

import { useActionState, useEffect } from "react"
import { Login, LoginActionStatus } from "@/app/(auth)/login/action"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { signIn } from "next-auth/react"
import Link from "next/link"
export default function login() {
    const router = useRouter()
    const { update: updateSession } = useSession()
    const [state, formAction] = useActionState<LoginActionStatus, FormData>(
        Login,
        {
            status: "idle",
        }
    )

    useEffect(() => {
        if (state.status === "success") {
            alert("Login successful!")
            updateSession()
            router.refresh()
        } else if (state.status === "invalid_credentials") {
            alert("Invalid email or password.")
        }
    }, [state.status])
    return (
        <div className="flex h-dvh w-screen items-start justify-center pt-12 bg-white md:items-center md:p-0">
            <div className="flex w-full max-w-md flex-col gap-12 overflow-hidden rounded-2xl">
                <div className="flex flex-col items-center gap-2">
                    <h3 className="font-semibold text-xl">Sign In</h3>
                    <p className="text-gray-500 text-sm">Use your email and password to sign in</p>
                </div>
                <AuthForm action={formAction}>
                    <p className="mt-4 text-center text-gray-600 text-sm dark:text-zinc-400">
                        {"Don't have an account? "}
                        <Link
                            className="font-semibold text-gray-800 hover:underline dark:text-zinc-200"
                            href="/register"
                        >
                            Sign up
                        </Link>
                        {" for free."}
                    </p>

                </AuthForm>
                    {/* <button
                    onClick={() => signIn("google")}
                    className="w-full py-2 border rounded-md hover:bg-gray-100"
                >
                    Continue with Google
                </button> */}
            </div>
        </div>

    )
}