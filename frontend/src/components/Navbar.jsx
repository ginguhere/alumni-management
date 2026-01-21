import { Link, useLocation, useNavigate } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import Button from './Button';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const isAdminRoute = location.pathname.startsWith('/admin');
    const token = localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/admin/login');
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-blue-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform duration-200">
                            <GraduationCap size={24} />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 tracking-tight">AlumniConnect</span>
                    </Link>

                    <div className="flex items-center gap-4">
                        {isAdminRoute && token ? (
                            <>
                                <Link to="/admin/dashboard" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Dashboard</Link>
                                <Button variant="secondary" onClick={handleLogout} className="text-sm">Logout</Button>
                            </>
                        ) : (
                            !isAdminRoute && (
                                <div className="flex gap-2">
                                    <Link to="/register">
                                        <Button variant="primary" className="text-sm">Register as Alumni</Button>
                                    </Link>
                                    <Link to="/admin/login">
                                        <Button variant="outline" className="text-sm border-gray-200 hover:bg-gray-50 text-gray-700">Admin Login</Button>
                                    </Link>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};
export default Navbar;
