/*
 * Título y descripción breve de cada banner de "Información de Interés" (home).
 *
 * La clave es el id del banner en la API (/api/banners). Para editar el texto
 * de una tarjeta basta con cambiar "titulo" y "descripcion" aquí.
 * Si un banner no aparece en esta lista, se usa como título la "descripcion"
 * que trae la API y no se muestra descripción.
 */
export type BannerInfo = {
  titulo: string;
  descripcion: string;
};

const PLACEHOLDER =
  'Descripción breve pendiente. Aquí va un texto corto que explica de qué trata este contenido.';

export const BANNERS_INFO: Record<string, BannerInfo> = {
  // 1. Violencia ácida contra mujeres
  '2c7f680d-1af9-4872-8cd7-89b5bc154850': {
    titulo: 'Violencia ácida contra mujeres',
    descripcion: PLACEHOLDER,
  },
  // 2. Kit para construir una vida libre de violencia
  '035e07ee-dd89-42b5-b625-f64e87d1fdb3': {
    titulo: 'Kit para una vida libre de violencia',
    descripcion: PLACEHOLDER,
  },
  // 3. Palacio Legislativo
  '20e077c3-e976-4d03-a388-d414507624c0': {
    titulo: 'Palacio Legislativo, patrimonio parlamentario',
    descripcion: PLACEHOLDER,
  },
  // 4. Leyes con enfoque humano
  '074b7883-b648-4d3a-b84a-56dfa113da8f': {
    titulo: 'Leyes con enfoque humano',
    descripcion: PLACEHOLDER,
  },
  // 5. Uso de celulares en escuelas
  '4ac5835d-2c59-48d5-8a23-e28439c7669f': {
    titulo: 'Uso de celulares en escuelas',
    descripcion: PLACEHOLDER,
  },
  // 6. Trivia Legislativa
  '19f906c7-cdcf-4e38-84c7-bf0a3ee02081': {
    titulo: 'Trivia Legislativa',
    descripcion: PLACEHOLDER,
  },
  // 7. La Fiscalización
  '43360553-33a7-4d6f-84c9-6db3b6ddfa8a': {
    titulo: 'La Fiscalización',
    descripcion: PLACEHOLDER,
  },
  // 8. Correo electrónico para iniciativas
  '2adfb079-9afa-4297-84a2-28c5cc6cce74': {
    titulo: 'Correo electrónico para iniciativas',
    descripcion: PLACEHOLDER,
  },
};
