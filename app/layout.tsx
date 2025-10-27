import "./globals.css";
import Link from "next/link";
import Image from "next/image";
import { auth } from "@/auth";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata = {
  title: "Essex Haulage Tracker",
  description: "Official Essex Haulage VTC job tracker for ETS2/ATS with Discord login, leaderboards, convoys, and applications.",
  icons: { icon: "/favicon.ico", shortcut: "/favicon.ico", apple: "/icon.png" },
  openGraph: { title: "Essex Haulage Tracker", description: "Log jobs, compete on leaderboards, and sync with Discord.", images: ["/og.png"] },
  twitter: { card: "summary_large_image" }
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const user = session?.user as any;
  return (
    <html lang="en">
      <body>
        <header className="border-b border-gray-200 dark:border-gray-800">
          <div className="container py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-3">
                <Image src="/logo.png" alt="Essex Haulage VTC" width={44} height={44} />
                <span className="brand text-xl">Essex Haulage Tracker</span>
              </Link>
              <span className="hidden sm:block text-xs text-gray-500">Official VTC Job Tracker • ETS2 & ATS</span>
            </div>
            <nav className="flex items-center gap-3 text-sm">
              <Link className="btn" href="/">Home</Link>
              <Link className="btn" href="/jobs">Jobs</Link>
              <Link className="btn" href="/leaderboards">Leaderboards</Link>
              <Link className="btn" href="/convoys">Convoys</Link>
              <Link className="btn" href="/drivers">Drivers</Link>
              <Link className="btn" href="/brand">Brand</Link>
              <Link className="btn" href="/rules">Rules</Link>
              <Link className="btn btn-primary" href="/apply">Apply</Link>
              <ThemeToggle />
              {(user?.role === "ADMIN" || user?.role === "MODERATOR") && (
                <Link className="btn" href="/admin/applications">Admin</Link>
              )}
              {user ? (
                <>
                  <Link className="btn" href="/profile">Profile</Link>
                  <form action="/api/auth/signout" method="post"><button className="btn">Sign out</button></form>
                </>
              ) : (
                <a className="btn btn-primary" href="/api/auth/signin">Sign in with Discord</a>
              )}
            </nav>
          </div>
        </header>
        <main className="container py-6">{children}</main>
        <footer className="container py-10 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Essex Haulage VTC" width={20} height={20} />
            <span>Official Essex Haulage VTC Tracker • All trademarks belong to their owners.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
