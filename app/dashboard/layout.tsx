'use client';

import Link from "next/link";
import { useState } from "react";
import { 
  LayoutDashboard, 
  BookOpen, 
  PlusSquare, 
  FileVideoCamera,
  Menu, 
  X,
  Bot, // A sample logo icon
  ListTree,
  ListChecks
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // State to manage the sidebar's visibility on mobile
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar
        - `fixed` makes it stay in place.
        - `inset-y-0 left-0` pins it to the left edge.
        - `z-50` ensures it's on top of other content.
        - `transform` with `translate-x` creates the slide-in/out effect.
        - On medium screens (`md:`), it's always visible (`md:translate-x-0`).
      */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 ease-in-out`}
      >
        <div className="flex flex-col p-5 space-y-6">
          {/* Logo and Close Button for Mobile */}
          <div className="flex items-center justify-between">
             <Link href="/dashboard" className="flex items-center gap-2 text-xl font-bold text-gray-800">
                <Bot size={28} className="text-indigo-600" />
                <span>Admin Panel</span>
             </Link>
             <button
                onClick={() => setIsSidebarOpen(false)}
                className="md:hidden p-1 rounded-full hover:bg-gray-100"
                aria-label="Close sidebar"
              >
                <X size={20} />
              </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-1">
            <Link href="/dashboard" className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <LayoutDashboard size={20} />
              <span className="ml-3">Overview</span>
            </Link>
            <Link href="/dashboard/documents" className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <BookOpen size={20} />
              <span className="ml-3">Courses</span>
            </Link>
            <Link href="/dashboard/create" className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <PlusSquare size={20} />
              <span className="ml-3">Create</span>
            </Link>
            <Link href="/dashboard/categories" className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <ListTree size={20} />
              <span className="ml-3">Categories</span>
            </Link>
            <Link href="/dashboard/quiz" className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <ListChecks size={20} />
              <span className="ml-3">Quiz</span>
            </Link>
            <Link href="/dashboard/video" className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <FileVideoCamera size={20} />
              <span className="ml-3">Video</span>
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col md:ml-64">
        {/* Top bar with hamburger menu for mobile */}
        <header className="sticky top-0 z-40 md:hidden flex items-center p-4 bg-white border-b border-gray-200">
          <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 rounded-md hover:bg-gray-100"
              aria-label="Open sidebar"
          >
              <Menu size={24} />
          </button>
          <div className="flex-1 text-center text-lg font-semibold">
            Dashboard
          </div>
        </header>
        
        {/* The actual page content is rendered here */}
        <main className="flex-1 p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}