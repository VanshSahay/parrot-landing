'use client';

import { usePrivy } from '@privy-io/react-auth';
import { useEffect, useState } from 'react';

export default function Home() {
  const { ready, authenticated, user, login, logout } = usePrivy();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (authenticated && user?.farcaster?.fid) {
      saveFidToDatabase(user.farcaster.fid.toString(), user.wallet?.address);
    }
  }, [authenticated, user]);

  const saveFidToDatabase = async (fid: string, walletAddress?: string) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fid,
          walletAddress,
        }),
      });

      if (response.ok) {
        setMessage('Your account has successfully been added to the waitlist!');
      } else {
        setMessage('Account setup failed. Please try again.');
      }
    } catch (error) {
      console.error('Error saving user:', error);
      setMessage('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center px-8">
        {/* Logo/Brand */}
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            🦜 Parrot
          </h1>
          <h2 className="text-2xl font-medium text-purple-600 mb-2">
            For Instagram
          </h2>
        </div>

        {/* Description */}
        <p className="text-xl text-gray-700 mb-12 max-w-lg mx-auto leading-relaxed">
          Cross-post your content from Instagram to Zora and start earning right now!
        </p>

        {/* Authentication Section */}
        <div className="space-y-6">
          {!authenticated ? (
            <button
              onClick={login}
              disabled={isLoading}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Connecting...
                </>
              ) : (
                <>
                  <svg className="w-6 h-6 mr-3" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  Login with Farcaster
                </>
              )}
            </button>
          ) : (
            <div className="space-y-4">
              <div className=" rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Welcome, {user?.farcaster?.displayName || 'Farcaster User'}!
                </h3>
                {message && (
                  <p className={`text-sm mb-4 ${message.includes('successfully') ? 'text-green-600' : 'text-red-600'}`}>
                    {message}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
