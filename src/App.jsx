import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import AdminLayout from './layouts/AdminLayout';
import ResidentLayout from './layouts/ResidentLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import Residents from './pages/admin/Residents';
import Flats from './pages/admin/Flats';
import AdminPayments from './pages/admin/Payments';
import AdminComplaints from './pages/admin/Complaints';
import AdminNotices from './pages/admin/Notices';
import ResidentDashboard from './pages/resident/ResidentDashboard';
import Profile from './pages/resident/Profile';
import ResidentPayments from './pages/resident/Payments';
import PaymentHistory from './pages/resident/PaymentHistory';
import ResidentComplaints from './pages/resident/Complaints';
import ResidentNotices from './pages/resident/Notices';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
{/* Public Routes */}
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={
            <PrivateRoute allowedRoles={['admin']}>
              <AdminLayout />
            </PrivateRoute>
          }>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="residents" element={<Residents />} />
            <Route path="flats" element={<Flats />} />
            <Route path="payments" element={<AdminPayments />} />
            <Route path="complaints" element={<AdminComplaints />} />
            <Route path="notices" element={<AdminNotices />} />
          </Route>

          {/* Resident Routes */}
          <Route path="/resident" element={
            <PrivateRoute allowedRoles={['resident', 'admin']}>
              <ResidentLayout />
            </PrivateRoute>
          }>
            <Route index element={<Navigate to="/resident/dashboard" replace />} />
            <Route path="dashboard" element={<ResidentDashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="payments" element={<ResidentPayments />} />
            <Route path="payment-history" element={<PaymentHistory />} />
            <Route path="complaints" element={<ResidentComplaints />} />
            <Route path="notices" element={<ResidentNotices />} />
          </Route>

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
