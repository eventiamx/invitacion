// ============================================================
// EVENTIA · Datos de la invitación
// Para cada cliente nuevo: copia la carpeta y edita SOLO este archivo
// (y los textos de vista previa en la cabecera de index.html).
// ============================================================
window.INVITACION = {
  // Paquete: "basico" | "plus" | "premium" (solo informativo por ahora)
  paquete: "basico",

  // ---- Portada ----
  evento: "la boda de Ana y Luis",          // se usa en el mensaje de WhatsApp
  etiqueta: "Nos casamos",                  // texto pequeño sobre los nombres
  nombres: "Ana & Luis",
  frase: "Con la bendición de nuestras familias, te invitamos a celebrar el día más especial de nuestras vidas.",
  portada: "",                              // foto de fondo (ej. "img/portada.jpg"); vacío = azul noche

  // ---- Fecha ----
  fechaISO: "2027-04-17T17:00:00-06:00",    // fecha y hora de inicio con zona horaria
  zonaHoraria: "America/Mexico_City",
  duracionHoras: 7,                         // para el botón "Agregar al calendario"

  // ---- Estilo ----
  colorAcento: "#E3C4BD",                   // rosa palo #E3C4BD · salvia #9BAA94

  // ---- Música (Plus y Premium) ----
  musica: "",                               // ej. "audio/cancion.mp3"; vacío = sin música

  // ---- Lugares ----
  // mapaUrl: opcional, pega aquí el link de Google Maps; si está vacío se busca por dirección
  eventos: [
    {
      titulo: "Ceremonia religiosa",
      lugar: "Parroquia de San José",
      hora: "5:00 p.m.",
      direccion: "Av. Reforma 123, Centro, Puebla, Pue.",
      mapaUrl: ""
    },
    {
      titulo: "Recepción",
      lugar: "Jardín Las Palmas",
      hora: "7:30 p.m.",
      direccion: "Camino Real a Cholula 456, San Andrés Cholula, Pue.",
      mapaUrl: ""
    }
  ],

  // ---- Código de vestimenta ----
  dressCode: {
    titulo: "Formal",
    nota: "Reservamos el color blanco para la novia."
  },

  // ---- Mesa de regalos ----
  regalos: {
    texto: "Tu presencia es nuestro mejor regalo. Si deseas tener un detalle con nosotros, aquí encontrarás nuestras opciones.",
    opciones: [
      { nombre: "Liverpool", url: "https://www.liverpool.com.mx" },
      { nombre: "Amazon", url: "https://www.amazon.com.mx" }
    ],
    nota: ""                                // ej. "También agradecemos lluvia de sobres"
  },

  // ---- Galería (Básico: hasta 3 · Plus/Premium: hasta 10) ----
  fotos: [],                                // ej. ["img/1.jpg", "img/2.jpg", "img/3.jpg"]

  // ---- Secciones extra (Plus y Premium) ----
  historia: "",                             // texto corto de su historia
  itinerario: [],                           // ej. [{ hora: "5:00 p.m.", texto: "Ceremonia" }, ...]

  // ---- Confirmación de asistencia ----
  whatsapp: "522221234567",                 // con lada de país, sin + ni espacios
  maxInvitados: 4,
  fechaLimite: "1 de abril"                 // vacío para no mostrarla
};
