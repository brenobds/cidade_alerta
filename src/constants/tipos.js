export const TIPOS = [
  { id: 'buraco', label: 'Buraco na rua', icon: '🕳️' },
  { id: 'agua', label: 'Vazamento de água', icon: '💧' },
  { id: 'encanacao', label: 'Problema de encanação', icon: '🔧' },
  { id: 'iluminacao', label: 'Iluminação pública', icon: '💡' },
  { id: 'lixo', label: 'Lixo acumulado', icon: '🗑️' },
  { id: 'arvore', label: 'Árvore caída', icon: '🌳' },
];

export const STATUS = [
  { id: 'pendente', label: 'Pendente', color: '#f59e0b' },
  { id: 'andamento', label: 'Em andamento', color: '#2563eb' },
  { id: 'resolvido', label: 'Resolvido', color: '#16a34a' },
];

export const tipoById = (id) => TIPOS.find((t) => t.id === id);
export const statusById = (id) => STATUS.find((s) => s.id === id);
