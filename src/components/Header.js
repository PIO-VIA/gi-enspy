// src/components/Header.js
'use client';
import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Button,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Collapse,
  Divider,
  useMediaQuery,
  useScrollTrigger,
  Fade,
  Link as MuiLink,
  alpha,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  KeyboardArrowRight as ArrowIcon
} from '@mui/icons-material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

// Structure de navigation améliorée avec sous-menus
const navItems = [
  {
    title: 'Accueil',
    path: '/',
    featured: false
  },
  {
    title: 'À propos',
    path: '/about',
    featured: false,
    submenu: [
      { title: 'Notre Histoire', path: '/about#histoire' },
      { title: 'Notre Mission', path: '/about#mission' },
      { title: 'Notre Équipe', path: '/about#equipe' }
    ]
  },
  {
    title: 'Activités',
    path: '/activities',
    featured: false,
    submenu: [
      { title: 'Projets', path: '/activities#projets' },
      { title: 'Hackathons', path: '/activities#hackathons' },
      { title: 'Formations', path: '/activities#formations' }
    ]
  },
  {
    title: 'Ressources',
    path: '/resources',
    featured: false,
    submenu: [
      { title: 'Tutoriels', path: '/resources/tutorials' },
      { title: 'Bibliothèque', path: '/resources/library' },
      { title: 'Outils', path: '/resources/tools' }
    ]
  },
  {
    title: 'Notre Hackathon',
    path: '/hackathon',
    featured: true // Élément mis en avant
  }
];

// Composant Header inspiré de Mila
export default function Header({ toggleDarkMode, mode }) {
  const theme = useTheme();
  const pathname = usePathname();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);

  // Animation du header au scroll
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100,
  });

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  const handleSubmenuToggle = (index) => {
    setOpenSubmenu(openSubmenu === index ? null : index);
  };

  // Style de lien actif 
  const isActive = (path) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  return (
    <>
      <AppBar
        position="fixed"
        color="inherit"
        sx={{
          bgcolor: trigger ? (mode === 'dark' ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)') : 'transparent',
          backdropFilter: trigger ? 'blur(10px)' : 'none',
          boxShadow: trigger ? '0 4px 20px rgba(0, 0, 0, 0.08)' : 'none',
          borderBottom: trigger ? 'none' : `1px solid ${mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}`,
          transition: 'all 0.3s ease'
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ height: trigger ? 70 : 90, transition: 'height 0.3s ease' }}>
            {/* Logo */}
            <Link href="/" passHref>
              <Box
                component="a"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  mr: 4,
                  textDecoration: 'none'
                }}
              >
                <Box
                  component="img"
                  src="/logo.png"
                  alt="Club GI Logo"
                  sx={{
                    height: trigger ? 40 : 50,
                    transition: 'height 0.3s ease',
                    mr: 1
                  }}
                />
                <Box
                  sx={{
                    typography: 'h6',
                    fontWeight: 700,
                    color: 'text.primary',
                    display: { xs: 'none', md: 'block' },
                    fontSize: trigger ? '1.1rem' : '1.25rem',
                    transition: 'font-size 0.3s ease'
                  }}
                >
                  Club GI
                </Box>
              </Box>
            </Link>

            {/* Navigation Desktop */}
            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center', gap: '0.5rem' }}>
              {navItems.map((item, index) => (
                <Box
                  key={item.title}
                  onMouseEnter={() => setHoveredItem(index)}
                  onMouseLeave={() => setHoveredItem(null)}
                  sx={{ position: 'relative' }}
                >
                  <Link href={item.path} passHref>
                    <Button
                      component="a"
                      sx={{
                        color: 'text.primary',
                        mx: 1,
                        py: 1,
                        px: 1.5,
                        fontWeight: isActive(item.path) ? 700 : 500,
                        position: 'relative',
                        '&:after': isActive(item.path) ? {
                          content: '""',
                          position: 'absolute',
                          width: '30%',
                          height: '3px',
                          bottom: '6px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          backgroundColor: 'primary.main',
                          borderRadius: '2px'
                        } : {},
                        ...(item.featured && {
                          color: 'primary.main',
                          fontWeight: 600,
                        }),
                      }}
                    >
                      {item.title}
                    </Button>
                  </Link>

                  {/* Sous-menu desktop amélioré */}
                  <AnimatePresence>
                    {item.submenu && hoveredItem === index && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        style={{
                          position: 'absolute',
                          top: '100%',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          zIndex: 1000,
                          paddingTop: '0.75rem',
                        }}
                      >
                        <Box
                          sx={{
                            py: 1.5,
                            px: 1,
                            borderRadius: 3,
                            boxShadow: '0 15px 40px rgba(0, 0, 0, 0.12)',
                            bgcolor: mode === 'dark' ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(12px)',
                            border: `1px solid ${mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'}`,
                            borderTop: `3px solid ${theme.palette.primary.main}`,
                            minWidth: 220,
                            overflow: 'hidden',
                          }}
                        >
                          <List disablePadding>
                            {item.submenu.map((subItem) => (
                              <ListItem key={subItem.title} disablePadding>
                                <Link href={subItem.path} passHref style={{ width: '100%', textDecoration: 'none' }}>
                                  <Box
                                    sx={{
                                      py: 1.2,
                                      px: 2,
                                      mx: 1,
                                      my: 0.5,
                                      borderRadius: 1.5,
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      color: 'text.primary',
                                      transition: 'all 0.2s ease',
                                      cursor: 'pointer',
                                      '&:hover': {
                                        color: 'primary.main',
                                        bgcolor: alpha(theme.palette.primary.main, 0.08),
                                        transform: 'translateX(4px)',
                                        '& .sub-icon': {
                                          opacity: 1,
                                          transform: 'translateX(0)',
                                        }
                                      }
                                    }}
                                  >
                                    <Typography
                                      sx={{
                                        fontWeight: 600,
                                        fontSize: '0.9rem',
                                      }}
                                    >
                                      {subItem.title}
                                    </Typography>
                                    <ArrowIcon
                                      className="sub-icon"
                                      sx={{
                                        fontSize: '1rem',
                                        opacity: 0,
                                        transform: 'translateX(-10px)',
                                        transition: 'all 0.2s ease'
                                      }}
                                    />
                                  </Box>
                                </Link>
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Box>
              ))}
            </Box>

            {/* Boutons d'action */}
            <Box sx={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>
              {/* Bouton thème */}
              <IconButton
                onClick={toggleDarkMode}
                color="inherit"
                aria-label="Changer de thème"
                sx={{ ml: 1 }}
              >
                {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>

              {/* Bouton Contact (uniquement sur desktop) */}
              <Button
                component={Link}
                href="/contact"
                variant="contained"
                color="primary"
                sx={{
                  ml: 2,
                  display: { xs: 'none', md: 'flex' },
                  fontWeight: 600,
                }}
              >
                Nous Contacter
              </Button>

              {/* Bouton Menu (mobile) */}
              <IconButton
                color="inherit"
                aria-label="Ouvrir le menu"
                edge="end"
                onClick={handleDrawerToggle}
                sx={{ ml: 1, display: { md: 'none' } }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Navigation Mobile (Drawer) */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={handleDrawerToggle}
        sx={{
          '& .MuiDrawer-paper': {
            width: '100%',
            maxWidth: { xs: '100%', sm: 400 },
            boxSizing: 'border-box',
            bgcolor: 'background.default',
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box
              component="img"
              src="/logo.png"
              alt="Club GI Logo"
              sx={{ height: 40, mr: 1 }}
            />
            <Box sx={{ typography: 'h6', fontWeight: 700 }}>Club GI</Box>
          </Box>
          <IconButton color="inherit" onClick={handleDrawerToggle} edge="end">
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider />

        <List sx={{ pt: 1 }}>
          {navItems.map((item, index) => (
            <React.Fragment key={item.title}>
              <ListItem disablePadding>
                {item.submenu ? (
                  <ListItemText
                    onClick={() => handleSubmenuToggle(index)}
                    primary={
                      <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        color: item.featured ? 'primary.main' : 'text.primary',
                        fontWeight: isActive(item.path) || item.featured ? 700 : 500,
                        py: 1.5,
                        px: 2
                      }}>
                        {item.title}
                        {openSubmenu === index ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                      </Box>
                    }
                  />
                ) : (
                  <Link href={item.path} passHref style={{ width: '100%' }}>
                    <ListItemText
                      onClick={handleDrawerToggle}
                      primary={item.title}
                      primaryTypographyProps={{
                        sx: {
                          py: 1.5,
                          px: 2,
                          color: item.featured ? 'primary.main' : 'text.primary',
                          fontWeight: isActive(item.path) || item.featured ? 700 : 500
                        }
                      }}
                    />
                  </Link>
                )}
              </ListItem>

              {item.submenu && (
                <Collapse in={openSubmenu === index} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding sx={{ bgcolor: 'background.accent', mx: 2, borderRadius: 1 }}>
                    {item.submenu.map((subItem) => (
                      <ListItem key={subItem.title} disablePadding>
                        <Link href={subItem.path} passHref style={{ width: '100%' }}>
                          <ListItemText
                            onClick={handleDrawerToggle}
                            primary={subItem.title}
                            primaryTypographyProps={{
                              sx: {
                                py: 1.5,
                                px: 2,
                                pl: 4,
                                fontSize: '0.9rem'
                              }
                            }}
                          />
                        </Link>
                      </ListItem>
                    ))}
                  </List>
                </Collapse>
              )}

              <Divider sx={{ my: 0.5 }} />
            </React.Fragment>
          ))}

          {/* Bouton Contact (mobile) */}
          <ListItem sx={{ mt: 2, px: 2 }}>
            <Button
              component={Link}
              href="/contact"
              variant="contained"
              color="primary"
              fullWidth
              onClick={handleDrawerToggle}
              sx={{ py: 1.5 }}
            >
              Nous Contacter
            </Button>
          </ListItem>
        </List>
      </Drawer>

      {/* Espacement pour compenser la hauteur de la navbar fixe */}
      <Toolbar sx={{ height: trigger ? 70 : 90, transition: 'height 0.3s ease' }} />
    </>
  );
}