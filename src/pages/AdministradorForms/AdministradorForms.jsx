import Navbar from '../../components/Navbar/Navbar';
import CuestionarioAdmin from '../../components/CuestionarioAdmin/CuestionarioAdmin';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Administrador = () => {
  const navigate = useNavigate();

  // Verificar si el usuario está autenticado
  useEffect(() => {
    if (!localStorage.getItem('userData')) {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userData');
    navigate('/login');
  };

  return (
    <div>
      <Navbar onLogout={handleLogout} />
      <div className="w-screen min-h-screen bg-white pt-10 mt-16">
        <CuestionarioAdmin />
      </div>
    </div>
  );
};

export default Administrador;