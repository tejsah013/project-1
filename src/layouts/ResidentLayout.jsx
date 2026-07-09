import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Building2, LayoutDashboard, User, CreditCard, FileText, AlertCircle, Bell, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

const ResidentLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { path: '/resident/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/resident/profile', label: 'Profile', icon: User },
    { path: '/resident/payments', label: 'Pay Maintenance', icon: CreditCard },
    { path: '/resident/payment-history', label: 'Payment History', icon: FileText },
    { path: '/resident/complaints', label: 'Complaints', icon: AlertCircle },
    { path: '/resident/notices', label: 'Notices', icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-green-600 to-emerald-700 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <button 
                className="lg:hidden p-2 hover:bg-green-800 rounded-lg"
onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6" />
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-lg font-bold">Society Hub</h1>
                  <p className="text-xs text-green-200">Resident Portal</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-sm font-semibold">{user?.name?.charAt(0)}</span>
                </div>
                <span className="text-sm font-medium">{user?.name}</span>
              </div>
              <div className="hidden md:block bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                <span className="text-green-200">Flat:</span> {user?.wing}-{user?.flatNumber}
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out min-h-screen`}>
          <nav className="p-4">
            <div className="mb-6 pb-4 border-b border-gray-100">
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Menu</h2>
              <ul className="space-y-1">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-green-50 hover:text-green-600 transition-all group"
                        onClick={() => setSidebarOpen(false)}
                      >
                        <div className="w-10 h-10 bg-gray-100 group-hover:bg-green-100 rounded-xl flex items-center justify-center transition-colors">
                          <Icon className="w-5 h-5 group-hover:text-green-600" />
                        </div>
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Need Help?</h3>
              <p className="text-sm text-gray-500 mb-3">Contact society admin for assistance.</p>
              <button className="w-full bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                Contact Us
              </button>
            </div>
          </nav>
        </aside>

        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className="flex-1 p-6 w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default ResidentLayout;
