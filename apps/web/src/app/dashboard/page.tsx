  'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Guild {
  id: string;
  name: string;
  icon: string | null;
  hasBot: boolean;
}

export default function DashboardPage() {
  const [guilds, setGuilds] = useState<Guild[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Mock data for demonstration
    setGuilds([
      { id: '1', name: 'My RP Server', icon: null, hasBot: true },
      { id: '2', name: 'Test Server', icon: null, hasBot: false },
    ]);
    setUser({ id: '123', username: 'User', avatar: null });
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#001F5C]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <nav className="bg-[#001F5C] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-xl font-bold text-white">
                CodePRO
              </Link>
              <div className="ml-10 flex items-baseline space-x-4">
                <Link href="/dashboard" className="bg-gray-900 text-white px-3 py-2 rounded-md text-sm font-medium">
                  Dashboard
                </Link>
                <Link href="/pricing" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                  Cenník
                </Link>
                <Link href="/faq" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                  FAQ
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {user && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-300">{user.username}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-3xl font-bold text-white mb-8">Dashboard</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guilds.map((guild) => (
              <div
                key={guild.id}
                className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:border-[#001F5C] transition-colors"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-[#001F5C] rounded-full flex items-center justify-center">
                      <span className="text-xl font-bold text-white">
                        {guild.name.charAt(0)}
                      </span>
                    </div>
                    {guild.hasBot && (
                      <span className="px-2 py-1 text-xs font-medium bg-green-900 text-green-300 rounded-full">
                        Online
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{guild.name}</h3>
                  <div className="flex gap-2">
                    <Link
                      href={`/dashboard/${guild.id}`}
                      className="flex-1 bg-[#001F5C] hover:bg-[#002a6e] text-white text-center py-2 px-4 rounded-md text-sm font-medium transition-colors"
                    >
                      Nastavenia
                    </Link>
                  </div>
                </div>
              </div>
            ))}
            {!guilds.length && (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-400 mb-4">Nemáš žiadne servery s botom</p>
                <a
                  href="https://discord.com/oauth2/authorize"
                  className="inline-block bg-[#001F5C] hover:bg-[#002a6e] text-white py-2 px-6 rounded-md font-medium transition-colors"
                >
                  Pozvať bota
                </a>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
