"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Zap, Home, Users, CheckSquare, LogOut, Search, Filter, X,
  Menu, Calendar, User, Edit, FileText, CalendarClock, Layers, ArrowRight
} from "lucide-react";

// --- Configuration Data ---
const TASK_CATEGORIES = {
  "Development": ["Frontend Implementation", "Backend API", "Bug Fix", "Database Design", "Code Review"],
  "HR & Admin": ["Onboarding", "Performance Review", "Policy Update", "Team Event", "Payroll"],
  "Marketing": ["Social Media Post", "Content Writing", "SEO Optimization", "Ad Campaign", "Market Research"],
  "Design": ["UI/UX Mockups", "Graphic Assets", "Brand Guidelines", "Video Editing"]
};

export default function TasksPage() {
  const router = useRouter();

  // --- State ---
  const [userEmail] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem('userEmail') || "";
    return "";
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTaskId, setCurrentTaskId] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Initial Form State
  const initialFormState = {
    title: "",
    category: "",
    subTask: "",
    priority: "",
    status: "Pending",
    assignedDate: "",
    dueDate: "",
    assignee: "",
    remarks: ""
  };

  const [formData, setFormData] = useState(initialFormState);

  // Mock Data
  const [tasks, setTasks] = useState([
    { 
      id: 1, 
      title: "Q4 Performance Review", 
      category: "HR & Admin",
      subTask: "Performance Review",
      priority: "High", 
      status: "In Progress", 
      assignedDate: "2024-12-01",
      dueDate: "2024-12-15", 
      assignee: "Rajesh Kumar",
      remarks: "Focus on engineering team first."
    },
    { 
      id: 2, 
      title: "Fix Login Bug", 
      category: "Development",
      subTask: "Bug Fix",
      priority: "High", 
      status: "Pending", 
      assignedDate: "2024-12-05",
      dueDate: "2024-12-08", 
      assignee: "Karthik Menon",
      remarks: "Occurs on Safari browser only."
    },
    { 
      id: 3, 
      title: "Social Media Assets", 
      category: "Design",
      subTask: "Graphic Assets",
      priority: "Medium", 
      status: "Completed", 
      assignedDate: "2024-11-20",
      dueDate: "2024-11-25", 
      assignee: "Sneha Reddy",
      remarks: "Instagram and LinkedIn formats."
    }
  ]);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) router.push('/');
  }, [router]);

  // --- Handlers ---
  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    router.push('/');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "category") {
      setFormData({ ...formData, category: value, subTask: "" });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const openAddModal = () => {
    setIsEditing(false);
    setFormData(initialFormState);
    setCurrentTaskId(null);
    setShowModal(true);
  };

  const openEditModal = (task) => {
    setIsEditing(true);
    setCurrentTaskId(task.id);
    setFormData({
      title: task.title,
      category: task.category || "",
      subTask: task.subTask || "",
      priority: task.priority,
      status: task.status,
      assignedDate: task.assignedDate,
      dueDate: task.dueDate,
      assignee: task.assignee,
      remarks: task.remarks || ""
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setTasks(tasks.map(task => task.id === currentTaskId ? { ...formData, id: currentTaskId } : task));
    } else {
      setTasks([...tasks, { id: Date.now(), ...formData }]);
    }
    setShowModal(false);
    setFormData(initialFormState);
  };

  // --- Styling Constants ---
  const inputClass = "w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all duration-200 ease-in-out text-sm md:text-base";
  const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";
  
  const getPriorityColor = (priority) => {
    switch(priority) {
      case "High": return "bg-red-50 text-red-700 border-red-200 ring-1 ring-red-100";
      case "Medium": return "bg-yellow-50 text-yellow-700 border-yellow-200 ring-1 ring-yellow-100";
      case "Low": return "bg-green-50 text-green-700 border-green-200 ring-1 ring-green-100";
      default: return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "Completed": return "bg-emerald-50 text-emerald-700 border-emerald-200 ring-1 ring-emerald-100";
      case "In Progress": return "bg-blue-50 text-blue-700 border-blue-200 ring-1 ring-blue-100";
      case "Pending": return "bg-orange-50 text-orange-700 border-orange-200 ring-1 ring-orange-100";
      default: return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.assignee.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "All" || task.status === filterStatus;
    const matchesPriority = filterPriority === "All" || task.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  // --- Components ---
  const NavLinks = ({ mobile = false }) => (
    <nav className="space-y-2">
      <button onClick={() => router.push('/dashboard')} className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors text-gray-600 hover:bg-gray-100 hover:text-gray-900 group">
        <Home className="w-5 h-5 group-hover:scale-105 transition-transform" />
        <span className="font-medium">Dashboard</span>
      </button>
      <button onClick={() => router.push('/dashboard/employees')} className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors text-gray-600 hover:bg-gray-100 hover:text-gray-900 group">
        <Users className="w-5 h-5 group-hover:scale-105 transition-transform" />
        <span className="font-medium">Employees</span>
      </button>
      <button onClick={() => { router.push('/dashboard/tasks'); if(mobile) setIsMobileMenuOpen(false); }} className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors text-emerald-700 bg-emerald-50 border border-emerald-100 font-semibold shadow-sm">
        <CheckSquare className="w-5 h-5" />
        <span className="font-semibold">Tasks</span>
      </button>
    </nav>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-emerald-100 selection:text-emerald-900">

      {/* --- Mobile Menu Drawer --- */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 bg-white shadow-2xl p-6 flex flex-col transform transition-transform duration-300 ease-out">
            <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
              <div className="flex items-center space-x-2">
                <Zap className="w-6 h-6 text-emerald-600 fill-emerald-600" />
                <span className="text-xl font-bold text-gray-900">Rezillion</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 rounded-full hover:bg-gray-100">
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            <NavLinks mobile={true} />
            <div className="mt-auto pt-6 border-t border-gray-100">
               <div className="flex items-center space-x-3 mb-4 px-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-sm">
                    {userEmail.charAt(0).toUpperCase()}
                  </div>
                  <p className="text-sm text-gray-600 font-medium truncate flex-1">{userEmail}</p>
               </div>
               <button onClick={handleLogout} className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium text-sm">
                  <LogOut className="w-4 h-4" /> <span>Sign Out</span>
                </button>
            </div>
          </div>
        </div>
      )}

      {/* --- Modal (Add/Edit) --- */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" onClick={() => setShowModal(false)} />
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative flex flex-col max-h-[90vh] sm:max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100 shrink-0">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                {isEditing ? "Edit Task" : "Create New Task"}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Scrollable Content */}
            <div className="p-6 overflow-y-auto">
              <form id="taskForm" onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <label className={labelClass}>Task Title <span className="text-red-500">*</span></label>
                    <input type="text" name="title" value={formData.title} onChange={handleInputChange} required className={inputClass} placeholder="e.g. Q4 Financial Audit" />
                  </div>
                  
                  <div>
                    <label className={labelClass}>Assignee <span className="text-red-500">*</span></label>
                    <select name="assignee" value={formData.assignee} onChange={handleInputChange} required className={inputClass}>
                      <option value="">Select Assignee</option>
                      <option value="Rajesh Kumar">Rajesh Kumar</option>
                      <option value="Priya Sharma">Priya Sharma</option>
                      <option value="Amit Patel">Amit Patel</option>
                      <option value="Karthik Menon">Karthik Menon</option>
                      <option value="Sneha Reddy">Sneha Reddy</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Category <span className="text-red-500">*</span></label>
                    <select name="category" value={formData.category} onChange={handleInputChange} required className={inputClass}>
                      <option value="">Select Category</option>
                      {Object.keys(TASK_CATEGORIES).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Sub-Task <span className="text-red-500">*</span></label>
                    <select name="subTask" value={formData.subTask} onChange={handleInputChange} required disabled={!formData.category} className={`${inputClass} ${!formData.category ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : ''}`}>
                      <option value="">Select Sub-Task</option>
                      {formData.category && TASK_CATEGORIES[formData.category].map(sub => <option key={sub} value={sub}>{sub}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Priority <span className="text-red-500">*</span></label>
                    <select name="priority" value={formData.priority} onChange={handleInputChange} required className={inputClass}>
                      <option value="">Select Priority</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Status <span className="text-red-500">*</span></label>
                    <select name="status" value={formData.status} onChange={handleInputChange} required className={inputClass}>
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Assigned Date <span className="text-red-500">*</span></label>
                    <input type="date" name="assignedDate" value={formData.assignedDate} onChange={handleInputChange} required className={inputClass} />
                  </div>

                  <div>
                    <label className={labelClass}>Due Date <span className="text-red-500">*</span></label>
                    <input type="date" name="dueDate" value={formData.dueDate} onChange={handleInputChange} required className={inputClass} />
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass}>Remarks / Notes</label>
                    <textarea name="remarks" value={formData.remarks} onChange={handleInputChange} rows="3" className={`${inputClass} resize-none`} placeholder="Add any additional context..."></textarea>
                  </div>
                </div>
              </form>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl shrink-0 flex gap-3">
              <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
                Cancel
              </button>
              <button type="submit" form="taskForm" className="flex-1 px-4 py-2.5 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors shadow-md hover:shadow-lg">
                {isEditing ? "Save Changes" : "Create Task"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- Main Layout --- */}
      <header className="py-4 px-4 sm:px-6 bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden p-2 -ml-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center space-x-2">
              <div className="bg-emerald-100 p-1.5 rounded-lg">
                <Zap className="w-5 h-5 text-emerald-600 fill-emerald-600" />
              </div>
              <span className="text-lg md:text-xl font-bold text-gray-900 tracking-tight">
                Rezillion<span className="text-emerald-600">Portal</span>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end mr-2">
              <span className="text-sm font-semibold text-gray-900">{userEmail}</span>
              <span className="text-xs text-gray-500">Administrator</span>
            </div>
            <button onClick={handleLogout} className="flex items-center justify-center w-10 h-10 md:w-auto md:h-auto md:px-4 md:py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg">
              <LogOut className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline font-medium text-sm">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto items-start">
        {/* Desktop Sidebar */}
        <aside className="bg-white border-r border-gray-200 min-h-[calc(100vh-73px)] p-4 sticky top-[73px] w-64 hidden md:block shrink-0">
          <NavLinks />
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full min-w-0">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Task Management</h1>
              <p className="text-gray-500 mt-1">Manage, track, and assign tasks to your team.</p>
            </div>
            <button onClick={openAddModal} className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-2.5 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
              <span>+ Create Task</span>
            </button>
          </div>

          {/* Search & Filters */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6 grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-12 lg:col-span-6 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" placeholder="Search by title or assignee..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className={inputClass.replace('py-2.5', 'py-2').replace('border-gray-300', 'border-gray-200') + ' pl-10'} />
            </div>
            <div className="sm:col-span-6 lg:col-span-3 relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className={inputClass.replace('py-2.5', 'py-2').replace('border-gray-300', 'border-gray-200') + ' pl-9 cursor-pointer'}>
                <option value="All">All Statuses</option>
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>
            <div className="sm:col-span-6 lg:col-span-3 relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className={inputClass.replace('py-2.5', 'py-2').replace('border-gray-300', 'border-gray-200') + ' pl-9 cursor-pointer'}>
                <option value="All">All Priorities</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>

          <div className="mb-4 flex justify-between items-end">
             <p className="text-sm text-gray-600 font-medium">Showing <span className="text-emerald-700 font-bold text-base">{filteredTasks.length}</span> results</p>
          </div>

          {/* --- Desktop Table View --- */}
          <div className="hidden md:block bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50/80 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Task Info</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Assignee</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Timeline</th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredTasks.map((task) => (
                    <tr key={task.id} className="group hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 align-top max-w-[300px]">
                        <p className="font-bold text-gray-900 text-sm">{task.title}</p>
                        <div className="flex items-center gap-1 mt-1 text-xs text-gray-500 font-medium">
                           <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">{task.category}</span>
                           <ArrowRight className="w-3 h-3 text-gray-400" />
                           <span>{task.subTask}</span>
                        </div>
                        {task.remarks && (
                          <div className="flex items-start mt-2 text-xs text-gray-500 italic bg-gray-50 p-2 rounded border border-gray-100">
                            <FileText className="w-3 h-3 mr-1.5 mt-0.5 shrink-0 text-gray-400" /> 
                            <span className="line-clamp-2">{task.remarks}</span>
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 align-top">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 border border-emerald-200 flex items-center justify-center text-emerald-700 text-xs font-bold mr-3 shadow-sm">
                            {task.assignee.split(' ').map(n=>n[0]).join('')}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">{task.assignee}</p>
                            <p className="text-xs text-gray-500">Developer</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 align-top">
                        <div className="flex flex-col gap-2 items-start">
                          <span className={`px-2.5 py-1 text-xs font-bold rounded-md border ${getPriorityColor(task.priority)}`}>
                            {task.priority} Priority
                          </span>
                          <span className={`px-2.5 py-1 text-xs font-bold rounded-md border ${getStatusColor(task.status)}`}>
                            {task.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 align-top">
                        <div className="flex flex-col gap-1.5 text-xs">
                          <div className="flex items-center text-gray-600 font-medium">
                            <Calendar className="w-3.5 h-3.5 mr-2 text-gray-400" /> 
                            {new Date(task.assignedDate).toLocaleDateString(undefined, {month:'short', day:'numeric'})}
                          </div>
                          <div className="flex items-center text-red-600 font-bold bg-red-50 w-fit px-1.5 py-0.5 rounded">
                            <CalendarClock className="w-3.5 h-3.5 mr-2" /> 
                            {new Date(task.dueDate).toLocaleDateString(undefined, {month:'short', day:'numeric'})}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 align-top text-right">
                        <button onClick={() => openEditModal(task)} className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all" title="Edit Task">
                          <Edit className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* --- Mobile Card View --- */}
          <div className="md:hidden space-y-4 pb-10">
            {filteredTasks.map((task) => (
              <div key={task.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 transition-shadow hover:shadow-md">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1 mr-2">
                    <span className={`inline-block mb-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                    <h3 className="font-bold text-gray-900 text-lg leading-snug">{task.title}</h3>
                  </div>
                  <button onClick={() => openEditModal(task)} className="p-2 -mr-2 -mt-2 text-gray-400 hover:text-emerald-600 active:bg-gray-50 rounded-lg">
                    <Edit className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-4 text-xs font-medium text-gray-600">
                  <span className="flex items-center bg-gray-100 px-2 py-1 rounded">
                    <Layers className="w-3 h-3 mr-1" /> {task.category}
                  </span>
                  <span className="text-gray-300">|</span>
                  <span className="text-gray-500">{task.subTask}</span>
                </div>
                
                {task.remarks && (
                   <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600 italic mb-4 border border-gray-100 relative">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gray-200 rounded-l-lg"></div>
                      <p className="pl-2">{task.remarks}</p>
                   </div>
                )}

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                     <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">
                        {task.assignee.charAt(0)}
                     </div>
                     <span className="text-sm font-medium text-gray-700">{task.assignee}</span>
                  </div>
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-full border ${getStatusColor(task.status)}`}>
                    {task.status}
                  </span>
                </div>

                <div className="border-t border-gray-100 pt-3 flex justify-between items-center text-xs">
                  <div className="text-gray-500">
                    <span className="block text-[10px] uppercase text-gray-400 font-bold">Start</span>
                    {task.assignedDate}
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] uppercase text-gray-400 font-bold">Due</span>
                    <span className="text-red-600 font-bold">{task.dueDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredTasks.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
              <div className="bg-gray-50 p-4 rounded-full mb-3">
                <CheckSquare className="w-8 h-8 text-gray-300" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">No tasks found</h3>
              <p className="text-gray-500 text-sm mt-1">Try adjusting your search or filters</p>
              <button onClick={() => {setSearchTerm(""); setFilterStatus("All"); setFilterPriority("All");}} className="mt-4 text-emerald-600 font-medium hover:underline text-sm">
                Clear all filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}