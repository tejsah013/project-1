import { useState, useEffect } from 'react';
import { usersAPI } from '../../services/api';
import { paymentsAPI } from '../../services/api';
import { complaintsAPI } from '../../services/api';
import { Users, CreditCard, AlertCircle, DollarSign, FileText, Clock, TrendingUp, Building } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPayments: 0,
    pendingPayments: 0,
    totalCollected: 0,
    totalComplaints: 0,
    pendingComplaints: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [usersRes, paymentsRes, complaintsRes] = await Promise.all([
          usersAPI.getAll(),
          paymentsAPI.getStats(),
          complaintsAPI.getStats(),
        ]);

        setStats({
          totalUsers: usersRes.data.count || 0,
          totalPayments: paymentsRes.data.stats?.totalPayments || 0,
          pendingPayments: paymentsRes.data.stats?.pendingPayments || 0,
          totalCollected: paymentsRes.data.stats?.totalCollected || 0,
          totalComplaints: complaintsRes.data.stats?.totalComplaints || 0,
          pendingComplaints: complaintsRes.data.stats?.pendingComplaints || 0,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Residents',
      value: stats.totalUsers,
      description: 'Registered members in the society',
      icon: Users,
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Total Payments',
      value: stats.totalPayments,
      description: 'All maintenance transactions',
      icon: CreditCard,
      gradient: 'from-green-500 to-green-600',
    },
    {
      title: 'Pending Payments',
      value: stats.pendingPayments,
      description: 'Awaiting payment completion',
      icon: Clock,
      gradient: 'from-yellow-500 to-yellow-600',
    },
    {
      title: 'Total Collected',
      value: `$${stats.totalCollected.toLocaleString()}`,
      description: 'Revenue from maintenance',
      icon: DollarSign,
      gradient: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Total Complaints',
      value: stats.totalComplaints,
      description: 'All registered complaints',
      icon: FileText,
      gradient: 'from-red-500 to-red-600',
    },
    {
      title: 'Pending Complaints',
      value: stats.pendingComplaints,
      description: 'Complaints awaiting resolution',
      icon: AlertCircle,
      gradient: 'from-orange-500 to-orange-600',
    },
  ];

  const quickActions = [
    {
      title: 'Manage Residents',
      description: 'Add, edit, or remove residents',
      icon: Users,
      href: '/admin/residents',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'Manage Flats',
      description: 'View and manage all flats',
      icon: Building,
      href: '/admin/flats',
      color: 'from-green-500 to-emerald-600',
    },
    {
      title: 'Post Notice',
      description: 'Create new notices for residents',
      icon: FileText,
      href: '/admin/notices',
      color: 'from-yellow-500 to-orange-600',
    },
    {
      title: 'View Complaints',
      description: 'Review and resolve complaints',
      icon: AlertCircle,
      href: '/admin/complaints',
      color: 'from-red-500 to-pink-600',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>
        <p className="text-gray-500 mt-1">Welcome back! Here's an overview of your society.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-gray-500 text-sm font-medium">{card.title}</p>
                  <p className="text-3xl font-bold mt-2 text-gray-800">{card.value}</p>
                  <p className="text-gray-400 text-xs mt-2">{card.description}</p>
                </div>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Quick Actions</h3>
          <Link to="/admin/dashboard" className="text-blue-600 text-sm font-medium hover:text-blue-700 flex items-center gap-1">
            View All <TrendingUp className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={index}
                to={action.href}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-transparent relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-semibold text-gray-800 group-hover:text-white">{action.title}</p>
                  <p className="text-sm text-gray-500 group-hover:text-white/80 mt-1">{action.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold">Need Help?</h3>
            <p className="text-blue-100 mt-1">Check our documentation for guidance on managing the society.</p>
          </div>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors">
            View Documentation
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
