'use client';

export default function PollsDashboard() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Polls Dashboard</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600 mb-4">Welcome to the Polling Application. Here you can view and create polls.</p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Placeholder for poll items */}
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-semibold mb-2">Sample Poll</h2>
            <p className="text-gray-600 mb-3">What is your favorite programming language?</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">10 votes</span>
              <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm">
                Vote Now
              </button>
            </div>
          </div>
          
          {/* Create new poll button */}
          <div className="border border-dashed border-gray-300 rounded-lg p-4 flex items-center justify-center hover:border-blue-500 transition-colors cursor-pointer">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-blue-500 text-2xl">+</span>
              </div>
              <p className="text-gray-700 font-medium">Create New Poll</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}