import React, { createContext, useContext, useState, ReactNode } from 'react';

type ModalType = 'login' | 'signup' | 'post-job' | 'apply' | null;
type SignupRole = 'candidate' | 'school';

interface ModalContextType {
  activeModal: ModalType;
  initialRole: SignupRole;
  openModal: (type: ModalType, role?: SignupRole) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [initialRole, setInitialRole] = useState<SignupRole>('candidate');

  const openModal = (type: ModalType, role: SignupRole = 'candidate') => {
    setInitialRole(role);
    setActiveModal(type);
  };
  const closeModal = () => setActiveModal(null);

  return (
    <ModalContext.Provider value={{ activeModal, initialRole, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
}
