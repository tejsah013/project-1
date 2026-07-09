import { useState, useEffect } from 'react';
import { flatsAPI } from '../../services/api';

const Flats = () => {
  const [flats, setFlats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    flatNumber: '',
    wing: '',
    ownerName: '',
    ownerEmail: '',
    parkingSlots: '',
    maintenanceAmount: 1000,
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchFlats();
  }, []);

  const fetchFlats = async () => {
    try {
      const response = await flatsAPI.getAll();
      setFlats(response.data.flats);
    } catch (error) {
      console.error('Error fetching flats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const data = {
      ...formData,
      parkingSlots: formData.parkingSlots ? formData.parkingSlots.split(',').map(s => s.trim()) : [],
    };

    try {
      if (editingId) {
        await flatsAPI.update(editingId, data);
        setSuccess('Flat updated successfully');
      } else {
        await flatsAPI.create(data);
        setSuccess('Flat created successfully');
      }
      setShowModal(false);
      resetForm();
      fetchFlats();
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (flat) => {
    setEditingId(flat._id);
    setFormData({
      flatNumber: flat.flatNumber,
      wing: flat.wing,
      ownerName: flat.ownerName || '',
      ownerEmail: flat.ownerEmail || '',
      parkingSlots: flat.parkingSlots?.join(', ') || '',
      maintenanceAmount: flat.maintenanceAmount || 1000,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this flat?')) {
      try {
        await flatsAPI.delete(id);
        setSuccess('Flat deleted successfully');
        fetchFlats();
      } catch (err) {
        setError(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      flatNumber: '',
      wing: '',
      ownerName: '',
      ownerEmail: '',
      parkingSlots: '',
      maintenanceAmount: 1000,
    });
    setError('');
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Flats Management</h2>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Flat
        </button>
      </div>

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

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Flat</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Owner Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Owner Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Parking</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Maintenance</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {flats.map((flat) => (
              <tr key={flat._id}>
                <td className="px-6 py-4 whitespace-nowrap">{flat.wing}-{flat.flatNumber}</td>
                <td className="px-6 py-4 whitespace-nowrap">{flat.ownerName || '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap">{flat.ownerEmail || '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap">{flat.parkingSlots?.join(', ') || '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap">${flat.maintenanceAmount}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => handleEdit(flat)}
                    className="text-blue-600 hover:text-blue-900 mr-3"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(flat._id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">
              {editingId ? 'Edit Flat' : 'Add Flat'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">Wing</label>
                  <input
                    type="text"
                    name="wing"
                    value={formData.wing}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">Flat Number</label>
                  <input
                    type="text"
                    name="flatNumber"
                    value={formData.flatNumber}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Owner Name</label>
                <input
                  type="text"
                  name="ownerName"
                  value={formData.ownerName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Owner Email</label>
                <input
                  type="email"
                  name="ownerEmail"
                  value={formData.ownerEmail}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Parking Slots (comma separated)</label>
                <input
                  type="text"
                  name="parkingSlots"
                  value={formData.parkingSlots}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="P1, P2, P3"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Maintenance Amount</label>
                <input
                  type="number"
                  name="maintenanceAmount"
                  value={formData.maintenanceAmount}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  {editingId ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Flats;
