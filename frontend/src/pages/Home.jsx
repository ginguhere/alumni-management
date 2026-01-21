import { useEffect, useState } from 'react';
import api from '../api';
import AlumniCard from '../components/AlumniCard';

const Home = () => {
    const [alumni, setAlumni] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAlumni = async () => {
            try {
                const res = await api.get('/alumni');
                setAlumni(res.data);
            } catch (err) {
                console.error("Failed to fetch alumni", err);
            } finally {
                setLoading(false);
            }
        };
        fetchAlumni();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 pb-12">
            <div className="bg-white py-16 mb-12 border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Our Distinguished Alumni</h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">Meet the graduates who are making an impact across the globe.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {loading ? (
                    <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {alumni.map(alum => (
                            <AlumniCard key={alum._id} alumni={alum} />
                        ))}
                        {alumni.length === 0 && (
                            <div className="col-span-full text-center py-20">
                                <p className="text-gray-500 text-lg">No alumni profiles to display yet.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
export default Home;
