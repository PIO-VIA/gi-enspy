'use client';
import { useState, useMemo, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { createCustomTheme } from '@/configs/theme';
import Header from '@/components/Header';
import Footer from "@/components/Footer";
import { useRouter, usePathname } from 'next/navigation';
import NextTopLoader from "nextjs-toploader";
import { motion, AnimatePresence } from 'framer-motion';

// Import de la police locale
import '@fontsource-variable/inter';
import './globals.css';

export default function RootLayout({ children }) {
  const [mode, setMode] = useState('light');
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  const theme = useMemo(() => createCustomTheme(mode), [mode]);

  useEffect(() => {
    setMounted(true);

    const savedMode = localStorage.getItem('theme-mode');

    if (savedMode) {
      setMode(savedMode);
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = mode === 'light' ? 'dark' : 'light';
    setMode(newMode);
    localStorage.setItem('theme-mode', newMode);
  };

  if (!mounted) {
    return null;
  }

  return (
    <html lang="fr">
      <body className="font-sans">
        <ThemeProvider theme={theme}>
          <CssBaseline />

          {/* Indicateur de chargement pour la navigation */}
          <NextTopLoader
            color={theme.palette.primary.main}
            showSpinner={false}
            height={3}
          />

          {/* Schéma structuré pour l'organisation */}
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "Club GI - École Nationale Supérieure Polytechnique de Yaoundé",
              "alternateName": "Club GI ENSPY",
              "url": "https://www.gi-enspy.com",
              "logo": "https://api-hw.gi-enspy.com/mini_orange.png",
              "description": "Club de Génie Informatique de l'École Nationale Supérieure Polytechnique de Yaoundé",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Yaoundé",
                "addressRegion": "Centre",
                "addressCountry": "Cameroun"
              },
              "parentOrganization": {
                "@type": "EducationalOrganization",
                "name": "École Nationale Supérieure Polytechnique de Yaoundé",
                "url": "https://www.polytechnique.cm"
              }
            })}
          </script>

          {/* En-tête */}
          {!isAdmin && <Header toggleDarkMode={toggleDarkMode} mode={mode} />}

          {/* Contenu principal avec animation de transition */}
          <AnimatePresence mode="wait">
            <motion.main
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.main>
          </AnimatePresence>

          {/* Pied de page */}
          {!isAdmin && <Footer />}
        </ThemeProvider>
      </body>
    </html>
  );
}