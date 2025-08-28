"use client";
import React from "react";
import { signOut } from "next-auth/react";

interface DashboardProps {
  user: {
    name: string;
    email: string;
    image: string;
  };
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        {/* Navigation */}
        <nav className="p-4 flex-1">
          <a
            href="#"
            className="block px-4 py-2 rounded hover:bg-gray-200 mb-2"
          >
            Dashboard
          </a>
          <a
            href="#"
            className="block px-4 py-2 rounded hover:bg-gray-200 mb-2"
          >
            Orders
          </a>
          <a
            href="#"
            className="block px-4 py-2 rounded hover:bg-gray-200 mb-2"
          >
            Products
          </a>
          <a
            href="#"
            className="block px-4 py-2 rounded hover:bg-gray-200 mb-2"
          >
            Customers
          </a>
          <a
            href="#"
            className="block px-4 py-2 rounded hover:bg-gray-200 mb-2"
          >
            Reports
          </a>
        </nav>

        {/* Profile Section */}
        <div className="p-6 border-b flex flex-col items-center">
          <img
            src={user.image || "https://via.placeholder.com/50"}
            alt="Profile"
            className="rounded-full w-16 h-16 mb-2"
          />
          <p className="font-bold">{user.name}</p>
          <p className="text-sm text-gray-500">{user.email}</p>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="mt-4 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        <h1 className="text-2xl font-bold mb-6">E-Commerce Dashboard</h1>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-white p-6 rounded shadow">Total Orders: 1,245</div>
          <div className="bg-white p-6 rounded shadow">Revenue: $52,340</div>
          <div className="bg-white p-6 rounded shadow">Products: 320</div>
          <div className="bg-white p-6 rounded shadow">Customers: 1,100</div>
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-4 py-2 text-left">Order ID</th>
                <th className="border px-4 py-2 text-left">Customer</th>
                <th className="border px-4 py-2 text-left">Amount</th>
                <th className="border px-4 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-4 py-2">#1021</td>
                <td className="border px-4 py-2">John Doe</td>
                <td className="border px-4 py-2">$120</td>
                <td className="border px-4 py-2">Delivered</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">#1022</td>
                <td className="border px-4 py-2">Jane Smith</td>
                <td className="border px-4 py-2">$80</td>
                <td className="border px-4 py-2">Processing</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
