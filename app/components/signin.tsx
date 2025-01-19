import { signIn } from "@/auth"
export default function Sign_in() {
    return (
        <>
        <form action={async () => {
            "use server"
            await signIn("github")
        }}>
            <button>Sign in</ button>
        </ form>



        </>
    )
}
