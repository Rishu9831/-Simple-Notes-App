import React, { createContext, useState, ReactNode } from 'react';
import { Note, User } from './types';

interface AuthContextType {
  currentUser: User | null;
  users: User[];
  notes: Note[];
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  addNote: (text: string) => void;
  deleteNote: (id: string) => void;
  updateProfile: (name: string, email: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);

  const login = (email: string, password: string) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      // load user notes if you want separate notes per user
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string, password: string) => {
    if (users.find(u => u.email === email)) {
      return false;
    }
    const newUser: User = { id: Date.now().toString(), name, email, password };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    setNotes([]);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    setNotes([]);
  };

  const addNote = (text: string) => {
    if (!currentUser) return;
    const newNote: Note = { id: Date.now().toString(), text };
    setNotes(prev => [...prev, newNote]);
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const updateProfile = (name: string, email: string) => {
    if (!currentUser) return;
    const updated = { ...currentUser, name, email };
    setCurrentUser(updated);
    setUsers(prev => prev.map(u => (u.id === updated.id ? updated : u)));
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        users,
        notes,
        login,
        signup,
        logout,
        addNote,
        deleteNote,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
