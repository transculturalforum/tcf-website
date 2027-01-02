import { Store } from "@tanstack/react-store";

export const MAX_COMPARE = 3;

/** Culture ids ticked for comparing, shared by the cards, the table, the bar and the dialog. */
export const compareStore = new Store<{ ids: string[]; full: boolean }>({ ids: [], full: false });

export const setCompare = (id: string, on: boolean) =>
  compareStore.setState(({ ids }) => {
    if (!on) return { ids: ids.filter((x) => x !== id), full: false };
    if (ids.includes(id)) return { ids, full: false };
    return ids.length < MAX_COMPARE ? { ids: [...ids, id], full: false } : { ids, full: true };
  });

export const clearCompare = () => compareStore.setState(() => ({ ids: [], full: false }));
