// src/components/Footer.js
import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  IconButton,
  Divider,
  useTheme
} from '@mui/material';
import {
  Facebook,
  Twitter as X,
  Instagram,
  LinkedIn,
  GitHub,
  YouTube,
  WhatsApp,
  Email,
  LocationOn,
  Phone,
  ArrowForward,
  KeyboardArrowUp
} from '@mui/icons-material';
import Link from 'next/link';

const socialLinks = [
  { icon: <Facebook />, name: 'Facebook', url: 'https://www.facebook.com/clubgenieinformatique' },
  { icon: <X />, name: 'X (Twitter)', url: 'https://x.com/club_info_enspy' },
  { icon: <Instagram />, name: 'Instagram', url: 'https://www.instagram.com/club_info_enspy' },
  { icon: <LinkedIn />, name: 'LinkedIn', url: 'https://www.linkedin.com/in/club-gi-enspy-1a919b29b' },
  { icon: <GitHub />, name: 'GitHub', url: 'https://github.com/club-genie-informatique-enspy' },
  { icon: <WhatsApp />, name: 'WhatsApp', url: 'https://chat.whatsapp.com/clubgilink' },
  { icon: <YouTube />, name: 'YouTube', url: 'https://www.youtube.com/clubgichannel' },
];

const mainLinks = [
  { title: 'Accueil', path: '/' },
  { title: 'À propos', path: '/about' },
  { title: 'Activités', path: '/activities' },
  { title: 'Ressources', path: '/resources' },
  { title: 'Événements', path: '/events' },
  { title: 'Notre Hackathon', path: '/hackathon' },
  { title: 'Contact', path: '/contact' },
];

const otherLinks = [
  { title: 'Projets', path: '/activities/projects' },
  { title: 'Formations', path: '/activities/trainings' },
  { title: 'Équipe', path: '/about#equipe' },
  { title: 'Partenariats', path: '/partnerships' },
  { title: 'Tutoriels', path: '/resources/tutorials' },
  { title: 'FAQ', path: '/faq' },
];

export default function Footer() {
  const theme = useTheme();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'background.paper',
        borderTop: '1px solid',
        borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
      }}
    >
      {/* Pré-footer avec newsletter */}
      <Box
        sx={{
          py: 6,
          backgroundColor: theme.palette.mode === 'dark' ? 'rgba(208, 96, 14, 0.05)' : 'rgba(208, 96, 14, 0.03)',
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: 'center',
              gap: 4
            }}
          >
            <Box sx={{ width: { xs: '100%', md: '50%' } }}>
              <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
                Restez informé
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', mb: { xs: 3, md: 0 } }}>
                Abonnez-vous à notre newsletter pour recevoir les dernières actualités,
                événements et opportunités du Club GI.
              </Typography>
            </Box>
            <Box sx={{ width: { xs: '100%', md: '50%' } }}>
              <Box component="form" noValidate autoComplete="off" sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  fullWidth
                  placeholder="Votre adresse e-mail"
                  variant="outlined"
                  size="medium"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '4px',
                    }
                  }}
                />
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  endIcon={<ArrowForward />}
                  sx={{
                    minWidth: { xs: 'auto', sm: '180px' },
                    px: { xs: 2, sm: 3 },
                    whiteSpace: 'nowrap',
                  }}
                >
                  S'abonner
                </Button>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Contenu principal du footer */}
      <Container maxWidth="lg">
        <Box sx={{ py: 8 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 4,
              flexWrap: 'wrap'
            }}
          >
            {/* Logo et description */}
            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(33.33% - 32px)' }, minWidth: { md: '300px' } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box
                  component="img"
                  src="/logo.png"
                  alt="Club GI Logo"
                  sx={{ height: 50, mr: 1 }}
                />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Club GI
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                Le Club de Génie Informatique de l'École Nationale Supérieure Polytechnique de Yaoundé est
                une association étudiante dédiée à l'innovation technologique et à l'excellence académique.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {socialLinks.map((social) => (
                  <IconButton
                    key={social.name}
                    component="a"
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    sx={{
                      color: 'text.secondary',
                      '&:hover': {
                        color: 'primary.main',
                        transform: 'translateY(-3px)',
                      },
                      transition: 'all 0.2s ease-in-out',
                    }}
                  >
                    {social.icon}
                  </IconButton>
                ))}
              </Box>
            </Box>

            {/* Liens */}
            <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 16px)', md: '1 1 calc(16.66% - 32px)' }, minWidth: { md: '150px' } }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3 }}>
                Navigation
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {mainLinks.map((link) => (
                  <Link key={link.title} href={link.path} passHref>
                    <Box
                      sx={{
                        color: 'text.secondary',
                        fontSize: '0.9rem',
                        transition: 'all 0.3s ease-in-out',
                        cursor: 'pointer',
                        position: 'relative',
                        display: 'inline-flex',
                        width: 'fit-content',
                        '&:after': {
                          content: '""',
                          position: 'absolute',
                          width: '0%',
                          height: '2px',
                          bottom: '-4px',
                          left: '0',
                          backgroundColor: 'primary.main',
                          transition: 'width 0.3s ease-in-out',
                        },
                        '&:hover': {
                          color: 'primary.main',
                          '&:after': {
                            width: '100%',
                          }
                        }
                      }}
                    >
                      {link.title}
                    </Box>
                  </Link>
                ))}
              </Box>
            </Box>

            <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 16px)', md: '1 1 calc(16.66% - 32px)' }, minWidth: { md: '150px' } }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3 }}>
                Liens rapides
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {otherLinks.map((link) => (
                  <Link key={link.title} href={link.path} passHref>
                    <Box
                      sx={{
                        color: 'text.secondary',
                        fontSize: '0.9rem',
                        transition: 'all 0.3s ease-in-out',
                        cursor: 'pointer',
                        position: 'relative',
                        display: 'inline-flex',
                        width: 'fit-content',
                        '&:after': {
                          content: '""',
                          position: 'absolute',
                          width: '0%',
                          height: '2px',
                          bottom: '-4px',
                          left: '0',
                          backgroundColor: 'primary.main',
                          transition: 'width 0.3s ease-in-out',
                        },
                        '&:hover': {
                          color: 'primary.main',
                          '&:after': {
                            width: '100%',
                          }
                        }
                      }}
                    >
                      {link.title}
                    </Box>
                  </Link>
                ))}
              </Box>
            </Box>

            {/* Contact */}
            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(33.33% - 32px)' }, minWidth: { md: '300px' } }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3 }}>
                Contact
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <LocationOn color="primary" sx={{ fontSize: 22 }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    École Nationale Supérieure Polytechnique de Yaoundé<br />
                    BP 8390, Yaoundé, Cameroun
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Email color="primary" sx={{ fontSize: 22 }} />
                  <Link
                    href="mailto:clubinfoenspy@gmail.com"
                    passHref
                  >
                    <Box
                      sx={{
                        color: 'text.secondary',
                        '&:hover': { color: 'primary.main' },
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                      }}
                    >
                      clubinfoenspy@gmail.com
                    </Box>
                  </Link>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Phone color="primary" sx={{ fontSize: 22 }} />
                  <Link
                    href="tel:+237683862442"
                    passHref
                  >
                    <Box
                      sx={{
                        color: 'text.secondary',
                        '&:hover': { color: 'primary.main' },
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                      }}
                    >
                      +237 683 86 24 42
                    </Box>
                  </Link>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>

        <Divider />

        {/* Copyright */}
        <Box
          sx={{
            py: 4,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2
          }}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            © {currentYear} Club GI ENSPY. Tous droits réservés.
          </Typography>

          <Box sx={{ display: 'flex', gap: 3 }}>
            <Link href="/privacy" passHref>
              <Box
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.85rem',
                  transition: 'all 0.3s ease-in-out',
                  cursor: 'pointer',
                  position: 'relative',
                  '&:after': {
                    content: '""',
                    position: 'absolute',
                    width: '0%',
                    height: '1px',
                    bottom: '-2px',
                    left: '0',
                    backgroundColor: 'primary.main',
                    transition: 'width 0.3s ease-in-out',
                  },
                  '&:hover': {
                    color: 'primary.main',
                    '&:after': {
                      width: '100%',
                    }
                  }
                }}
              >
                Confidentialité
              </Box>
            </Link>
            <Link href="/terms" passHref>
              <Box
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.85rem',
                  transition: 'all 0.3s ease-in-out',
                  cursor: 'pointer',
                  position: 'relative',
                  '&:after': {
                    content: '""',
                    position: 'absolute',
                    width: '0%',
                    height: '1px',
                    bottom: '-2px',
                    left: '0',
                    backgroundColor: 'primary.main',
                    transition: 'width 0.3s ease-in-out',
                  },
                  '&:hover': {
                    color: 'primary.main',
                    '&:after': {
                      width: '100%',
                    }
                  }
                }}
              >
                Conditions d'utilisation
              </Box>
            </Link>
          </Box>

          <IconButton
            onClick={scrollToTop}
            aria-label="Retour en haut"
            sx={{
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
              '&:hover': {
                bgcolor: 'primary.main',
                color: 'white',
              },
              transition: 'all 0.2s ease-in-out',
            }}
          >
            <KeyboardArrowUp />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
}