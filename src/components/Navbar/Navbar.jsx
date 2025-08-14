import { LogOut, User2 } from 'lucide-react';
import ClimaLab from '../../assets/ClimaLabIma.png';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ onLogout }) {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate('/profile');
  };

  const handleLogout = () => {
    localStorage.removeItem('userData');
    navigate('/login');
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <header className="bg-[#023047] text-white py-3 px-4 sm:px-9 flex items-center justify-between shadow fixed top-0 left-0 w-full z-[100]">
      {/* Logo */}
      <div className="flex items-center justify-center bg-white rounded-full w-15 h-15 p-2 ms-10">
        <img src={ClimaLab} alt="Logo" className="h-full w-full object-contain rounded-full" />
      </div>

      {/* Botones de acción - Desktop */}
      <div className="flex">
        <button
          className="md:flex items-center space-x-1 !bg-transparent hover:border !rounded-full hover:shadow-lg"
          onClick={handleProfileClick}
          aria-label="Perfil de usuario"
        >
          <User2 size={25} strokeWidth={3} className="text-white" />
        </button>
        <button
          className="md:flex items-center space-x-1 !bg-transparent hover:border !rounded-full hover:shadow-lg"
          onClick={handleLogout}
          aria-label="Cerrar sesión"
        >
          <LogOut size={25} strokeWidth={3} className="text-orange-600" />
        </button>
      </div>
    </header>
  );
}