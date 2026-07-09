import { useState, useEffect } from 'react';
import { paymentsAPI } from '../../services/api';
import { complaintsAPI } from '../../services/api';
import { noticesAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { CreditCard, CheckCircle, AlertCircle, Bell, User, Home, Mail, Phone, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const ResidentDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    pendingPayments: 0,
    totalPaid: 0,
    pendingComplaints: 0,
    notices: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [paymentsRes, complaintsRes, noticesRes] = await Promise.all([
          paymentsAPI.getAll(),
          complaintsAPI.getAll(),
          noticesAPI.getAll(),
        ]);

        const payments = paymentsRes.data.payments || [];
        const complaints = complaintsRes.data.complaints || [];
        const notices = noticesRes.data.notices || [];

        const pendingPayments = payments.filter(p => p.status === 'pending').length;
        const totalPaid = payments
          .filter(p => p.status === 'paid')
          .reduce((sum, p) => sum + p.amount, 0);

        setStats({
          pendingPayments,
          totalPaid,
          pendingComplaints: complaints.filter(c => c.status === 'pending').length,
          notices: notices.length,
        });
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Pending Payments',
      value: stats.pendingPayments,
      description: 'Maintenance bills awaiting payment',
      icon: CreditCard,
      gradient: 'from-yellow-500 to-orange-500',
      link: '/resident/payments',
    },
    {
      title: 'Total Paid',
      value: `$${stats.totalPaid.toLocaleString()}`,
      description: 'Total amount paid this year',
      icon: CheckCircle,
      gradient: 'from-green-500 to-emerald-500',
      link: '/resident/payment-history',
    },
    {
      title: 'Pending Complaints',
      value: stats.pendingComplaints,
      description: 'Complaints awaiting resolution',
      icon: AlertCircle,
      gradient: 'from-red-500 to-pink-500',
      link: '/resident/complaints',
    },
    {
      title: 'Notices',
      value: stats.notices,
      description: 'New updates from society',
      icon: Bell,
      gradient: 'from-blue-500 to-indigo-500',
      link: '/resident/notices',
    },
  ];

  const quickActions = [
    {
      title: 'Pay Maintenance',
      description: 'Pay your monthly maintenance',
      icon: CreditCard,
      href: '/resident/payments',
      color: 'from-yellow-500 to-orange-600',
    },
    {
      title: 'Raise Complaint',
      description: 'Submit a new complaint',
      icon: AlertCircle,
      href: '/resident/complaints',
      color: 'from-red-500 to-pink-600',
    },
    {
      title: 'View Profile',
      description: 'Check your details',
      icon: User,
      href: '/resident/profile',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'View Notices',
      description: 'Latest society updates',
      icon: Bell,
      href: '/resident/notices',
      color: 'from-purple-500 to-violet-600',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Resident Dashboard</h2>
        <p className="text-gray-500 mt-1">Welcome back! Here's your society overview.</p>
      </div>

      <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl p-6 mb-8 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Welcome back, {user?.name}!</h3>
              <p className="text-green-100">Flat {user?.wing}-{user?.flatNumber}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>{user?.email}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>{user?.phone || 'Not provided'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Link
              key={index}
              to={card.link}
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all p-6 border border-gray-100 group"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-gray-500 text-sm font-medium">{card.title}</p>
                  <p className="text-3xl font-bold mt-2 text-gray-800">{card.value}</p>
                  <p className="text-gray-400 text-xs mt-2">{card.description}</p>
                </div>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Quick Actions</h3>
          <Link to="/resident/dashboard" className="text-green-600 text-sm font-medium hover:text-green-700 flex items-center gap-1">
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
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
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

      <div className="mt-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Your Society, Your Home</h3>
              <p className="text-green-100 text-sm">Stay connected with your community</p>
            </div>
          </div>
          <button className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResidentDashboard;
