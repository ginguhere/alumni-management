import { useState } from 'react';
import api from '../api';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        registrationNumber: '',
        branch: '',
        passingYear: '',
        role: '',
        company: '',
        address: '',
        linkedin: '',
        photo: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await api.post('/alumni/register', formData);
            alert('Registration successful! Your profile is pending approval.');
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-200">
                <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">Alumni Registration</h1>

                {error && <div className="bg-red-50 text-red-600 p-3 rounded-md mb-6 border border-red-100">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField
                            label="Full Name" name="name"
                            value={formData.name} onChange={handleChange} required
                        />
                        <InputField
                            label="Registration Number" name="registrationNumber"
                            value={formData.registrationNumber} onChange={handleChange} required
                        />
                        <InputField
                            label="Branch" name="branch"
                            value={formData.branch} onChange={handleChange} required
                        />
                        <InputField
                            label="Year of Passing" name="passingYear" type="number"
                            value={formData.passingYear} onChange={handleChange} required
                        />
                        <InputField
                            label="Current Position/Role" name="role"
                            value={formData.role} onChange={handleChange} required
                        />
                        <InputField
                            label="Company Name" name="company"
                            value={formData.company} onChange={handleChange} required
                        />
                    </div>

                    <InputField
                        label="Address" name="address"
                        value={formData.address} onChange={handleChange} required
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField
                            label="LinkedIn Profile URL" name="linkedin"
                            value={formData.linkedin} onChange={handleChange}
                        />
                        <InputField
                            label="Photo URL" name="photo"
                            value={formData.photo} onChange={handleChange} placeholder="https://..."
                        />
                    </div>

                    <Button type="submit" className="w-full py-3 text-lg" disabled={loading}>
                        {loading ? 'Submitting...' : 'Register Profile'}
                    </Button>
                </form>
            </div>
        </div>
    );
};
export default Register;
