import { createContext, useCallback, useContext, useState } from 'react';

const LayoutContext = createContext(null);

export function LayoutProvider({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCallbackModalOpen, setIsCallbackModalOpen] = useState(false);
  const [modalPrefillPart, setModalPrefillPart] = useState('');

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const openCallbackModal = useCallback((partQuery = '') => {
    setIsMobileMenuOpen(false);
    setModalPrefillPart(typeof partQuery === 'string' ? partQuery : '');
    setIsCallbackModalOpen(true);
  }, []);

  const closeCallbackModal = useCallback(() => {
    setIsCallbackModalOpen(false);
    setModalPrefillPart('');
  }, []);

  const value = {
    isMobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
    isCallbackModalOpen,
    modalPrefillPart,
    openCallbackModal,
    closeCallbackModal,
  };

  return (
    <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLayout() {
  const context = useContext(LayoutContext);

  if (!context) {
    throw new Error('useLayout must be used inside a <LayoutProvider>.');
  }

  return context;
}
