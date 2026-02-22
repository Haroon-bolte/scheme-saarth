import { create } from 'zustand';
import { mockUser } from '../api/mockData';

export const useUserStore = create((set) => ({
  user: mockUser,
  updateUser: (newData) => set((state) => ({ user: { ...state.user, ...newData } })),
  updateDocumentStatus: (doc, status) => set((state) => ({
    user: {
      ...state.user,
      documents: { ...state.user.documents, [doc]: status }
    }
  }))
}));
