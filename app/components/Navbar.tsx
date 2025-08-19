import Link from 'next/link'
import Image from 'next/image'
import { auth, signIn, signOut } from '@/auth'

const Navbar = async () => {
  const session = await auth()

  return (
    <header className="px-5 py-3 bg-white shadow-sm font-work-sans">
      <nav className="flex justify-between items-center">
        <Link href="/">
          <Image src="/logo.png" alt="Logo" width={144} height={30} />
        </Link>
        <div className="flex items-center gap-4 text-black">
          {session && session.user ? (
            <>
              <Link href="/startup/create" className="text-black-700 hover:text-blue-500">
                Create
              </Link>
              <form action={async () => { "use server"; await signOut({ redirectTo: "/" }) }}>
                <button type="submit">Log out</button>
              </form>
              <Link href={`/user/${session?.id}`}>{session?.user?.name}</Link>
            </>
          ) : (
            <form action={async () => { "use server"; await signIn('google', { callbackUrl: '/' }) }}>
              <button type="submit" className="text-black-700 hover:text-blue-500">
                Sign in
              </button>
            </form>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
