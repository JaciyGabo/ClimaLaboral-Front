import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Plus, X, Edit3, Save, FileText, Building2, Users, ChevronDown, Eye, ArrowLeft } from 'lucide-react';
import { fetchEmpresas, fetchUsuarioByEmail, saveFormulario } from '../../services/formServices';

const GeneradorForms = forwardRef(({ onSaveForm }, ref) => {
  const [formulario, setFormulario] = useState({
    titulo: '',
    descripcion: '',
    empresaId: '',
    areaId: '',
  });
  const [preguntas, setPreguntas] = useState([]);
  const [editingPregunta, setEditingPregunta] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [empresas, setEmpresas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [saveError, setSaveError] = useState(null);

  // Fetch companies on mount
  useEffect(() => {
    const loadEmpresas = async () => {
      try {
        setLoading(true);
        const userData = JSON.parse(localStorage.getItem('userData'));
        if (!userData) {
          throw new Error('No se encontró userData en localStorage');
        }
        const empresasData = await fetchEmpresas(userData);
        setEmpresas(empresasData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadEmpresas();
  }, []);

  const resetForm = () => {
    console.log('Restableciendo formulario');
    setFormulario({
      titulo: '',
      descripcion: '',
      empresaId: '',
      areaId: '',
    });
    setPreguntas([]);
    setEditingPregunta(null);
    setIsSaving(false);
    setShowPreview(false);
    setSaveError(null);
  };

  useImperativeHandle(ref, () => ({
    resetForm,
  }));

  const updateFormulario = (field, value) => {
    console.log(`Actualizando formulario: ${field} = ${value}`);
    setFormulario((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'empresaId') {
        updated.areaId = '';
      }
      return updated;
    });
  };

  const addPregunta = () => {
    const newPregunta = {
      id: Date.now(),
      texto: '',
      tipo: 'texto',
      requerida: false,
      opciones: [],
    };
    setPreguntas([...preguntas, newPregunta]);
    setEditingPregunta(newPregunta.id);
  };

  const updatePregunta = (id, field, value) => {
    setPreguntas(preguntas.map((pregunta) =>
      pregunta.id === id ? { ...pregunta, [field]: value } : pregunta
    ));
  };

  const removePregunta = (id) => {
    setPreguntas(preguntas.filter((pregunta) => pregunta.id !== id));
    if (editingPregunta === id) {
      setEditingPregunta(null);
    }
  };

  const addOpcion = (preguntaId) => {
    const pregunta = preguntas.find((p) => p.id === preguntaId);
    const nuevasOpciones = [...(pregunta.opciones || []), `Opción ${(pregunta.opciones?.length || 0) + 1}`];
    updatePregunta(preguntaId, 'opciones', nuevasOpciones);
  };

  const updateOpcion = (preguntaId, index, value) => {
    const pregunta = preguntas.find((p) => p.id === preguntaId);
    const nuevasOpciones = [...(pregunta.opciones || [])];
    nuevasOpciones[index] = value;
    updatePregunta(preguntaId, 'opciones', nuevasOpciones);
  };

  const removeOpcion = (preguntaId, index) => {
    const pregunta = preguntas.find((p) => p.id === preguntaId);
    const nuevasOpciones = (pregunta.opciones || []).filter((_, i) => i !== index);
    updatePregunta(preguntaId, 'opciones', nuevasOpciones);
  };

  const handleShowPreview = () => {
    if (!formulario.titulo.trim() || !formulario.empresaId || !formulario.areaId || preguntas.length === 0) {
      setSaveError('Por favor, completa todos los campos requeridos y agrega al menos una pregunta');
      return;
    }
    setSaveError(null);
    setShowPreview(true);
  };

  const handleConfirmForm = async () => {
    try {
      setIsSaving(true);
      console.log('Iniciando handleConfirmForm, formulario:', formulario);

      const userData = JSON.parse(localStorage.getItem('userData'));
      if (!userData || !userData.id_usuario) {
        throw new Error('Usuario no autenticado. Por favor, inicia sesión.');
      }

      // Obtener datos de la empresa
      const empresa = empresas.find((e) => e.id_empresa.toString() === formulario.empresaId);
      if (!empresa) {
        throw new Error('Empresa no encontrada para empresaId: ' + formulario.empresaId);
      }
      console.log('Empresa seleccionada:', empresa);

      // Verificar email_lider
      if (!empresa.email_lider) {
        throw new Error('La empresa seleccionada no tiene un email_lider definido');
      }

      // Obtener id_usuario_lider
      const liderData = await fetchUsuarioByEmail(empresa.email_lider, userData);
      const id_usuario_lider = liderData.id_usuario;
      if (!id_usuario_lider) {
        throw new Error(`No se encontró un usuario con el email "${empresa.email_lider}"`);
      }
      console.log('id_usuario_lider:', id_usuario_lider);

      // Obtener areaNombre
      const area = empresa.areas.find((a) => a.id_area.toString() === formulario.areaId);
      if (!area) {
        throw new Error('Área no encontrada para areaId: ' + formulario.areaId);
      }
      console.log('Área seleccionada:', area);

      // Preparar datos para la API
      const datosParaAPI = {
        formulario: {
          titulo: formulario.titulo,
          descripcion: formulario.descripcion,
          id_usuario_creador: userData.id_usuario,
        },
        preguntas: preguntas.map((p, index) => ({
          texto: p.texto,
          tipo: p.tipo,
          opciones: p.opciones,
          requerida: p.requerida,
          orden: index + 1,
        })),
        envio: {
          id_area: formulario.areaId,
          id_usuario_lider,
          metodo_envio: 'email',
        },
      };

      const savedForm = await saveFormulario(datosParaAPI);

      // Preparar datos para onSaveForm
      const formData = {
        formulario: {
          id: savedForm.id_formulario,
          titulo: savedForm.titulo,
          descripcion: savedForm.descripcion,
          empresaId: formulario.empresaId,
          areaId: formulario.areaId,
          empresaNombre: empresa.nombre,
          areaNombre: area.nombre,
        },
        preguntas: savedForm.preguntas.map((p, index) => ({
          id: p.id_pregunta,
          texto: p.texto_pregunta,
          tipo: p.tipo_respuesta,
          requerida: p.requerida,
          opciones: p.opciones ? JSON.parse(p.opciones) : null,
          orden: index + 1,
        })),
      };

      console.log('Enviando a onSaveForm:', formData);
      onSaveForm(formData);

      // Resetear formulario y cerrar vista previa
      resetForm();
    } catch (err) {
      console.error('Error en handleConfirmForm:', err);
      setSaveError('Error: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const closePreview = () => {
    setShowPreview(false);
    setSaveError(null);
  };

  const getEmpresaSeleccionada = () => {
    return empresas.find((empresa) => empresa.id_empresa.toString() === formulario.empresaId) || null;
  };

  const getAreasDisponibles = () => {
    const empresa = getEmpresaSeleccionada();
    return empresa ? empresa.areas : [];
  };

  const getAreaSeleccionada = () => {
    return getAreasDisponibles().find((area) => area.id_area.toString() === formulario.areaId) || null;
  };

  const renderPreguntaEditor = (pregunta) => {
    if (editingPregunta !== pregunta.id) {
      return (
        <div className="p-4 rounded-xl bg-white/20 shadow-md border-l-4 border-orange-500 backdrop-blur-sm">
          <div className="flex justify-between items-center">
            <div className="flex-1">
              <h3 className="font-medium text-white mb-1">
                {pregunta.texto || 'Pregunta sin texto'}
              </h3>
              <div className="flex items-center gap-4 text-sm text-white/70">
                <span className="bg-white/20 px-2 py-1 rounded">
                  {pregunta.tipo === 'texto' && 'Texto libre'}
                  {pregunta.tipo === 'si_no' && 'Sí / No'}
                  {pregunta.tipo === 'opcion_multiple' && 'Opción múltiple'}
                  {pregunta.tipo === 'checkbox' && 'Casillas de verificación'}
                  {pregunta.tipo === 'escala' && 'Escala numérica'}
                </span>
                {pregunta.requerida && (
                  <span className="text-red-300">Requerida</span>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setEditingPregunta(pregunta.id)}
                className="p-2 !bg-white text-blue-300 hover:!bg-blue-200 !rounded-full transition-colors"
              >
                <Edit3 size={20} strokeWidth={3} />
              </button>
              <button
                onClick={() => removePregunta(pregunta.id)}
                className="p-2 !bg-white text-red-300 hover:!bg-red-200 !rounded-full transition-colors"
              >
                <X size={20} strokeWidth={4} />
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="p-6 rounded-xl bg-white/10 shadow-lg border-l-4 border-[#FEB703] backdrop-blur-lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Texto de la pregunta *
            </label>
            <input
              type="text"
              value={pregunta.texto}
              onChange={(e) => updatePregunta(pregunta.id, 'texto', e.target.value)}
              placeholder="Escribe tu pregunta aquí..."
              className="w-full p-3 rounded-xl bg-white text-gray-800 border-2 border-[#FEB703] focus:border-[#FB8600] focus:outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Tipo de pregunta
              </label>
              <div className="relative">
                <select
                  value={pregunta.tipo}
                  onChange={(e) => updatePregunta(pregunta.id, 'tipo', e.target.value)}
                  className="w-full p-3 rounded-xl bg-white text-gray-800 border-2 border-[#FEB703] focus:border-[#FB8600] focus:outline-none transition-colors appearance-none pr-10"
                >
                  <option value="texto">Preguntas abiertas</option>
                  <option value="si_no">Preguntas cerradas (Sí/No)</option>
                  <option value="opcion_multiple">Opción múltiple</option>
                  <option value="escala">Escala numérica (1-10)</option>
                  <option value="checkbox">Casillas de verificación</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 pointer-events-none" size={20} />
              </div>
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-3 text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={pregunta.requerida}
                  onChange={(e) => updatePregunta(pregunta.id, 'requerida', e.target.checked)}
                  className="w-5 h-5 appearance-none bg-white border border-blue-900 rounded-sm checked:bg-white checked:border-[#FEB703] checked:before:content-['✔'] checked:before:text-[#FEB703] checked:before:text-xs checked:before:block checked:before:text-center checked:before:leading-5"
                />

                <span className="text-sm font-medium">Pregunta requerida</span>
              </label>
            </div>
          </div>

          {(pregunta.tipo === 'opcion_multiple' || pregunta.tipo === 'checkbox') && (
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Opciones de respuesta
              </label>
              <div className="space-y-2">
                {(pregunta.opciones || []).map((opcion, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={opcion}
                      onChange={(e) => updateOpcion(pregunta.id, index, e.target.value)}
                      placeholder={`Opción ${index + 1}`}
                      className="flex-1 p-2 rounded-lg bg-white text-gray-800 border border-gray-300 focus:border-[#FEB703] focus:outline-none"
                    />
                    <button
                      onClick={() => removeOpcion(pregunta.id, index)}
                      className="p-2 text-red-400 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => addOpcion(pregunta.id)}
                  className="flex items-center gap-2 p-2 text-[#FEB703] hover:bg-white/10 rounded-lg transition-colors"
                >
                  <Plus size={16} />
                  Agregar opción
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => setEditingPregunta(null)}
            className="px-4 py-2 !bg-white text-green-400 rounded-lg hover:!bg-green-200 transition-colors"
          >
            <Save size={18} strokeWidth={2.5} className="inline mr-1" />
            Guardar
          </button>
          <button
            onClick={() => removePregunta(pregunta.id)}
            className="px-4 py-2 !bg-white text-red-400 rounded-lg hover:!bg-red-200 transition-colors"
          >
            <X size={18} strokeWidth={4} className="inline mr-1" />
            Eliminar
          </button>
        </div>
      </div>
    );
  };

  const renderPreguntaPreview = (pregunta, index) => {
    if (!pregunta.texto.trim()) return null;

    return (
      <div key={pregunta.id} className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {index + 1}. {pregunta.texto}
          {pregunta.requerida && <span className="text-red-500 ml-1">*</span>}
        </label>

        {pregunta.tipo === 'texto' && (
          <textarea
            placeholder="Escribe tu respuesta aquí..."
            rows="3"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            disabled
          />
        )}
        {pregunta.tipo === 'si_no' && (
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={`pregunta_${pregunta.id}`}
                value="Sí"
                className="w-4 h-4 text-blue-600"
                disabled
              />
              <span className="text-gray-700">Sí</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={`pregunta_${pregunta.id}`}
                value="No"
                className="w-4 h-4 text-blue-600"
                disabled
              />
              <span className="text-gray-700">No</span>
            </label>
          </div>
        )}

        {pregunta.tipo === 'opcion_multiple' && (
          <div className="space-y-2">
            {(pregunta.opciones || []).map((opcion, optIndex) => (
              <label key={optIndex} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={`pregunta_${pregunta.id}`}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                  disabled
                />
                <span className="text-gray-700">{opcion}</span>
              </label>
            ))}
          </div>
        )}

        {pregunta.tipo === 'checkbox' && (
          <div className="space-y-2">
            {(pregunta.opciones || []).map((opcion, optIndex) => (
              <label key={optIndex} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500 rounded"
                  disabled
                />
                <span className="text-gray-700">{opcion}</span>
              </label>
            ))}
          </div>
        )}

        {pregunta.tipo === 'escala' && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">1</span>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <label key={num} className="flex flex-col items-center cursor-pointer">
                  <input
                    type="radio"
                    name={`escala_${pregunta.id}`}
                    value={num}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                    disabled
                  />
                  <span className="text-xs text-gray-500 mt-1">{num}</span>
                </label>
              ))}
            </div>
            <span className="text-sm text-gray-500">10</span>
          </div>
        )}
      </div>
    );
  };

  const renderFormPreview = () => {
    if (saveError) {
      return (
        <div className="p-6 rounded-xl shadow-lg bg-white border border-red-200">
          <div className="flex items-center gap-2 mb-6">
            <Eye size={24} className="text-red-600" />
            <h2 className="text-xl font-bold text-gray-800">Error en la Vista Previa</h2>
          </div>
          <p className="text-red-600 mb-6">{saveError}</p>
          <div className="flex justify-end gap-2">
            <button
              onClick={closePreview}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ArrowLeft size={18} className="inline mr-1" />
              Volver a Editar
            </button>
            <button
              onClick={resetForm}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Plus size={18} className="inline mr-1" />
              Crear Otro Formulario
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="p-6 rounded-xl shadow-lg bg-white border border-gray-200">
        <div className="flex items-center gap-2 mb-6">
          <Eye size={24} className="text-blue-600" />
          <h2 className="text-xl font-bold text-gray-800">Vista Previa del Formulario</h2>
        </div>

        <div className="mb-8 pb-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {formulario.titulo || 'Título del formulario'}
          </h1>
          {formulario.descripcion && (
            <p className="text-gray-600 mb-4">{formulario.descripcion}</p>
          )}
          <div className="flex gap-4 text-sm text-gray-500">
            {getEmpresaSeleccionada() && (
              <span className="flex items-center gap-1">
                <Building2 size={16} />
                {getEmpresaSeleccionada().nombre}
              </span>
            )}
            {getAreaSeleccionada() && (
              <span className="flex items-center gap-1">
                <Users size={16} />
                {getAreaSeleccionada().nombre}
              </span>
            )}
          </div>
        </div>

        <div className="space-y-6">
          {preguntas.filter((p) => p.texto.trim()).map((pregunta, index) =>
            renderPreguntaPreview(pregunta, index)
          )}

          {preguntas.filter((p) => p.texto.trim()).length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Eye size={48} className="mx-auto mb-2 opacity-50" />
              <p>No hay preguntas para mostrar</p>
            </div>
          )}
        </div>

        {preguntas.filter((p) => p.texto.trim()).length > 0 && (
          <div className="flex justify-center mt-8 pt-6 border-t border-gray-200">
            <button
              disabled
              className="px-6 py-3 !bg-blue-600 text-white rounded-lg font-semibold opacity-50 cursor-not-allowed"
            >
              Enviar Respuestas
            </button>
          </div>
        )}

        <div className="flex justify-end gap-2 mt-6">
          <button
            onClick={handleConfirmForm}
            disabled={isSaving}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving ? (
              <>
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full inline mr-1"></div>
                Guardando...
              </>
            ) : (
              <>
                <Save size={18} className="inline mr-1" />
                Confirmar Formulario
              </>
            )}
          </button>
          <button
            onClick={closePreview}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft size={18} className="inline mr-1" />
            Volver a Editar
          </button>
          <button
            onClick={resetForm}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Plus size={18} className="inline mr-1" />
            Crear Otro Formulario
          </button>
        </div>
      </div>
    );
  };

  if (loading) {
    return <div className="text-center py-8 text-white">Cargando empresas...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-400">{error}</div>;
  }

  if (showPreview) {
    return renderFormPreview();
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="p-6 rounded-xl shadow-lg bg-white/10 backdrop-blur-lg border border-white/30">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
          <FileText size={24} className='text-[#FEB703]' />
          Información del Formulario
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-white">
              Título del formulario *
            </label>
            <input
              type="text"
              value={formulario.titulo}
              onChange={(e) => updateFormulario('titulo', e.target.value)}
              placeholder="Ej: Evaluación de Desempeño, Encuesta de Satisfacción..."
              className="w-full p-3 rounded-xl bg-white text-gray-800 border-2 border-[#FEB703] focus:border-[#FB8600] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-white">
              Descripción del formulario
            </label>
            <textarea
              value={formulario.descripcion}
              onChange={(e) => updateFormulario('descripcion', e.target.value)}
              placeholder="Describe el propósito y objetivo del formulario"
              rows="3"
              className="w-full p-3 rounded-xl bg-white text-gray-800 border-2 border-[#FEB703] focus:border-[#FB8600] focus:outline-none transition-colors resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-white">
                Empresa *
              </label>
              <div className="relative">
                <select
                  value={formulario.empresaId}
                  onChange={(e) => updateFormulario('empresaId', e.target.value)}
                  className="w-full p-3 rounded-xl bg-white text-gray-800 border-2 border-[#FEB703] focus:border-[#FB8600] focus:outline-none transition-colors appearance-none pr-10"
                >
                  <option value="">Selecciona una empresa</option>
                  {empresas.map((empresa) => (
                    <option key={empresa.id_empresa} value={empresa.id_empresa}>
                      {empresa.nombre}
                    </option>
                  ))}
                </select>
                <Building2 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 pointer-events-none" size={20} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-white">
                Área *
              </label>
              <div className="relative">
                <select
                  value={formulario.areaId}
                  onChange={(e) => updateFormulario('areaId', e.target.value)}
                  disabled={!formulario.empresaId}
                  className="w-full p-3 rounded-xl bg-white text-gray-800 border-2 border-[#FEB703] focus:border-[#FB8600] focus:outline-none transition-colors appearance-none pr-10 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="">
                    {formulario.empresaId ? 'Selecciona un área' : 'Primero selecciona una empresa'}
                  </option>
                  {getAreasDisponibles().map((area) => (
                    <option key={area.id_area} value={area.id_area}>
                      {area.nombre}
                    </option>
                  ))}
                </select>
                <Users className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 pointer-events-none" size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl shadow-lg bg-white/10 backdrop-blur-lg border border-white/30">
        <div className="flex items-center justify-between p-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText size={24} strokeWidth={2} className='text-[#FEB703]' />
            Preguntas del Formulario
          </h2>
          <button
            onClick={addPregunta}
            className="flex items-center gap-2 p-3 !bg-white/10 !rounded-full hover:bg-white/20 hover:scale-105 transition-all duration-200 group text-white focus:!outline-none"
          >
            <Plus size={20} strokeWidth={4} className="group-hover:scale-110 transition-transform text-orange-400" />
          </button>
        </div>

        <div className="px-6 pb-6 space-y-4">
          {preguntas.map((pregunta, index) => (
            <div key={pregunta.id}>
              <div className="text-sm text-white/70 mb-2">Pregunta {index + 1}</div>
              {renderPreguntaEditor(pregunta)}
            </div>
          ))}

          {preguntas.length === 0 && (
            <div className="text-center py-8 text-white/70">
              <FileText size={48} className="mx-auto mb-2 opacity-50" />
              <p>No hay preguntas registradas aún.</p>
              <p className="text-sm">Agrega al menos una pregunta para continuar.</p>
            </div>
          )}
        </div>
      </div>

      <div className="p-6 rounded-xl shadow-lg bg-gradient-to-r from-blue-500 to-purple-500">
        <div className="flex items-center justify-between">
          <div className="text-white">
            <h3 className="text-lg font-semibold">¿Listo para previsualizar el formulario?</h3>
            <p className="text-white/80 text-sm">
              {formulario.titulo ? `"${formulario.titulo}"` : 'Formulario'} • {preguntas.length} pregunta{preguntas.length !== 1 ? 's' : ''}
              {getEmpresaSeleccionada() ? ` • ${getEmpresaSeleccionada().nombre}` : ''}
            </p>
          </div>
          <button
            onClick={handleShowPreview}
            disabled={
              !formulario.titulo?.trim() ||
              !formulario.empresaId ||
              !formulario.areaId ||
              preguntas.length === 0
            }
            className="flex items-center gap-2 px-6 py-3 !bg-white text-blue-600 !rounded-xl font-semibold hover:!bg-gray-100 !transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Eye size={16} />
            Vista Previa del Formulario
          </button>
        </div>
      </div>

      {(formulario.titulo?.trim() || preguntas.length > 0) && (
        <div className="p-6 rounded-xl shadow-lg bg-white border border-gray-200">
          <div className="flex items-center gap-2 mb-6">
            <Eye size={24} className="text-blue-600" />
            <h2 className="text-xl font-bold text-gray-800">Vista Previa del Formulario</h2>
          </div>

          <div className="mb-8 pb-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {formulario.titulo || 'Título del formulario'}
            </h1>
            {formulario.descripcion && (
              <p className="text-gray-600 mb-4">{formulario.descripcion}</p>
            )}
            <div className="flex gap-4 text-sm text-gray-500">
              {getEmpresaSeleccionada() && (
                <span className="flex items-center gap-1">
                  <Building2 size={16} />
                  {getEmpresaSeleccionada().nombre}
                </span>
              )}
              {getAreaSeleccionada() && (
                <span className="flex items-center gap-1">
                  <Users size={16} />
                  {getAreaSeleccionada().nombre}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-6">
            {preguntas.filter((p) => p.texto.trim()).map((pregunta, index) =>
              renderPreguntaPreview(pregunta, index)
            )}

            {preguntas.filter((p) => p.texto.trim()).length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <Eye size={48} className="mx-auto mb-2 opacity-50" />
                <p>Las preguntas aparecerán aquí cuando las agregues</p>
              </div>
            )}
          </div>

          {preguntas.filter((p) => p.texto.trim()).length > 0 && (
            <div className="flex justify-center mt-8 pt-6 border-t border-gray-200">
              <button
                disabled
                className="px-6 py-3 !bg-blue-600 text-white rounded-lg font-semibold opacity-50 cursor-not-allowed"
              >
                Enviar Respuestas
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
});

export default GeneradorForms;