import React, { useState, useRef, useEffect } from 'react';
import GeneradorForms from '../GeneradorForms/GeneradorForms';
import FormulariosRealizados from '../FormulariosRealizados/FormulariosRealizados';

const CuestionarioAdmin = () => {
  const [savedForms, setSavedForms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const generadorRef = useRef();

  useEffect(() => {
    const fetchFormularios = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('http://localhost:3000/api/formularios');
        if (!response.ok) {
          throw new Error('Error al cargar los formularios');
        }
        const formularios = await response.json();
        console.log('Respuesta de GET /api/formularios:', formularios);
        const mappedForms = formularios.map(form => ({
          id: form.id_formulario,
          title: form.titulo,
          descripcion: form.descripcion,
          createdAt: new Date(form.fecha_creacion).toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          }),
          totalQuestions: form.preguntas?.length || 0,
          questions: form.preguntas?.map(p => ({
            id: p.id_pregunta,
            title: p.texto_pregunta,
            type: mapQuestionType(p.tipo_respuesta),
            required: p.requerida,
            options: p.opciones ? JSON.parse(p.opciones) : null,
          })) || [],
          empresaId: form.envios?.[0]?.area?.id_empresa || null,
          empresaNombre: form.envios?.[0]?.area?.empresa?.nombre || 'No especificada',
          areaId: form.envios?.[0]?.id_area || null,
          areaNombre: form.envios?.[0]?.area?.nombre || 'No especificada',
        }));
        console.log('Formularios mapeados:', mappedForms);
        setSavedForms(mappedForms);
      } catch (err) {
        console.error('Error al cargar formularios:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFormularios();
  }, []);

  const handleSaveForm = async (formData) => {
    try {
      console.log('handleSaveForm recibido:', formData);
      const userData = JSON.parse(localStorage.getItem('userData'));
      if (!userData || !userData.id_usuario) {
        throw new Error('Usuario no autenticado. Por favor, inicia sesión.');
      }

      const newForm = {
        id: formData.formulario.id,
        title: formData.formulario.titulo,
        descripcion: formData.formulario.descripcion,
        createdAt: new Date().toLocaleDateString('es-ES', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        totalQuestions: formData.preguntas?.length || 0,
        questions: formData.preguntas?.map(p => ({
          id: p.id,
          title: p.texto,
          type: mapQuestionType(p.tipo),
          required: p.requerida,
          options: p.opciones,
        })) || [],
        empresaId: formData.formulario.empresaId,
        empresaNombre: formData.formulario.empresaNombre || 'No especificada',
        areaId: formData.formulario.areaId,
        areaNombre: formData.formulario.areaNombre || 'No especificada',
      };

      console.log('Nuevo formulario para savedForms:', newForm);
      setSavedForms(prev => [newForm, ...prev]);
      setError(null);
      setTimeout(() => {
        console.log('Llamando resetForm');
        generadorRef.current.resetForm();
      }, 1000);
    } catch (err) {
      console.error('Error en handleSaveForm:', err);
      setError(err.message);
    }
  };

  const mapToBackendType = (tipo) => {
    const typeMap = {
      texto: 'texto',
      si_no: 'si_no',
      opcion_multiple: 'opcion_multiple',
      escala: 'escala',
      checkbox: 'checkbox',
    };
    return typeMap[tipo] || 'texto';
  };

  const mapQuestionType = (tipo) => {
    const typeMap = {
      texto: 'open',
      si_no: 'closed',
      opcion_multiple: 'multiple',
      escala: 'rating',
      checkbox: 'checkbox',
    };
    return typeMap[tipo] || 'open';
  };

  const handleDeleteForm = async (formId) => {
    const confirmDelete = window.confirm('¿Estás seguro de que deseas eliminar este formulario?');
    if (confirmDelete) {
      try {
        const userData = JSON.parse(localStorage.getItem('userData'));
        if (!userData || !userData.id_usuario) {
          throw new Error('Usuario no autenticado. Por favor, inicia sesión.');
        }

        const response = await fetch(`http://localhost:3000/api/formularios/${formId}`, {
          method: 'DELETE',
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Error al eliminar el formulario');
        }

        setSavedForms(prev => prev.filter(form => form.id !== formId));
        setError(null);
      } catch (err) {
        console.error('Error al eliminar formulario:', err);
        setError(err.message);
      }
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-t from-cyan-200 to-white">
      <div className="flex flex-col lg:flex-row gap-6 p-4 lg:p-6">
        <div className="w-full lg:flex-1 order-1 lg:order-2">
          <div className="bg-[#219EBC] backdrop-blur-lg rounded-3xl p-6 lg:p-8 shadow-2xl border border-white/20">
            <h1 className="text-2xl lg:text-3xl font-bold text-center mb-6 lg:mb-8 text-white">
              Generador de formularios
            </h1>
            <GeneradorForms ref={generadorRef} onSaveForm={handleSaveForm} />
          </div>
        </div>
        <div className="w-full lg:w-120 order-2 lg:order-1">
          <div className="bg-[#219EBC] backdrop-blur-lg rounded-3xl p-6 lg:p-8 shadow-2xl border border-white/20 sticky top-6">
            <h1 className="text-xl lg:text-2xl font-bold text-center mb-6 text-white">
              Formularios Realizados ({savedForms.length})
            </h1>
            {isLoading ? (
              <div className="text-center py-12 text-white">Cargando formularios...</div>
            ) : error ? (
              <div className="text-center py-12 text-red-400">{error}</div>
            ) : (
              <FormulariosRealizados forms={savedForms} onDeleteForm={handleDeleteForm} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CuestionarioAdmin;