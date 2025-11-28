"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Zap,
  Home,
  Users,
  CheckSquare,
  LogOut,
  Briefcase,
  TrendingUp,
  Clock,
  AlertCircle,
  Menu,
  X,
  ChevronRight
} from "lucide-react";

function NavItem({ children, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 text-left group ${
        isActive 
          ? "text-emerald-600 bg-emerald-50 font-semibold shadow-sm" 
          : "text-gray-600 font-medium hover:bg-gray-50 hover:text-gray-900"
      }`}
    >
      <div className="flex items-center space-x-3">
        {children}
      </div>
      <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`} />
    </button>
  );
}

export default function Dashboard() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const email = localStorage.getItem('userEmail') || "";
      const isLoggedIn = localStorage.getItem('isLoggedIn');
      
      setUserEmail(email);
      setIsLoading(false);
      
      if (!isLoggedIn) {
        router.push('/');
      }
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    router.push('/');
  };

  const handleNavigation = (path) => {
    router.push(path);
    setIsSidebarOpen(false);
  };

  const stats = [
    { label: "Active Projects", value: "12", icon: Briefcase, color: "text-blue-600", gradient: "from-blue-500 to-blue-600", lightBg: "bg-blue-50" },
    { label: "Pending Tasks", value: "8", icon: Clock, color: "text-orange-600", gradient: "from-orange-500 to-orange-600", lightBg: "bg-orange-50" },
    { label: "Team Members", value: "24", icon: Users, color: "text-purple-600", gradient: "from-purple-500 to-purple-600", lightBg: "bg-purple-50" },
    { label: "Completion Rate", value: "87%", icon: TrendingUp, color: "text-green-600", gradient: "from-green-500 to-green-600", lightBg: "bg-green-50" }
  ];

  const activities = [
    {
      icon: AlertCircle,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      title: "New task assigned",
      description: "Complete Q4 Performance Review - Due Dec 15"
    },
    {
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      title: "New employee added",
      description: "Sneha Reddy joined as UX Designer"
    },
    {
      icon: CheckSquare,
      color: "text-green-600",
      bgColor: "bg-green-50",
      title: "Task completed",
      description: "Onboard New Hires successfully completed"
    }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-emerald-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 font-sans">

      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex justify-between items-center">
            
            <div className="flex items-center space-x-3">
              <button
                className="md:hidden p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors active:scale-95"
                onClick={() => setIsSidebarOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
              
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg shadow-lg">
                  <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900">
                  <span className="hidden sm:inline">Rezillion Portal</span>
                  <span className="sm:hidden">Dashboard</span>
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 bg-gray-100 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-700 font-medium truncate max-w-[150px] lg:max-w-none">
                  {userEmail}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-3 sm:px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg hover:from-emerald-700 hover:to-emerald-800 active:scale-95"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      <div className="flex max-w-7xl mx-auto">

        {/* Sidebar */}
        <aside className={`fixed md:sticky top-0 md:top-[65px] h-screen md:h-[calc(100vh-65px)] bg-white border-r border-gray-200 p-4 z-40 transition-transform duration-300 ease-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 w-72 flex-shrink-0 shadow-2xl md:shadow-none overflow-y-auto`}>
          
          <div className="md:hidden flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
            <span className="text-xl font-bold text-gray-900">Navigation</span>
            <button 
              onClick={() => setIsSidebarOpen(false)} 
              className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 active:scale-95 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mb-6 p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl border border-emerald-200">
            <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wide mb-1">Welcome back</p>
            <p className="text-sm font-bold text-gray-900 truncate">{userEmail.split('@')[0]}</p>
          </div>
          
          <nav className="space-y-1.5">
            <NavItem onClick={() => handleNavigation('/dashboard')} isActive={true}>
              <Home className="w-5 h-5" />
              <span>Dashboard</span>
            </NavItem>

            <NavItem onClick={() => handleNavigation('/dashboard/employees')}>
              <Users className="w-5 h-5" />
              <span>Employees</span>
            </NavItem>

            <NavItem onClick={() => handleNavigation('/dashboard/tasks')}>
              <CheckSquare className="w-5 h-5" />
              <span>Tasks</span>
            </NavItem>
          </nav>

          <div className="mt-8 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
            <p className="text-xs font-semibold text-blue-700 mb-2">💡 Quick Tip</p>
            <p className="text-xs text-gray-700">Use keyboard shortcuts to navigate faster through the portal.</p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 overflow-x-hidden">

          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Welcome back, {userEmail.split('@')[0]}! 👋
            </h1>
            <p className="text-sm sm:text-base text-gray-600">Heres whats happening with your workspace today.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl shadow-md hover:shadow-xl p-4 sm:p-6 border border-gray-100 transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <div className={`p-2.5 sm:p-3 rounded-xl ${stat.lightBg} group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.color}`} />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-xs sm:text-sm font-medium text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 lg:p-8 border border-gray-100 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Recent Activity
              </h2>
              <button className="text-sm text-emerald-600 hover:text-emerald-700 font-semibold hover:underline">
                View All
              </button>
            </div>
            
            <div className="space-y-3">
              {activities.map((activity, index) => (
                <div 
                  key={index}
                  className="flex items-start space-x-3 sm:space-x-4 p-3 sm:p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-gray-200 transition-all hover:shadow-md cursor-pointer group"
                >
                  <div className={`p-2 sm:p-2.5 ${activity.bgColor} rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <activity.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${activity.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm sm:text-base font-semibold text-gray-900 mb-1">{activity.title}</p>
                    <p className="text-xs sm:text-sm text-gray-600 truncate sm:whitespace-normal">{activity.description}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <button
              onClick={() => handleNavigation('/dashboard/employees')}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl p-6 sm:p-8 border border-gray-100 transition-all duration-300 hover:-translate-y-1 text-left group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 sm:p-4 bg-purple-50 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-7 h-7 sm:w-8 sm:h-8 text-purple-600" />
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                Manage Employees
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                View and manage your team members, roles, and contacts.
              </p>
            </button>

            <button
              onClick={() => handleNavigation('/dashboard/tasks')}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl p-6 sm:p-8 border border-gray-100 transition-all duration-300 hover:-translate-y-1 text-left group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 sm:p-4 bg-orange-50 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <CheckSquare className="w-7 h-7 sm:w-8 sm:h-8 text-orange-600" />
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                Manage Tasks
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Track, assign, and organize project tasks and deadlines.
              </p>
            </button>
          </div>

        </main>
      </div>
    </div>
  );
}