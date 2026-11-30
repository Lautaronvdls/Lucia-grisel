/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ConversionSection } from './components/ConversionSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { ModalitiesSection } from './components/ModalitiesSection';
import { NeedSelectorSection } from './components/NeedSelectorSection';
import { PrivacyModal } from './components/PrivacyModal';

export default function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#333631]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#34483F] focus:text-white focus:text-sm"
      >
        Ir al contenido principal
      </a>

      <Header />

      <main id="contenido-principal" className="flex-1">
        <HeroSection />
        <NeedSelectorSection />
        <AboutSection />
        <ModalitiesSection />
        <LocationSection />
        <ConversionSection />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

      <FloatingWhatsApp />

      <PrivacyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
