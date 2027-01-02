/** Whether an observance's last day is over. Dates read like "Feb 8 - Mar 8, 2027". */
export function passed(date: string, now: Date) {
  const last = date
    .replace(/\(.*?\)/g, "")
    .split(" - ")
    .at(-1)!
    .trim();
  const end = new Date(last);
  end.setHours(23, 59, 59);
  return end < now;
}
