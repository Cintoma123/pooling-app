import React from 'react';

export default function PollsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">Polling App</h1>
          <div className="flex items-center space-x-4">
            <a href="/polls/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</a>
            <a href="/auth/login" className="text-gray-700 hover:text-blue-600">Login</a>
          </div>
        </div>
      </nav>
      {children}
    </div>
  );
}