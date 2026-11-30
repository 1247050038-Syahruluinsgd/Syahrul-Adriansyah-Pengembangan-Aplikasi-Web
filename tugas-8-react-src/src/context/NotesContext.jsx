import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const NotesContext = createContext(null);

export function NotesProvider({ children }) {
  const [notes, setNotes] = useLocalStorage('t8-catatan', []);

  const addNote = useCallback(
    (note) =>
      setNotes((prev) => [
        { ...note, id: Date.now(), createdAt: new Date().toISOString() },
        ...prev,
      ]),
    [setNotes]
  );

  const removeNote = useCallback(
    (id) => setNotes((prev) => prev.filter((n) => n.id !== id)),
    [setNotes]
  );

  const value = useMemo(() => ({ notes, addNote, removeNote }), [notes, addNote, removeNote]);
  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

export function useNotes() {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error('useNotes harus dipakai di dalam NotesProvider');
  return ctx;
}
