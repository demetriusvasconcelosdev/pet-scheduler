export const schedule = (visits, day) =>
  visits
    .filter((v) => v.date === day)
    .sort((a, b) => a.time.localeCompare(b.time));
