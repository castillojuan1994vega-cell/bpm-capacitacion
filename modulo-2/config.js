// =====================================================
// MÓDULO 2 — Higiene Personal: La Base de la Inocuidad
// =====================================================
// Generado automáticamente por replicar_modulos.js
// =====================================================

const MODULO = {
  "numero": 2,
  "nombre": "Higiene Personal: La Base de la Inocuidad",
  "subtitulo": "Personal Manipulador · Uniforme y Hábitos",
  "duracion": "2 horas",
  "modalidad": "Virtual en vivo",
  "emoji": "🧼",
  "colores": {
    "pretest": {
      "primario": "#0f172a",
      "acento": "#3b82f6",
      "fondo": "#eff6ff",
      "badge": "Fase Inicial"
    },
    "postest": {
      "primario": "#1e3a8a",
      "acento": "#60a5fa",
      "fondo": "#eff6ff",
      "badge": "Fase Final"
    }
  },
  "aprobacion": {
    "minPuntos": 3,
    "niveles": [
      {
        "desde": 4,
        "label": "Higiene Personal: Excelente",
        "color": "emerald",
        "recomendacion": "Demuestra excelente apropiación de hábitos higiénicos. Listo para ser ejemplo en planta."
      },
      {
        "desde": 3,
        "label": "Higiene Personal: Aceptable",
        "color": "amber",
        "recomendacion": "Tiene conocimientos básicos de higiene, pero requiere reforzar el uso correcto de accesorios y la rigurosidad en lavado de manos."
      },
      {
        "desde": 0,
        "label": "Higiene Personal: Crítico",
        "color": "rose",
        "recomendacion": "⚠️ Presenta graves brechas de hábitos y dotación. Representa un riesgo inminente de contaminación biológica."
      }
    ]
  },
  "preguntas": {
    "pretest": [
      {
        "id": "M2-PRE-1",
        "categoria": "Microorganismos y Alimentos",
        "enunciado": "¿Qué son los microorganismos (también llamados microbios o gérmenes) en el contexto de los alimentos?",
        "opciones": [
          {
            "id": "A",
            "texto": "Insectos visibles a simple vista que caminan sobre la comida."
          },
          {
            "id": "B",
            "texto": "Seres vivos extremadamente pequeños, invisibles a simple vista, que pueden ser benéficos, dañar el alimento o causar enfermedades.",
            "correcta": true
          },
          {
            "id": "C",
            "texto": "Sustancias químicas artificiales añadidas para conservar el color."
          },
          {
            "id": "D",
            "texto": "Polvo y suciedad que se acumulan en el suelo de la cocina."
          }
        ],
        "explicacion": "Los microorganismos son bacterias, virus, hongos y levaduras tan diminutos que solo pueden verse con microscopio. Algunos son inofensivos, otros útiles (como en el yogur), y otros patógenos (causan enfermedades)."
      },
      {
        "id": "M2-PRE-2",
        "categoria": "Temperatura y Bacterias",
        "enunciado": "¿Qué le sucede a la mayoría de las bacterias presentes en los alimentos cuando congelamos un producto (por debajo de -18°C)?",
        "opciones": [
          {
            "id": "A",
            "texto": "Mueren inmediatamente por congelación del agua."
          },
          {
            "id": "B",
            "texto": "Su multiplicación se detiene o se hace muy lenta, pero siguen vivas y pueden reactivarse al descongelar.",
            "correcta": true
          },
          {
            "id": "C",
            "texto": "Se transforman en sustancias químicas benéficas."
          },
          {
            "id": "D",
            "texto": "Se multiplican más rápido para adaptarse al frío extremo."
          }
        ],
        "explicacion": "El frío extremo (congelación) suspende la actividad biológica de las bacterias deteniendo su crecimiento, pero NO las mata. Al descongelarse el alimento y volver a temperatura ambiente, vuelven a multiplicarse."
      },
      {
        "id": "M2-PRE-3",
        "categoria": "Lavado de Manos e Higiene",
        "enunciado": "¿Por qué no es suficiente usar solo gel antibacterial en lugar de lavarse las manos con agua y jabón en la cocina?",
        "opciones": [
          {
            "id": "A",
            "texto": "Porque el gel es más costoso y se gasta más rápido."
          },
          {
            "id": "B",
            "texto": "Porque el jabón huele mejor que el gel antibacterial."
          },
          {
            "id": "C",
            "texto": "Porque el gel no remueve la suciedad física, grasa o restos de comida donde las bacterias se esconden y protegen.",
            "correcta": true
          },
          {
            "id": "D",
            "texto": "Porque el gel antibacterial solo sirve para limpiar las uñas."
          }
        ],
        "explicacion": "El gel desinfectante disminuye bacterias pero no limpia grasa ni mugre. La fricción con agua y jabón barre físicamente la suciedad y grasa donde se refugian los microorganismos."
      },
      {
        "id": "M2-PRE-4",
        "categoria": "Vías de Transmisión",
        "enunciado": "¿Cuál es el principal vehículo o transporte que los microorganismos usan para moverse de un lugar sucio (como la basura o carne cruda) a un alimento listo para comer?",
        "opciones": [
          {
            "id": "A",
            "texto": "El viento y las corrientes de aire acondicionado."
          },
          {
            "id": "B",
            "texto": "Las manos, utensilios o tablas de picar mal desinfectadas del manipulador (contaminación cruzada).",
            "correcta": true
          },
          {
            "id": "C",
            "texto": "Los envases de cartón cerrados de los ingredientes secos."
          },
          {
            "id": "D",
            "texto": "Las bombillas de luz de la cocina."
          }
        ],
        "explicacion": "La contaminación cruzada ocurre principalmente a través de las manos del operario, cuchillos, tablas o paños de limpieza que tocan alimentos crudos o superficies sucias y luego alimentos listos para servir."
      },
      {
        "id": "M2-PRE-5",
        "categoria": "Síntomas de Alerta",
        "enunciado": "¿Qué síntoma o malestar de salud en un manipulador de alimentos representa el mayor peligro inmediato de propagar bacterias o virus patógenos a los clientes?",
        "opciones": [
          {
            "id": "A",
            "texto": "Dolor de espalda o fatiga muscular por estar de pie."
          },
          {
            "id": "B",
            "texto": "Diarrea, vómito, fiebre o heridas infectadas en las manos.",
            "correcta": true
          },
          {
            "id": "C",
            "texto": "Alergia al polvo con estornudos ocasionales en zonas externas."
          },
          {
            "id": "D",
            "texto": "Dolor de cabeza leve que desaparece con analgésicos."
          }
        ],
        "explicacion": "Los síntomas gastrointestinales (vómito y diarrea) expulsan millones de patógenos (como Norovirus o E. coli). Trabajar así multiplica el riesgo de intoxicaciones masivas."
      }
    ],
    "postest": [
      {
        "id": "M2-POST-1",
        "categoria": "Factores de Crecimiento (CHOPST/FATTOM)",
        "enunciado": "Los microorganismos necesitan ciertas condiciones para multiplicarse en los alimentos. ¿Cuál de los siguientes factores acelera drásticamente su crecimiento en alimentos de alto riesgo (como carnes cocidas o lácteos)?",
        "opciones": [
          {
            "id": "A",
            "texto": "Alimentos secos con muy baja actividad de agua (humedad inferior a 0.85)."
          },
          {
            "id": "B",
            "texto": "Alimentos ácidos con un pH menor a 4.6 (como el vinagre o jugo de limón puro)."
          },
          {
            "id": "C",
            "texto": "Permanecer en la Zona de Peligro de Temperatura (4°C a 60°C) con alta humedad y nutrientes disponibles.",
            "correcta": true
          },
          {
            "id": "D",
            "texto": "La luz ultravioleta y el contacto con oxígeno puro."
          }
        ],
        "explicacion": "La Zona de Peligro de Temperatura (ZPT) de 4°C a 60°C ofrece el clima ideal para que bacterias patógenas dupliquen su número cada 15 a 20 minutos si hay humedad y nutrientes."
      },
      {
        "id": "M2-POST-2",
        "categoria": "Microbiología / Staphylococcus aureus",
        "enunciado": "La bacteria Staphylococcus aureus se asocia comúnmente con la mala higiene personal (nariz, garganta y heridas infectadas). ¿Por qué una vez que esta bacteria se multiplica en el alimento y produce toxinas es tan peligrosa para el consumidor?",
        "opciones": [
          {
            "id": "A",
            "texto": "Porque las toxinas cambian el color y olor del alimento, haciendo que nadie lo consuma."
          },
          {
            "id": "B",
            "texto": "Porque las toxinas que produce son termorresistentes y NO se destruyen con la cocción o recalentamiento normal del alimento.",
            "correcta": true
          },
          {
            "id": "C",
            "texto": "Porque la bacteria solo crece en temperaturas de congelación."
          },
          {
            "id": "D",
            "texto": "Porque se transmite únicamente a través del agua de grifo."
          }
        ],
        "explicacion": "Aunque el calor mate la bacteria Staphylococcus aureus, su toxina ya formada en el alimento resiste temperaturas de cocción normales. Por esto, la prevención higiénica inicial es la única defensa."
      },
      {
        "id": "M2-POST-3",
        "categoria": "Esporas Bacterianas / Resistencia",
        "enunciado": "Algunas bacterias patógenas peligrosas (como Clostridium botulinum o Bacillus cereus) pueden formar 'esporas'. ¿Qué es una espora bacteriana en microbiología de alimentos?",
        "opciones": [
          {
            "id": "A",
            "texto": "Un tipo de hongo microscópico que crece sobre los panes viejos."
          },
          {
            "id": "B",
            "texto": "Una armadura o estado latente que permite a la bacteria sobrevivir al calor de cocción, sequedad y desinfectantes, reactivándose al enfriar.",
            "correcta": true
          },
          {
            "id": "C",
            "texto": "Un insecto microscópico que infecta las harinas y granos secos."
          },
          {
            "id": "D",
            "texto": "Un desinfectante natural producido por las bacterias benéficas."
          }
        ],
        "explicacion": "Las esporas son formas altamente resistentes de supervivencia. Si un alimento cocido con esporas se enfría lentamente en la Zona de Peligro, las esporas germinan y se convierten en bacterias activas productoras de toxinas."
      },
      {
        "id": "M2-POST-4",
        "categoria": "Flora Transitoria vs. Residente",
        "enunciado": "El lavado de manos busca eliminar principalmente la 'flora transitoria'. ¿A qué se refiere este concepto en la microbiología aplicada a la higiene?",
        "opciones": [
          {
            "id": "A",
            "texto": "Bacterias saludables que viven en las capas profundas de nuestra piel y nos defienden."
          },
          {
            "id": "B",
            "texto": "Microorganismos contaminantes que adquirimos temporalmente al tocar superficies sucias y que se transfieren fácilmente a los alimentos.",
            "correcta": true
          },
          {
            "id": "C",
            "texto": "Microorganismos que viajan por el aire y se depositan en el uniforme."
          },
          {
            "id": "D",
            "texto": "Virus que mutan constantemente dentro del intestino de los animales."
          }
        ],
        "explicacion": "La flora transitoria está compuesta por patógenos que recogemos al tocar objetos sucios, ir al baño o tocar materias primas. No vive de forma natural en la piel y se remueve fácilmente con el correcto lavado de manos."
      },
      {
        "id": "M2-POST-5",
        "categoria": "Biopelículas (Biofilms) y Desinfección",
        "enunciado": "Cuando las bacterias colonizan una superficie (mesas de acero, licuadoras) y no se limpian a fondo, forman una estructura gelatinosa protectora llamada 'biopelícula' (biofilm). ¿Qué riesgo representa esto?",
        "opciones": [
          {
            "id": "A",
            "texto": "Ninguno, es una capa protectora que previene la oxidación del acero inoxidable."
          },
          {
            "id": "B",
            "texto": "Hace que las bacterias sean hasta 1000 veces más resistentes a los desinfectantes comunes y contaminen continuamente los alimentos.",
            "correcta": true
          },
          {
            "id": "C",
            "texto": "Ayuda a que los detergentes actúen más rápido sobre la grasa acumulada."
          },
          {
            "id": "D",
            "texto": "Convierte a las bacterias malas en bacterias útiles para la digestión."
          }
        ],
        "explicacion": "Las biopelículas aíslan a las bacterias bajo una matriz protectora pegajosa de polisacáridos. Si no hay una limpieza mecánica profunda previa (fregado), los desinfectantes químicos no logran penetrarlas ni destruirlas."
      }
    ]
  }
};
