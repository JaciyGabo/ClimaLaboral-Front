import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

// Obtener empresas
export const fetchEmpresas = async (userData) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/empresas`, {
      headers: {
        'user-data': JSON.stringify(userData),
      },
    });
    console.log('Empresas cargadas:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error al cargar empresas:', error);
    throw new Error('Error al cargar las empresas: ' + error.message);
  }
};

// Obtener usuario por email
export const fetchUsuarioByEmail = async (email, userData) => {
  try {
    console.log('Email líder:', email);
    const response = await axios.get(`${API_BASE_URL}/usuarios/email/${email}`, {
      headers: {
        'user-data': JSON.stringify(userData),
      },
    });
    console.log('Respuesta de líder:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error al obtener usuario por email:', error);
    throw new Error(`No se encontró un usuario con el email "${email}"`);
  }
};

// Guardar formulario
export const saveFormulario = async (datosParaAPI) => {
  try {
    console.log('Enviando a POST /api/formularios:', datosParaAPI);
    const response = await fetch(`${API_BASE_URL}/formularios`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datosParaAPI),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Error al guardar el formulario');
    }

    const savedForm = await response.json();
    console.log('Formulario guardado:', savedForm);
    return savedForm;
  } catch (error) {
    console.error('Error al guardar formulario:', error);
    throw error;
  }
};