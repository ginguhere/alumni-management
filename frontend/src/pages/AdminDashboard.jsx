import { useEffect, useState } from 'react';
import api from '../api';
import Button from '../components/Button';
import InputField from '../components/InputField';
import { Trash2, CheckCircle, XCircle, Plus, Search } from 'lucide-react';

const AdminDashboard = () => {
    const [alumni, setAlumni] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: '', batch: '', company: '', role: '', linkedin: '', photo: '',
        registrationNumber: '', branch: '', passingYear: '', address: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAlumni();
    }, []);

    const fetchAlumni = async () => {
        try {
            const res = await api.get('/alumni/all');
            setAlumni(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this alumni?')) return;
        try {
            await api.delete(`/alumni/${id}`);
            setAlumni(alumni.filter(a => a._id !== id));
        } catch (err) {
            console.error(err);
            alert('Failed to delete');
        }
    };

    const handleVerify = async (id, currentStatus) => {
        try {
            const res = await api.put(`/alumni/${id}`, { verified: !currentStatus });
            setAlumni(alumni.map(a => a._id === id ? res.data : a));
        } catch (err) {
            console.error(err);
            alert('Failed to update status');
        }
    };

    const handleAddSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/alumni', { ...formData, verified: true }); // Admin added are auto-verified
            setAlumni([res.data, ...alumni]);
            setFormData({ name: '', batch: '', company: '', role: '', linkedin: '', photo: '' });
            setShowForm(false);
        } catch (err) {
            console.error(err);
            alert('Failed to add alumni');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                        <p className="text-gray-500">Manage alumni records</p>
                    </div>
                    <Button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2">
                        <Plus size={18} /> Add Alumni
                    </Button>
                </div>

                {showForm && (
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8 animate-fade-in-down">
                        <h2 className="text-lg font-semibold mb-4">Add New Profile</h2>
                        <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputField
                                label="Full Name"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                            <InputField
                                label="Batch Year"
                                type="number"
                                value={formData.batch}
                                onChange={e => setFormData({ ...formData, batch: e.target.value })}
                                required
                            />
                            <InputField
                                label="Company"
                                value={formData.company}
                                onChange={e => setFormData({ ...formData, company: e.target.value })}
                                required
                            />
                            <InputField
                                label="Current Role"
                                value={formData.role}
                                onChange={e => setFormData({ ...formData, role: e.target.value })}
                                required
                            />
                            <InputField
                                label="LinkedIn URL"
                                value={formData.linkedin}
                                onChange={e => setFormData({ ...formData, linkedin: e.target.value })}
                                required
                            />
                            <InputField
                                label="Photo URL"
                                value={formData.photo}
                                onChange={e => setFormData({ ...formData, photo: e.target.value })}
                                placeholder="https://..."
                            />
                            <div className="md:col-span-2 flex justify-end gap-3 mt-2">
                                <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
                                <Button type="submit">Save Profile</Button>
                            </div>
                        </form>
                    </div>
                )}

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Alumni</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Academic</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role & Company</th>
                                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {alumni.map((alum) => (
                                    <tr key={alum._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 rounded-full bg-gray-100 flex-shrink-0 overflow-hidden">
                                                    {alum.photo ? <img src={alum.photo} alt="" className="h-full w-full object-cover" /> : <span className="flex items-center justify-center h-full text-gray-400">🎓</span>}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900">{alum.name}</div>
                                                    <div className="text-xs text-gray-500">{alum.registrationNumber}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {alum.branch && <div className="text-sm text-gray-900">{alum.branch}</div>}
                                            <div className="text-sm text-gray-500">Class of {alum.passingYear || alum.batch}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{alum.role}</div>
                                            <div className="text-xs text-gray-500">{alum.company}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                            <button
                                                onClick={() => handleVerify(alum._id, alum.verified)}
                                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize cursor-pointer transition-colors ${alum.verified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}
                                            >
                                                {alum.verified ? 'Verified' : 'Pending'}
                                            </button>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button onClick={() => handleDelete(alum._id)} className="text-red-600 hover:text-red-900 transition-colors p-2 rounded-full hover:bg-red-50">
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {alumni.length === 0 && !loading && (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-10 text-center text-gray-500">No alumni records found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default AdminDashboard;
