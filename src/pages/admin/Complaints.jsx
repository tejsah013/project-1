import { useState, useEffect } from 'react';
import { complaintsAPI } from '../../services/api';

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [responseText, setResponseText] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await complaintsAPI.getAll();
      setComplaints(response.data.complaints);
    } catch (error) {
      console.error('Error fetching complaints:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const data = { status: newStatus };
      if (responseText) {
        data.adminResponse = responseText;
      }
      await complaintsAPI.update(id, data);
      setSuccess('Complaint updated successfully');
      setResponseText('');
      setSelectedComplaint(null);
      fetchComplaints();
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this complaint?')) {
      try {
        await complaintsAPI.delete(id);
        setSuccess('Complaint deleted successfully');
        fetchComplaints();
      } catch (err) {
        setError(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      maintenance: '🔧',
      parking: '🅿️',
      noise: '🔊',
      cleaning: '🧹',
      security: '🔒',
      other: '📝',
    };
    return icons[category] || '📝';
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Complaints Management</h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          {success}
        </div>
      )}

      <div className="grid gap-4">
        {complaints.map((complaint) => (
          <div key={complaint._id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{getCategoryIcon(complaint.category)}</span>
                  <h3 className="text-lg font-semibold capitalize">{complaint.category} Complaint</h3>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(complaint.status)}`}>
                    {complaint.status}
                  </span>
                </div>
                <p className="text-gray-600 mb-2">
                  <span className="font-medium">Flat:</span> {complaint.wing}-{complaint.flatNumber}
                </p>
                <p className="text-gray-600 mb-2">
                  <span className="font-medium">By:</span> {complaint.userId?.name} ({complaint.userId?.email})
                </p>
                <p className="text-gray-700 mb-2">{complaint.description}</p>
                <p className="text-gray-500 text-sm">
                  Filed on: {new Date(complaint.createdAt).toLocaleDateString()}
                </p>
                {complaint.adminResponse && (
                  <div className="mt-3 p-3 bg-gray-50 rounded">
                    <p className="font-medium text-gray-700">Admin Response:</p>
                    <p className="text-gray-600">{complaint.adminResponse}</p>
                  </div>
                )}
              </div>
              <div className="ml-4">
                <button
                  onClick={() => setSelectedComplaint(complaint)}
                  className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
                >
                  Update
                </button>
                <button
                  onClick={() => handleDelete(complaint._id)}
                  className="ml-2 text-red-600 hover:text-red-900 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Update Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">Update Complaint</h3>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Status</label>
              <select
                id="status"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                defaultValue={selectedComplaint.status}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Admin Response</label>
              <textarea
                id="response"
                rows="4"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Enter your response..."
                defaultValue={selectedComplaint.adminResponse || ''}
                onChange={(e) => setResponseText(e.target.value)}
              ></textarea>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setSelectedComplaint(null);
                  setResponseText('');
                }}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const status = document.getElementById('status').value;
                  handleStatusChange(selectedComplaint._id, status);
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Complaints;
