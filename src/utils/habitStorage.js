export const loadHabits = () => {
  const saved = localStorage.getItem('habits');
  return saved ? JSON.parse(saved) : [];
};

export const saveHabits = (habits) => {
  localStorage.setItem('habits', JSON.stringify(habits));
};
