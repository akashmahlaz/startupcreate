
import Link from 'next/link'
import Image from "next/image";
import {auth, signIn , signOut} from "@/auth";


export async function Navbar () {
    const session = await auth()
    return (
       <>
           <header className='px-2 py-2 bg-gradient-to-bl from-primary to-red-400 shadow-sm font-work-sans '>
               <nav className='flex justify-between items-center px-2 py-2'>
                   <Link href='/'   >
                       <Image src='/next.svg' alt='Logo' width={80} height={90} />
                   </Link>
                   <div className='flex items-center gap-5'>
                       {session && session?.user ? (
                           <>
                               <Link href='/startup/create'>
                                   <span>create</span>
                               </Link>

                               <form action={async () => {
                                   "use server"
                                   await signOut();
                               }
                               }>
                                   <button
                                       className="text-red-500 p-2  border border-amber-400  rounded-xl  shadow-amber-300">Sign out
                                   </ button>
                               </ form>
                               <Link href={`/user/${session?.user?.id}`}>
                                   <span>{session?.user?.name}</span>
                               </Link>
                           </>
                       ) : (
                           <form action={async () => {
                               "use server"
                               await signIn("github")
                           }
                           }>
                               <button className="text-green-600 text-xl font-extrabold font-work-sans bg-white p-2 rounded-xl border-2 border-white hover:text-white hover:bg-primary">Sign in</ button>
                           </ form>
                       )}

                   </div>
               </nav>
           </header>
       </>
    )
}

