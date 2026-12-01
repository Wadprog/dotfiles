export const today = () => {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};

export const daysUntil = (date) => Math.round((new Date(date + "T00:00") - new Date(today() + "T00:00")) / 86400000);

export const dueLabel = (d) => (d === 0 ? "due today" : d === 1 ? "due tomorrow" : `due in ${d} days`);
