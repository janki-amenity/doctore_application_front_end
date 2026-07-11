import { Bell, Search, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="h-20 bg-white border-b flex items-center justify-between px-8 shadow-sm">
      <div className="flex items-center gap-4 bg-gray-50 px-4 py-2 rounded-full w-96 border border-gray-100 focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
        <Search className="w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search patients, doctors, or records..."
          className="bg-transparent border-none outline-none w-full text-sm placeholder-gray-400"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-3 border-l pl-6">
          <div className="flex flex-col items-end">
            <span className="text-sm font-semibold text-gray-900">Current User</span>
            <span className="text-xs text-blue-600 font-medium">Active Session</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <UserCircle className="w-6 h-6" />
          </div>
        </div>
      </div>
    </header>
  );
}
