// =====================================================
// MÓDULO 1 — Introducción a las BPM y Marco Normativo
// =====================================================
// Para crear un nuevo módulo: copia esta carpeta completa
// y edita SOLO este archivo config.js
// =====================================================

const MODULO = {
  numero: 1,
  nombre: "Introducción a las BPM y Marco Normativo",
  subtitulo: "Resolución 2674 de 2013",
  duracion: "1 hora",
  modalidad: "Virtual en vivo",
  emoji: "📋",

  // Colores del tema (para diferenciar visualmente cada módulo)
  colores: {
    pretest: {
      primario: "#0f172a",      // slate-900
      acento: "#10b981",        // emerald-500
      fondo: "#f0fdf4",         // emerald-50
      badge: "Fase Inicial"
    },
    postest: {
      primario: "#1e3a8a",      // blue-900
      acento: "#60a5fa",        // blue-400
      fondo: "#eff6ff",         // blue-50
      badge: "Fase Final"
    }
  },

  // Criterios de aprobación
  aprobacion: {
    minPuntos: 3,       // mínimo para aprobar (de 5)
    niveles: [
      { desde: 4, label: "Nivel Base: Alto", color: "emerald", recomendacion: "Llega con buenas bases teóricas. Aprovechará el taller para afianzar conceptos." },
      { desde: 3, label: "Nivel Base: Medio", color: "amber", recomendacion: "Presenta brechas en conceptos operativos críticos. Requiere máxima atención en la capacitación." },
      { desde: 0, label: "Nivel Base: Crítico", color: "rose", recomendacion: "Desconocimiento grave de la Res. 2674. Alto riesgo de cometer fallas operativas." }
    ]
  },

  // ─────────────────────────────────────────────────
  // PREGUNTAS DEL PRE-TEST (diagnóstico inicial)
  // ─────────────────────────────────────────────────
  preguntas: {
    pretest: [
      {
        id: "M1-PRE-1",
        categoria: "Estado de Salud / Capítulo III Art. 11",
        enunciado: "Durante el ingreso al turno en un servicio de alimentación, un manipulador manifiesta tener un cuadro leve de diarrea, pero afirma sentirse bien para trabajar. Según la norma, ¿cuál es el procedimiento obligatorio?",
        opciones: [
          { id: "A", texto: "Permitirle trabajar exigiendo únicamente el uso de doble tapabocas." },
          { id: "B", texto: "Retirarlo de la zona de manipulación directa y remitirlo a examen médico.", correcta: true },
          { id: "C", texto: "Exigirle lavarse las manos cada 15 minutos." },
          { id: "D", texto: "Permitirle operar si el establecimiento tiene concepto sanitario favorable." }
        ],
        explicacion: "Res. 2674/2013 Art. 11: Personal con enfermedades de transmisión por alimentos (ej. diarrea) debe ser apartado de la manipulación directa."
      },
      {
        id: "M1-PRE-2",
        categoria: "Prevención de Contaminación Cruzada",
        enunciado: "En el almacenamiento refrigerado, observas cajas de pollo crudo en el estante superior, justo encima de bandejas con queso fresco. ¿Qué principio técnico se vulnera?",
        opciones: [
          { id: "A", texto: "Rotación de inventarios PEPS." },
          { id: "B", texto: "Prevención de contaminación biológica por goteo o lixiviados.", correcta: true },
          { id: "C", texto: "Control de humedad relativa." },
          { id: "D", texto: "Diseño sanitario de las estanterías." }
        ],
        explicacion: "Los crudos deben ubicarse en estantes inferiores y los listos para consumo arriba para evitar contaminación por goteo."
      },
      {
        id: "M1-PRE-3",
        categoria: "Higiene Personal",
        enunciado: "Un operario asegura que usar gel antibacterial elimina la necesidad de lavarse las manos con agua y jabón antes del proceso. Esta afirmación es:",
        opciones: [
          { id: "A", texto: "Verdadera, el alcohol es más efectivo que el jabón." },
          { id: "B", texto: "Falsa, el gel no sustituye la remoción mecánica con agua y jabón.", correcta: true },
          { id: "C", texto: "Verdadera, si no hay suciedad visible." },
          { id: "D", texto: "Falsa, solo aplica a carnes crudas." }
        ],
        explicacion: "El lavado mecánico remueve materia orgánica. El gel sobre manos sucias se inactiva y pierde su efecto."
      },
      {
        id: "M1-PRE-4",
        categoria: "Dotación y Uniforme",
        enunciado: "¿Cuál vestimenta cumple estrictamente con los requisitos sanitarios?",
        opciones: [
          { id: "A", texto: "Uniforme oscuro con botones." },
          { id: "B", texto: "Uso de argollas bajo guantes." },
          { id: "C", texto: "Color claro, cierres o broches, sin bolsillos superiores, calzado cerrado.", correcta: true },
          { id: "D", texto: "Tapabocas cubriendo solo la boca." }
        ],
        explicacion: "La norma prohíbe botones y bolsillos superiores por el riesgo de caída de objetos físicos al alimento."
      },
      {
        id: "M1-PRE-5",
        categoria: "Saneamiento Básico",
        enunciado: "¿Cuál es la diferencia entre limpiar y desinfectar?",
        opciones: [
          { id: "A", texto: "Son términos idénticos." },
          { id: "B", texto: "Limpiar reduce carga microbiana, desinfectar quita grasa." },
          { id: "C", texto: "Limpiar es remoción mecánica de suciedad; desinfectar es reducción de microorganismos.", correcta: true },
          { id: "D", texto: "Limpiar es para pisos, desinfectar para mesones." }
        ],
        explicacion: "La limpieza remueve materia orgánica e inorgánica. La desinfección reduce los microorganismos a niveles seguros."
      }
    ],

    // ─────────────────────────────────────────────────
    // PREGUNTAS DEL POST-TEST (certificación final)
    // ─────────────────────────────────────────────────
    postest: [
      {
        id: "M1-POST-1",
        categoria: "Escudo Físico / Diseño Sanitario",
        enunciado: "Según la 'Arquitectura de la Inocuidad', ¿cuál es el propósito de contar con uniones redondeadas (en media caña) entre el piso y la pared?",
        opciones: [
          { id: "A", texto: "Mejorar la estética visual de las áreas húmedas." },
          { id: "B", texto: "Evitar la acumulación de suciedad y facilitar la limpieza.", correcta: true },
          { id: "C", texto: "Reducir los costos de mantenimiento de la planta." },
          { id: "D", texto: "Permitir el anclaje seguro de equipos industriales." }
        ],
        explicacion: "Las curvas sanitarias (media caña) evitan ángulos rectos (puntos muertos) donde se acumula materia orgánica, impidiendo nichos microbianos."
      },
      {
        id: "M1-POST-2",
        categoria: "Escudo Conductual / Prácticas de Higiene",
        enunciado: "¿Por qué el uniforme del manipulador NO debe tener botones ni bolsillos superiores?",
        opciones: [
          { id: "A", texto: "Para evitar riesgos de contaminación física por caída de objetos en el alimento.", correcta: true },
          { id: "B", texto: "Para facilitar el proceso de lavado industrial del uniforme." },
          { id: "C", texto: "Para reducir el calor corporal durante los procesos." },
          { id: "D", texto: "La norma sí permite bolsillos si tienen cremalleras metálicas." }
        ],
        explicacion: "Un botón desprendido o un objeto que caiga del bolsillo es un Peligro Físico inminente en la cadena de producción."
      },
      {
        id: "M1-POST-3",
        categoria: "Los 4 Pilares del Saneamiento (POES)",
        enunciado: "Técnicamente, ¿cuál es la diferencia entre limpiar y desinfectar en los POES?",
        opciones: [
          { id: "A", texto: "Son sinónimos; ambos usan jabón desengrasante." },
          { id: "B", texto: "Limpiar mata bacterias, desinfectar quita grasa." },
          { id: "C", texto: "Limpiar remueve suciedad mecánicamente; desinfectar reduce microorganismos a nivel seguro.", correcta: true },
          { id: "D", texto: "Limpiar es para pisos, desinfectar es para aire." }
        ],
        explicacion: "Limpiar (quitar tierra/grasa visible) SIEMPRE debe hacerse antes de desinfectar, ya que la grasa inactiva los desinfectantes."
      },
      {
        id: "M1-POST-4",
        categoria: "Escudo Operativo / Controles Críticos",
        enunciado: "En un comedor (PAE) se exige un 'Flujo Lógico' sin retrocesos. ¿Cuál es el objetivo principal?",
        opciones: [
          { id: "A", texto: "Aumentar la velocidad de emplatado de raciones." },
          { id: "B", texto: "Prevenir la Contaminación Cruzada separando zonas crudas de las servidas.", correcta: true },
          { id: "C", texto: "Reducir el consumo de servicios públicos." },
          { id: "D", texto: "Evitar que los inspectores estorben en el área." }
        ],
        explicacion: "El flujo lógico 'hacia adelante' evita que alimentos con alta carga bacteriana (crudos) crucen caminos con alimentos ya desinfectados o cocidos."
      },
      {
        id: "M1-POST-5",
        categoria: "Síntesis: El Triángulo de la Inocuidad",
        enunciado: "El modelo indica que la Inocuidad exige los escudos Físico, Operativo y Conductual. ¿Qué pasa si falla uno (ej. no se lavan las manos)?",
        opciones: [
          { id: "A", texto: "Se rompe el triángulo y el alimento deja de ser inocuo, pues todo el sistema está conectado.", correcta: true },
          { id: "B", texto: "Los otros dos escudos compensan la falla y el producto es seguro." },
          { id: "C", texto: "Solo afecta la calidad visual, no la salud." },
          { id: "D", texto: "No hay riesgo si el alimento luego pasa por frío." }
        ],
        explicacion: "La inocuidad es sistémica. Puedes tener una planta perfecta (Escudo Físico), pero si el operario no se lava las manos (Conductual), contamina el alimento."
      }
    ]
  }
};
