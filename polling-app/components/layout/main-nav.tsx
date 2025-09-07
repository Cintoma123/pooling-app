'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth-context';

export function MainNav() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-4">
          <Link href="/polls" className="text-xl font-bold">
            Polling App
          </Link>
          {user && (
            <div className="hidden space-x-2 sm:flex">
              <Link href="/polls">
                <Button
                  variant={pathname === '/polls' ? 'default' : 'ghost'}
                >
                  My Polls
                </Button>
              </Link>
              <Link href="/polls/create">
                <Button
                  variant={pathname === '/polls/create' ? 'default' : 'ghost'}
                >
                  Create Poll
                </Button>
              </Link>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <span className="hidden text-sm text-muted-foreground sm:block">
                {user.email}
              </span>
              <Button
                variant="ghost"
                onClick={() => signOut()}
              >
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link href="/register">
                <Button>Sign Up</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
