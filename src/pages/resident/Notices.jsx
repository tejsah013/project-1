import { useState, useEffect } from 'react';
import { noticesAPI } from '../../services/api';

const Notices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await noticesAPI.getAll();
      // Only show active notices
      const activeNotices = response.data.notices.filter(notice => notice.active);
      setNotices(activeNotices);
    } catch (error) {
      console.error('Error fetching notices:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'normal': return 'border-l-blue-500 bg-blue-50';
      case 'low': return 'border-l-gray-500 bg-gray-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'normal': return 'bg-blue-100 text-blue-800';
      case 'low': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Society Notices</h2>

      {notices.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
          No active notices at this time.
        </div>
      ) : (
        <div className="space-y-4">
          {notices.map((notice) => (
            <div
              key={notice._id}
              className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${getPriorityColor(notice.priority)}`}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold">{notice.title}</h3>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityBadge(notice.priority)}`}>
                  {notice.priority}
                </span>
              </div>
              <p className="text-gray-700 mb-3 whitespace-pre-wrap">{notice.description}</p>
              <p className="text-gray-500 text-sm">
                Posted on: {new Date(notice.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notices;
