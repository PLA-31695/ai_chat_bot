'use client'
import { AuthForm } from "@/components/auth/auth-form"
import { RegisterActionStatus,Register } from "@/app/(auth)/register/action"
import { useActionState, useEffect } from "react"
export default  function register() {
    const [state, formAction] = useActionState<RegisterActionStatus,FormData>(
        Register,
        {
            status: "idle",
        }
    )
    useEffect(() => {
        if (state.status === "success") {
            alert("Registration successful!")
        } else if (state.status === "user_exists") {
            alert("User with this email already exists.")
        }
    }, [state.status])

    
    const handleSubmit = (formData: FormData) => {
        console.log(formData.get('email'))
        formAction(formData)  
    }
    return (
        <div className="flex h-dvh w-screen items-start justify-center pt-12 bg-white md:items-center md:p-0">
            <div className="flex w-full max-w-md flex-col gap-12 overflow-hidden rounded-2xl">
                <div className="flex flex-col items-center gap-2">
                    <h3 className="font-semibold text-xl">Sign up</h3>
                    <p className="text-gray-500 text-sm">Create your account with your email and password</p>
                </div>
                <AuthForm action={handleSubmit}>
                     <></>

                </AuthForm>
            </div>
        </div>

    )
}