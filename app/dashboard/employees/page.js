"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Zap,
  Home,
  Users,
  CheckSquare,
  LogOut,
  User,
  Mail,
  Phone,
  Calendar,
  Search,
  X,
  Menu,
  Briefcase,
  Building,
  MapPin,
  BadgeIcon,
  Edit,
  Trash2
} from "lucide-react";

export default function EmployeesPage() {
  const router = useRouter();
  
  // --- State ---
  const [userEmail] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem('userEmail') || "";
    }
    return "";
  });
  
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Editing State
  const [isEditing, setIsEditing] = useState(false);
  const [currentEmployeeId, setCurrentEmployeeId] = useState(null);

  const [employees, setEmployees] = useState([
    { id: "REZ-001", name: "Rajesh Kumar", role: "Senior Engineer", email: "rajesh.k@rezillion.com", phone: "+91 98765 43210", joinDate: "2022-03-15", department: "Engineering", location: "Bangalore", status: "Active" },
    { id: "REZ-002", name: "Priya Sharma", role: "Project Manager", email: "priya.s@rezillion.com", phone: "+91 98765 43211", joinDate: "2021-07-22", department: "Management", location: "Mumbai", status: "Active" },
    { id: "REZ-003", name: "Amit Patel", role: "Tech Lead", email: "amit.p@rezillion.com", phone: "+91 98765 43212", joinDate: "2020-11-10", department: "Engineering", location: "Bangalore", status: "On Leave" },
    { id: "REZ-004", name: "Sneha Reddy", role: "UX Designer", email: "sneha.r@rezillion.com", phone: "+91 98765 43213", joinDate: "2023-01-05", department: "Design", location: "Hyderabad", status: "Active" },
  ]);

  const initialFormState = {
    name: "",
    email: "",
    phone: "",
    role: "",
    department: "",
    joinDate: "",
    employeeId: "",
    location: "Bangalore",
    status: "Active"
  };

  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      router.push('/');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    router.push('/');
  };

  // --- Handlers ---
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openAddModal = () => {
    setIsEditing(false);
    setFormData(initialFormState);
    setCurrentEmployeeId(null);
    setShowAddModal(true);
  };

  const openEditModal = (employee) => {
    setIsEditing(true);
    setCurrentEmployeeId(employee.id);
    setFormData(employee);
    setShowAddModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(employees.filter((emp) => emp.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setEmployees(employees.map((emp) => 
        emp.id === currentEmployeeId ? { ...formData, id: currentEmployeeId } : emp
      ));
    } else {
      const newEmployee = {
        ...formData,
        employeeId: formData.employeeId || `REZ-00${employees.length + 1}`,
        id: `REZ-00${employees.length + 1}`
      };
      setEmployees([...employees, newEmployee]);
    }
    setShowAddModal(false);
    setFormData(initialFormState);
  };

  // --- Styles ---
  const primaryColor = "text-emerald-600";
  const ctaBgColor = "bg-emerald-600 hover:bg-emerald-700";
  const bgColor = "bg-gray-50";
  const panelBgColor = "bg-white";
  const textColor = "text-gray-800";
  const subtleTextColor = "text-gray-500";
  
  const inputContainerClass = "relative";
  const inputIconClass = "absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400";
  const inputClass = `w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg ${panelBgColor} ${textColor} focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors`;
  const labelClass = `block text-sm font-semibold ${textColor} mb-1.5`;

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- Navigation Component ---
  const NavLinks = ({ mobile = false }) => (
    <nav className="space-y-2">
      <button onClick={() => router.push('/dashboard')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${subtleTextColor} hover:bg-gray-100 hover:${textColor}`}>
        <Home className="w-5 h-5" />
        <span className="font-medium">Dashboard</span>
      </button>
      <button onClick={() => { router.push('/dashboard/employees'); if(mobile) setIsMobileMenuOpen(false); }} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${primaryColor} bg-emerald-50 font-semibold shadow-sm`}>
        <Users className="w-5 h-5" />
        <span className="font-semibold">Employees</span>
      </button>
      <button onClick={() => router.push('/dashboard/tasks')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${subtleTextColor} hover:bg-gray-100 hover:${textColor}`}>
        <CheckSquare className="w-5 h-5" />
        <span className="font-medium">Tasks</span>
      </button>
    </nav>
  );

  return (
    <div className={`min-h-screen ${bgColor} font-sans`}>

      {/* --- Mobile Menu Drawer --- */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className={`absolute inset-y-0 left-0 w-72 ${panelBgColor} shadow-2xl p-4 flex flex-col transform transition-transform duration-300 ease-out`}>
            <div className="flex justify-between items-center mb-8 border-b pb-4 border-gray-100">
               <div className="flex items-center space-x-2">
                <Zap className={`w-6 h-6 ${primaryColor}`} />
                <span className={`text-lg font-bold ${textColor}`}>Rezillion</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)}><X className="w-6 h-6 text-gray-500" /></button>
            </div>
            <NavLinks mobile={true} />
            <div className="mt-auto pt-4 border-t border-gray-100">
               <div className="flex items-center gap-3 mb-3 px-2">
                 <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-xs">
                   {userEmail.charAt(0).toUpperCase()}
                 </div>
                 <p className="text-sm text-gray-600 truncate">{userEmail}</p>
               </div>
               <button onClick={handleLogout} className="flex items-center space-x-2 text-red-500 font-medium text-sm px-2">
                  <LogOut className="w-4 h-4" /> <span>Logout</span>
                </button>
            </div>
          </div>
        </div>
      )}

      {/* --- ADD / EDIT EMPLOYEE MODAL --- */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6">
          <div className={`${panelBgColor} rounded-2xl shadow-2xl w-full max-w-4xl relative max-h-[90vh] flex flex-col overflow-hidden`}>
            
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50">
               <div>
                  <h2 className={`text-2xl font-bold ${textColor}`}>
                    {isEditing ? "Edit Employee" : "Add New Employee"}
                  </h2>
                  <p className={`text-sm ${subtleTextColor}`}>
                    {isEditing ? "Update employee details below." : "Create a profile for a new team member."}
                  </p>
               </div>
               <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-200 transition-colors">
                 <X className="w-6 h-6" />
               </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-6 overflow-y-auto">
              <form id="addEmployeeForm" onSubmit={handleSubmit} className="space-y-8">
                
                {/* Section 1: Personal Details */}
                <div>
                  <h3 className="text-sm uppercase tracking-wide text-emerald-600 font-bold mb-4 flex items-center">
                    <User className="w-4 h-4 mr-2" /> Personal Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Full Name *</label>
                      <div className={inputContainerClass}>
                        <User className={inputIconClass} />
                        <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className={inputClass} placeholder="John Doe" />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Email Address *</label>
                      <div className={inputContainerClass}>
                        <Mail className={inputIconClass} />
                        <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className={inputClass} placeholder="john@rezillion.com" />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Phone Number *</label>
                      <div className={inputContainerClass}>
                        <Phone className={inputIconClass} />
                        <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required className={inputClass} placeholder="+91 98765 43210" />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Current Location</label>
                      <div className={inputContainerClass}>
                        <MapPin className={inputIconClass} />
                        <input type="text" name="location" value={formData.location} onChange={handleInputChange} className={inputClass} placeholder="Bangalore, India" />
                      </div>
                    </div>
                  </div>
                </div>

                <hr className="border-gray-100" />

                {/* Section 2: Professional Information */}
                <div>
                  <h3 className="text-sm uppercase tracking-wide text-emerald-600 font-bold mb-4 flex items-center">
                    <Briefcase className="w-4 h-4 mr-2" /> Professional Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                     <div>
                      <label className={labelClass}>Employee ID</label>
                      <div className={inputContainerClass}>
                        <BadgeIcon className={inputIconClass} />
                        <input type="text" name="employeeId" value={formData.employeeId} onChange={handleInputChange} className={inputClass} placeholder="REZ-XXX (Auto-generated if empty)" />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Job Title / Role *</label>
                      <div className={inputContainerClass}>
                        <Briefcase className={inputIconClass} />
                        <input type="text" name="role" value={formData.role} onChange={handleInputChange} required className={inputClass} placeholder="Senior Engineer" />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Department *</label>
                      <div className={inputContainerClass}>
                        <Building className={inputIconClass} />
                        <select name="department" value={formData.department} onChange={handleInputChange} required className={`${inputClass} appearance-none cursor-pointer`}>
                          <option value="">Select Department</option>
                          <option value="Engineering">Engineering</option>
                          <option value="Design">Design</option>
                          <option value="Management">Management</option>
                          <option value="HR">HR</option>
                          <option value="Marketing">Marketing</option>
                          <option value="Sales">Sales</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Date of Joining *</label>
                      <div className={inputContainerClass}>
                        <input type="date" name="joinDate" value={formData.joinDate} onChange={handleInputChange} required className={`${inputClass} pl-4`} />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Status</label>
                      <div className={inputContainerClass}>
                         <select name="status" value={formData.status} onChange={handleInputChange} className={`${inputClass} pl-4 cursor-pointer`}>
                          <option value="Active">Active</option>
                          <option value="On Leave">On Leave</option>
                          <option value="Remote">Remote</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

              </form>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className={`flex-1 sm:flex-none sm:w-32 py-2.5 px-4 border border-gray-300 ${textColor} font-semibold rounded-lg hover:bg-white hover:shadow-sm transition-all`}
              >
                Cancel
              </button>
              <button
                type="submit"
                form="addEmployeeForm"
                className={`flex-1 py-2.5 px-4 text-white font-semibold rounded-lg transition-all shadow-md hover:shadow-lg ${ctaBgColor}`}
              >
                {isEditing ? "Update Employee" : "Add Employee"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- Main Layout --- */}
      <header className={`py-4 px-4 sm:px-6 border-b border-gray-200 shadow-sm sticky top-0 ${panelBgColor}/95 backdrop-blur-sm z-20`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden p-1 -ml-1 text-gray-600 hover:text-gray-900">
              <Menu className="w-7 h-7" />
            </button>
            <div className="flex items-center space-x-2">
              <Zap className={`w-7 h-7 ${primaryColor}`} />
              <span className={`text-xl font-bold ${textColor}`}>Rezillion</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className={`hidden md:block text-sm ${subtleTextColor} font-medium`}>{userEmail}</span>
            <button onClick={handleLogout} className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white ${ctaBgColor} rounded-lg shadow-md`}>
              <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto">
        {/* Desktop Sidebar */}
        <aside className={`${panelBgColor} border-r border-gray-200 min-h-screen p-4 sticky top-[69px] h-[calc(100vh-69px)] w-64 hidden md:block shrink-0`}>
          <NavLinks />
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 sm:p-8 w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className={`text-3xl font-bold ${textColor}`}>Employee Directory</h1>
              <p className={`text-sm ${subtleTextColor} mt-1`}>Manage your team members and their roles.</p>
            </div>
            <button onClick={openAddModal} className={`w-full sm:w-auto px-6 py-2.5 text-white font-semibold rounded-lg shadow-md transition-colors ${ctaBgColor} flex items-center justify-center gap-2`}>
              <Users className="w-5 h-5" /> Add Employee
            </button>
          </div>

          {/* Search Bar */}
          <div className="mb-6 max-w-2xl relative">
             <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
             <input
               type="text"
               placeholder="Search by name, role, or department..."
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className={`w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl ${panelBgColor} ${textColor} focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow shadow-sm`}
             />
          </div>

          <div className="mb-6">
            <p className={`text-sm ${subtleTextColor} font-medium`}>
              Showing <span className="text-emerald-600 font-bold">{filteredEmployees.length}</span> of {employees.length} employees
            </p>
          </div>

          {/* Employee Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
            {filteredEmployees.map((employee) => (
              <div key={employee.id} className={`${panelBgColor} rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow group`}>
                <div className="flex items-start justify-between mb-4">
                   <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-full flex items-center justify-center text-emerald-600 font-bold text-xl border border-emerald-100">
                        {employee.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className={`text-lg font-bold ${textColor} group-hover:text-emerald-700 transition-colors`}>{employee.name}</h3>
                        <p className={`text-sm ${subtleTextColor}`}>{employee.role}</p>
                      </div>
                   </div>
                   <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${employee.status === 'Active' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-yellow-50 text-yellow-700 border border-yellow-100'}`}>
                     {employee.status}
                   </span>
                </div>
                
                <div className="space-y-2.5 pt-2 border-t border-gray-50">
                   <div className="flex items-center text-sm text-gray-600">
                     <Mail className="w-4 h-4 mr-2 text-gray-400" /> {employee.email}
                   </div>
                   <div className="flex items-center text-sm text-gray-600">
                     <Phone className="w-4 h-4 mr-2 text-gray-400" /> {employee.phone}
                   </div>
                </div>

                {/* Footer with Actions at Bottom Right */}
                <div className="flex items-end justify-between mt-4 pt-3 border-t border-gray-100">
                    {/* Left: Department & Date */}
                    <div className="flex flex-col gap-1">
                        <span className="flex items-center text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded w-fit">
                            <Building className="w-3 h-3 mr-1" /> {employee.department}
                        </span>
                        <span className="text-xs text-gray-400 flex items-center ml-1">
                            <Calendar className="w-3 h-3 mr-1" /> {new Date(employee.joinDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                        </span>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex gap-2">
                         <button 
                            onClick={() => openEditModal(employee)}
                            className="p-2 text-gray-500 hover:text-white hover:bg-emerald-500 rounded-lg transition-colors border border-gray-200 hover:border-emerald-500"
                            title="Edit Details"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDelete(employee.id)}
                            className="p-2 text-gray-500 hover:text-white hover:bg-red-500 rounded-lg transition-colors border border-gray-200 hover:border-red-500"
                            title="Delete Employee"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                    </div>
                </div>

              </div>
            ))}
          </div>

          {filteredEmployees.length === 0 && (
            <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
              <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-gray-900">No employees found</h3>
              <p className="text-gray-500">We couldn't find anyone matching "{searchTerm}"</p>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}