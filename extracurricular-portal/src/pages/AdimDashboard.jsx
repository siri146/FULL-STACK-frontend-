export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-red-600 text-white p-6 shadow-md">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-sm">Manage campus activities and users</p>
      </header>

      {/* Main Content */}
      <main className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Manage Sports */}
          <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
            <h2 className="text-xl font-semibold text-red-600 mb-4">Sports Management</h2>
            <p className="text-gray-600 mb-4">Add, edit, or remove sports activities.</p>
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
              Manage Sports
            </button>
          </div>

          {/* Manage Events */}
          <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
            <h2 className="text-xl font-semibold text-red-600 mb-4">Events Management</h2>
            <p className="text-gray-600 mb-4">Create and update upcoming events.</p>
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
              Manage Events
            </button>
          </div>

          {/* Manage Clubs */}
          <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
            <h2 className="text-xl font-semibold text-red-600 mb-4">Clubs Management</h2>
            <p className="text-gray-600 mb-4">Organize student clubs and memberships.</p>
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
              Manage Clubs
            </button>
          </div>
        </div>

        {/* User Management Section */}
        <div className="mt-10 bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold text-red-600 mb-4">User Management</h2>
          <p className="text-gray-600 mb-4">View and manage student/admin accounts.</p>
          <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
            Manage Users
          </button>
        </div>
      </main>
    </div>
  );
}
