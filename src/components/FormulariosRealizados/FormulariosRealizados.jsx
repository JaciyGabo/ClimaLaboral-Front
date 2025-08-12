import React, { useState } from 'react';
import { FileText, Trash2, Eye, Calendar, Hash, ChevronDown, ChevronUp, Copy, CheckCircle } from 'lucide-react';

const FormulariosRealizados = ({ forms, onDeleteForm, onCopyQuestions }) => {
    const [expandedForm, setExpandedForm] = useState(null);
    const [copiedFormId, setCopiedFormId] = useState(null);

    const toggleExpanded = (formId) => {
        setExpandedForm(expandedForm === formId ? null : formId);
    };

    const getQuestionTypeLabel = (type) => {
        const types = {
            'open': 'Abierta',
            'closed': 'Sí/No',
            'multiple': 'Múltiple',
            'rating': 'Escala (1-5)'
        };
        return types[type] || type;
    };

    const handleCopyQuestions = (form) => {
        // Convertir las preguntas del formato guardado al formato del GeneradorForms
        const preguntasParaCopiar = form.questions.map((question, index) => ({
            id: Date.now() + index + Math.random(), // Nuevo ID único
            texto: question.title,
            tipo: mapTypeToGeneradorFormat(question.type),
            requerida: question.required || false,
            opciones: question.options || [],
            // Agregar las nuevas propiedades de escala
            etiquetaMinima: question.etiquetaMinima || 'Nunca',
            etiquetaMaxima: question.etiquetaMaxima || 'Siempre'
        }));

        // También copiamos información básica del formulario
        const formularioInfo = {
            titulo: `Copia de ${form.title}`,
            descripcion: form.descripcion || '',
            empresaId: form.empresaId || '',
            areaId: form.areaId || ''
        };

        // Llamar la función del componente padre
        onCopyQuestions({
            formulario: formularioInfo,
            preguntas: preguntasParaCopiar
        });

        // Mostrar feedback visual
        setCopiedFormId(form.id);
        setTimeout(() => setCopiedFormId(null), 2000);
    };

    // Mapear tipos de pregunta del formato guardado al formato del GeneradorForms
    const mapTypeToGeneradorFormat = (type) => {
        const typeMap = {
            'open': 'texto',
            'closed': 'si_no',
            'multiple': 'opcion_multiple',
            'rating': 'escala'
        };
        return typeMap[type] || 'texto';
    };

    if (forms.length === 0) {
        return (
            <div className="text-center py-12">
                <FileText size={90} strokeWidth={2} className="mx-auto text-orange-400 mb-4" />
                <p className="text-white/70 text-lg mb-2">No hay formularios guardados</p>
                <p className="text-white/50 text-sm">Los formularios que guardes aparecerán aquí</p>
            </div>
        );
    }

    return (
        <div className="space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto">
            {forms.map((form) => (
                <div key={form.id} className="backdrop-blur-sm rounded-2xl border border-white/30 overflow-hidden transition-all duration-300 hover:bg-black/30">
                    <div className="p-5">
           
                        <div className="flex !items-right justify-end mb-3">

                            <div className="flex items-center gap-2 ml-2">
                                <button
                                    onClick={() => handleCopyQuestions(form)}
                                    className={`p-2 !bg-white !rounded-full !transition-all duration-200 ${copiedFormId === form.id
                                            ? 'text-green-400 !bg-green-500/20 border border-green-500/30'
                                            : 'text-blue-400 hover:text-blue-600'
                                        }`}
                                    title="Copiar preguntas al generador"
                                >
                                    {copiedFormId === form.id ? (
                                        <CheckCircle size={20} strokeWidth={2.5} />
                                    ) : (
                                        <Copy size={20} strokeWidth={2.5} />
                                    )}
                                </button>
                                <button
                                    onClick={() => toggleExpanded(form.id)}
                                    className="text-cyan-400 hover:text-cyan-600 hover:bg-white/20 !rounded-full !transition-colors"
                                    title="Ver detalles"
                                >
                                    {expandedForm === form.id ?
                                        <ChevronUp size={24} strokeWidth={3} /> :
                                        <ChevronDown size={24} strokeWidth={3} />
                                    }
                                </button>
                                <button
                                    onClick={() => onDeleteForm(form.id)}
                                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-500/20 !rounded-full !transition-colors"
                                    title="Eliminar formulario"
                                >
                                    <Trash2 size={20} strokeWidth={2.5} />
                                </button>
                            </div>
                        </div>
                        <h3 className="text-white font-semibold text-lg truncate mb-1">
                            {form.title}
                        </h3>
                        <div className="flex items-center gap-3 text-white/70 text-sm mb-3">
                            <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>{form.createdAt}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Hash className="h-4 w-4" />
                                <span>{form.totalQuestions} preguntas</span>
                            </div>
                        </div>

                        {/* Barra de progreso visual */}
                        <div className="flex gap-1 mb-3">
                            {Array.from({ length: Math.min(form.totalQuestions, 10) }, (_, i) => (
                                <div
                                    key={i}
                                    className="h-1 flex-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
                                />
                            ))}
                            {form.totalQuestions > 10 && (
                                <span className="text-white/60 text-xs ml-2">+{form.totalQuestions - 10}</span>
                            )}
                        </div>

                        {/* Estado del formulario */}
                        <div className="flex items-center justify-between">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-300 border border-green-500/30">
                                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                                Guardado
                            </span>
                            {copiedFormId === form.id && (
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30 animate-pulse">
                                    <CheckCircle size={12} className="mr-1" />
                                    Copiado
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Panel expandido con detalles */}
                    {expandedForm === form.id && (
                        <div className="border-t border-white/20 bg-white/10 p-4">
                            <div className="space-y-4">
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="text-white font-medium flex items-center gap-2">
                                            <Eye className="h-4 w-4" />
                                            Preguntas del formulario ({form.totalQuestions})
                                        </h4>
                                        <button
                                            onClick={() => handleCopyQuestions(form)}
                                            className={`px-3 py-1 !rounded-lg text-xs font-medium !transition-all duration-200 ${copiedFormId === form.id
                                                    ? '!bg-green-500/20 text-green-300 border border-green-500/30'
                                                    : '!bg-blue-500/20 text-blue-300 border border-blue-500/30 hover:!bg-blue-500/30'
                                                }`}
                                        >
                                            {copiedFormId === form.id ? (
                                                <>
                                                    <CheckCircle size={12} className="inline mr-1" />
                                                    Copiado
                                                </>
                                            ) : (
                                                <>
                                                    <Copy size={12} className="inline mr-1" />
                                                    Copiar preguntas
                                                </>
                                            )}
                                        </button>
                                    </div>
                                    <div className="space-y-3 max-h-60 overflow-y-auto">
                                        {form.questions.map((question, index) => (
                                            <div key={question.id} className="bg-white/10 rounded-lg p-3 border border-white/20">
                                                <div className="flex items-start gap-3">
                                                    <span className="flex-shrink-0 w-6 h-6 bg-blue-500/30 text-blue-200 rounded-full flex items-center justify-center text-xs font-medium">
                                                        {index + 1}
                                                    </span>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-white text-sm font-medium mb-1 leading-relaxed">
                                                            {question.title || 'Pregunta sin título'}
                                                            {question.required && <span className="text-red-300 ml-1">*</span>}
                                                        </p>
                                                        <div className="flex items-center gap-2 flex-wrap">
                                                            <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-500/20 text-blue-200 border border-blue-500/30">
                                                                {getQuestionTypeLabel(question.type)}
                                                            </span>
                                                            {question.type === 'multiple' && question.options && (
                                                                <span className="text-white/60 text-xs">
                                                                    {question.options.length} opciones
                                                                </span>
                                                            )}
                                                            {question.type === 'rating' && question.etiquetaMinima && question.etiquetaMaxima && (
                                                                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-purple-500/20 text-purple-200 border border-purple-500/30">
                                                                    1={question.etiquetaMinima} • 5={question.etiquetaMaxima}
                                                                </span>
                                                            )}
                                                        </div>
                                                        {question.options && question.options.length > 0 && (
                                                            <div className="mt-2 text-xs text-white/60">
                                                                <span className="font-medium">Opciones:</span> {question.options.join(', ')}
                                                            </div>
                                                        )}
                                                        
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Estadísticas adicionales */}
                                <div className="border-t border-white/20 pt-4">
                                    <div className="grid grid-cols-4 gap-2 text-center">
                                        <div className="bg-white/10 rounded-lg p-2 border border-white/20">
                                            <div className="text-base font-bold text-white">{form.totalQuestions}</div>
                                            <div className="text-xs text-white/70">Preguntas</div>
                                        </div>
                                        <div className="bg-white/10 rounded-lg p-2 border border-white/20">
                                            <div className="text-base font-bold text-green-400">
                                                {form.questions.filter(q => q.required).length}
                                            </div>
                                            <div className="text-xs text-white/70">Obligatorias</div>
                                        </div>
                                        <div className="bg-white/10 rounded-lg p-2 border border-white/20">
                                            <div className="text-base font-bold text-purple-400">
                                                {form.questions.filter(q => q.options && q.options.length > 0).length}
                                            </div>
                                            <div className="text-xs text-white/70">Con opciones</div>
                                        </div>
                                        <div className="bg-white/10 rounded-lg p-2 border border-white/20">
                                            <div className="text-base font-bold text-cyan-400">
                                                {form.questions.filter(q => q.type === 'rating').length}
                                            </div>
                                            <div className="text-xs text-white/70">Escalas</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default FormulariosRealizados;