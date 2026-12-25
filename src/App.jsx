import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import StickyCallButton from './components/common/StickyCallButton';
import Modal from './components/common/Modal';
import Button from './components/common/Button';
import Input from './components/common/Input';
import { useLayout } from './context/LayoutContext';
import { siteConfig } from './data/siteConfig';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

const initialCallbackForm = {
  name: '',
  phone: '',
  partRef: '',
};

export default function App() {
  const {
    isCallbackModalOpen,
    modalPrefillPart,
    openCallbackModal,
    closeCallbackModal,
  } = useLayout();
  const [callbackForm, setCallbackForm] = useState(initialCallbackForm);
  const [callbackErrors, setCallbackErrors] = useState({});
  const [isCallbackSubmitted, setIsCallbackSubmitted] = useState(false);

  useEffect(() => {
    if (isCallbackModalOpen) {
      setCallbackForm((prev) => ({ ...prev, partRef: modalPrefillPart || '' }));
    }
  }, [isCallbackModalOpen, modalPrefillPart]);

  const handleCloseModal = () => {
    closeCallbackModal();
    setCallbackForm(initialCallbackForm);
    setCallbackErrors({});
    setIsCallbackSubmitted(false);
  };

  const handleCallbackChange = (event) => {
    const { name, value } = event.target;
    setCallbackForm((prev) => ({ ...prev, [name]: value }));

    if (callbackErrors[name]) {
      setCallbackErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleCallbackSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!callbackForm.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!callbackForm.phone.trim()) {
      nextErrors.phone = 'Please enter a phone number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setCallbackErrors(nextErrors);
      return;
    }

    setCallbackErrors({});
    setIsCallbackSubmitted(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111827]">
      <Header
        logoText={siteConfig.brandName}
        logoSubtitle={siteConfig.legalName}
        navItems={siteConfig.navItems}
        ctaLabel={siteConfig.ctaLabel}
        onCtaClick={() => openCallbackModal('')}
        phone={siteConfig.contact.phoneDisplay}
        telHref={siteConfig.contact.phoneHref}
        hours={siteConfig.contact.hours}
        location="Guildford, NSW 2161"
        dispatch={siteConfig.contact.dispatch}
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer
        brandName={siteConfig.brandName}
        legalName={siteConfig.legalName}
        tagline={siteConfig.tagline}
        navItems={siteConfig.navItems}
        address={siteConfig.contact.address}
        phone={siteConfig.contact.phoneDisplay}
        telHref={siteConfig.contact.phoneHref}
        email={siteConfig.contact.email}
        abn={siteConfig.abn}
        hours={siteConfig.contact.hours}
        dispatch={siteConfig.contact.dispatch}
      />

      <StickyCallButton
        phone={siteConfig.contact.phoneDisplay}
        telHref={siteConfig.contact.phoneHref}
        label="Call Desk"
      />

      <Modal
        isOpen={isCallbackModalOpen}
        onClose={handleCloseModal}
        title="Request Trade Quote"
        size="sm"
      >
        {isCallbackSubmitted ? (
          <div role="status">
            <p className="text-sm font-semibold text-[#0C2340]">
              Quote request saved locally
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Thanks, {callbackForm.name}. Our Guildford trade desk would call{' '}
              <span className="font-mono font-medium text-[#111827]">
                {callbackForm.phone}
              </span>
              {callbackForm.partRef.trim()
                ? ` about ${callbackForm.partRef.trim()}`
                : ''}
              . (No API connected in this build.)
            </p>
            <div className="mt-5 flex justify-end">
              <Button variant="secondary" size="sm" onClick={handleCloseModal}>
                Close
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleCallbackSubmit} noValidate className="space-y-4">
            <p className="text-sm text-[#475569]">
              Enter your details and our Guildford counter will follow up with
              trade pricing and stock availability.
            </p>

            <Input
              label="Full name"
              name="name"
              placeholder="e.g. Daniel Nguyen"
              value={callbackForm.name}
              onChange={handleCallbackChange}
              error={callbackErrors.name}
              required
            />

            <Input
              label="Phone number"
              name="phone"
              type="tel"
              placeholder="04XX XXX XXX"
              value={callbackForm.phone}
              onChange={handleCallbackChange}
              error={callbackErrors.phone}
              required
            />

            <Input
              label="Part number or category"
              name="partRef"
              placeholder="e.g. Run capacitor 45uF, fan motor"
              value={callbackForm.partRef}
              onChange={handleCallbackChange}
            />

            <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
              <Button variant="outline" onClick={handleCloseModal}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Send Request
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
