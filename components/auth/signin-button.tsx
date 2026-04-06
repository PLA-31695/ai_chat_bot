import { signIn } from "@/app/(auth)/auth"

export function SignIn() {
  return (
    <form
      action={async (formData) => {
        "use server"
        const result = await signIn("credentials", formData);
      }}
    >
      <label>
        Email
        <input name="email" type="email" />
      </label>
      <label>
        Password
        <input name="password" type="password" />
      </label>
      <button type="submit">Sign in</button>
    </form>
  )
}