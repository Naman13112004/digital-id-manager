export const getInitialsAvatar = (name: string) => {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  // Deterministic background color based on name string
  const colors = [
    'bg-blue-500', 'bg-slate-700', 'bg-indigo-600', 
    'bg-emerald-600', 'bg-rose-500', 'bg-amber-500'
  ];
  
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const color = colors[Math.abs(hash) % colors.length];

  return { initials, color };
};