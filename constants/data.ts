// Datos de ejemplo para colmenas
export type Colmena = {
  id: string;
  name: string;
  estado: 'Activa' | 'Inactiva';
  ubicacion: string;
  ultimaRevision?: string;
}

export type Registro = {
  id: string;
  id_colmena: string;
  fecha: string;
  cantidadAbejas: 'Alta' | 'Media' | 'Baja';
  saludReina: 'Excelente' | 'Buena' | 'Regular' | 'Mala';
  enfermedades: string;
  produccionMiel: number;
  observaciones: string;
}

export const colmenasList: Colmena[] = [
  { id: 'COL-001', name: 'Colmena 1', estado: 'Activa', ubicacion: 'Sector Norte - Campo Flores', ultimaRevision: '2023-10-15' },
  { id: 'COL-002', name: 'Colmena 2', estado: 'Inactiva', ubicacion: 'Sector Este - Arroyo Claro', ultimaRevision: '2023-10-10' },
  { id: 'COL-003', name: 'Colmena 3', estado: 'Activa', ubicacion: 'Sector Sur - Colina Verde', ultimaRevision: '2023-10-18' },
  { id: 'COL-004', name: 'Colmena 4', estado: 'Activa', ubicacion: 'Sector Oeste - Valle Azul', ultimaRevision: '2023-10-12' },
  { id: 'COL-005', name: 'Colmena 5', estado: 'Inactiva', ubicacion: 'Sector Central - Pradera Alta', ultimaRevision: '2023-10-08' },
];

export const colmenas = [
  {
    id: 'COL-001',
    estado: 'Activa',
    ubicacion: 'Sector Norte - Campo Flores',
    ultimaRevision: '2023-10-15',
    saludReina: 'Buena',
    produccionMiel: 8.5,
    poblacion: 'Alta',
  },
  {
    id: 'COL-002',
    estado: 'Inactiva',
    ubicacion: 'Sector Este - Arroyo Claro',
    ultimaRevision: '2023-10-10',
    saludReina: 'Regular',
    produccionMiel: 4.2,
    poblacion: 'Media',
  },
  {
    id: 'COL-003',
    estado: 'Activa',
    ubicacion: 'Sector Sur - Colina Verde',
    ultimaRevision: '2023-10-18',
    saludReina: 'Excelente',
    produccionMiel: 9.7,
    poblacion: 'Alta',
  },
]
// Datos de ejemplo para registros históricos
export const registros = {
  'COL-001': [
    {
      fecha: '2023-10-15',
      estado: 'Activa',
      cantidadAbejas: 'Alta',
      saludReina: 'Buena',
      enfermedades: 'Ninguna',
      produccionMiel: 8.5,
      observaciones: 'Colmena en excelentes condiciones',
    },
    {
      fecha: '2023-09-30',
      estado: 'Activa',
      cantidadAbejas: 'Media',
      saludReina: 'Regular',
      enfermedades: 'Ninguna',
      produccionMiel: 7.2,
      observaciones: 'Se observó menor actividad que el mes anterior',
    },
  ],
  'COL-002': [
    {
      fecha: '2023-10-10',
      estado: 'Inactiva',
      cantidadAbejas: 'Baja',
      saludReina: 'Regular',
      enfermedades: 'Posible varroa',
      produccionMiel: 4.2,
      observaciones: 'Signos de enfermedad, requiere tratamiento',
    },
  ],
  'COL-003': [
    {
      fecha: '2023-10-18',
      estado: 'Activa',
      cantidadAbejas: 'Alta',
      saludReina: 'Excelente',
      enfermedades: 'Ninguna',
      produccionMiel: 9.7,
      observaciones: 'Producción récord este mes',
    },
    {
      fecha: '2023-10-01',
      estado: 'Activa',
      cantidadAbejas: 'Alta',
      saludReina: 'Buena',
      enfermedades: 'Ninguna',
      produccionMiel: 8.8,
      observaciones: 'Colmena saludable y productiva',
    },
  ],
}
// Datos para estadísticas
export const estadisticas = {
  produccionTotal: 22.4,
  colmenasActivas: 2,
  colmenasInactivas: 1,
  alertas: [
    {
      id: 'COL-002',
      mensaje: 'Posible infestación de varroa',
      severidad: 'alta',
    },
  ],
  produccionPorMes: [
    { mes: 'Julio', produccion: 15.5 },
    { mes: 'Agosto', produccion: 18.2 },
    { mes: 'Septiembre', produccion: 20.1 },
    { mes: 'Octubre', produccion: 22.4 },
  ],
}
