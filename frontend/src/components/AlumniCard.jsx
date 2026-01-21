import { Linkedin } from 'lucide-react';

const AlumniCard = ({ alumni }) => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col items-center p-6">
            <div className="w-24 h-24 mb-4 rounded-full overflow-hidden border-4 border-gray-50 bg-gray-100 flex items-center justify-center shadow-inner">
                {alumni.photo ? (
                    <img src={alumni.photo} alt={alumni.name} className="w-full h-full object-cover" />
                ) : (
                    <span className="text-3xl text-gray-400">🎓</span>
                )}
            </div>

            <h3 className="text-lg font-bold text-gray-900 text-center mb-1">{alumni.name}</h3>
            <div className="px-3 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-3">
                Class of {alumni.batch}
            </div>

            <div className="text-center w-full mb-5 space-y-1">
                <p className="text-gray-800 font-medium">{alumni.role}</p>
                <p className="text-gray-500 text-sm">{alumni.company}</p>
            </div>

            {alumni.linkedin && (
                <a
                    href={alumni.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm gap-2"
                >
                    <Linkedin size={16} />
                    <span>Connect</span>
                </a>
            )}
        </div>
    );
};
export default AlumniCard;
