// src/app/about/page.js
'use client';
import React, { useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Avatar,
  Card,
  CardContent,
  Paper,
  Divider,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Code,
  Groups,
  Lightbulb,
  School,
  Timeline,
  Insights,
  ArrowForward,
  CheckCircle,
  LinkedIn
} from '@mui/icons-material';
import { IconButton, Tooltip, alpha } from '@mui/material';
import { motion } from 'framer-motion';
import { bureausData } from '@/data/about';

// Composants animés
const MotionBox = motion(Box);
const MotionTypography = motion(Typography);
const MotionCard = motion(Card);

// Animation pour les sections
const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

// Animation pour les membres de l'équipe
const teamVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const memberVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' }
  }
};

// Données sur l'histoire du club (ajout de l'année de création comme demandé)
const clubHistory = {
  foundedYear: 2012,
  currentBureau: 11,
  story: `Le Club Génie Informatique (Club GI) de l'École Nationale Supérieure Polytechnique de Yaoundé a été fondé en 2012 par un groupe d'étudiants passionnés par la technologie et l'innovation. 
  
  Depuis sa création, le club a joué un rôle déterminant dans la promotion de la culture informatique au sein de l'école et a contribué à l'émergence de nombreux talents dans le domaine. Au fil des années, nous avons organisé plus de 30 formations techniques, développé plus de 50 projets open-source, et accompagné plus de 200 étudiants dans leur parcours académique et professionnel.
  
  Aujourd'hui, en tant que 11ème bureau exécutif, nous poursuivons cette tradition d'excellence tout en apportant notre vision propre: rendre l'informatique plus accessible et plus impactante pour résoudre les défis locaux.`
};

// Données sur la mission et les valeurs
const missionValues = {
  mission: `Promouvoir la maîtrise des technologies de l'information et de la communication parmi les étudiants et préparer les futurs leaders du numérique au Cameroun. Nous créons un environnement d'apprentissage collaboratif où chaque membre peut développer ses compétences techniques, son esprit d'innovation et son réseau professionnel.`,
  values: [
    {
      icon: <Code fontSize="large" color="primary" />,
      title: "Apprendre",
      description: "Cultiver une curiosité permanente et partager les connaissances pour une progression collective."
    },
    {
      icon: <Groups fontSize="large" color="primary" />,
      title: "Accomplir",
      description: "Transformer les idées en projets concrets à travers le travail d'équipe et la persévérance."
    },
    {
      icon: <Lightbulb fontSize="large" color="primary" />,
      title: "Innover",
      description: "Encourager la créativité et l'originalité pour développer des solutions adaptées aux défis locaux."
    }
  ],
  objectives: [
    "Organiser des formations et ateliers techniques pour renforcer les compétences des membres",
    "Développer des projets innovants répondant à des problématiques concrètes",
    "Faciliter l'insertion professionnelle des étudiants grâce à un réseau de partenaires",
    "Promouvoir la culture de l'open source et du partage de connaissances",
    "Représenter l'ENSPY lors des compétitions nationales et internationales"
  ]
};

// Données sur les réalisations
const achievements = [
  {
    year: "2024",
    title: "Concours de Projet de la journée industrielle",
    description: "Premier prix et second prix lors de la compétition nationale d'innovation."
  },
  {
    year: "2023",
    title: "Champion national Huawei ICT Competition",
    description: "Premier prix dans la catégorie Network lors de la compétition nationale."
  },
  {
    year: "2022",
    title: "Lancement de la plateforme eStudent",
    description: "Application de gestion des parcours académiques utilisée par plus de 500 étudiants."
  },
  {
    year: "2021",
    title: "Organisation du premier Hackverseà l'ENSPY",
    description: "Événement ayant réuni plus de 100 participants pendant 24 heures."
  },
  {
    year: "2020",
    title: "Prix de l'innovation au Forum Afrique Innovation",
    description: "Récompense pour le projet de télémédecine rurale."
  }
];

// Données sur l'équipe (séparation en bureau exécutif et bureau élargi comme demandé)
// Données sur l'équipe (bureausData imported from @/data/about)

export default function AboutPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [activeBureau, setActiveBureau] = React.useState('bureau12');

  const currentTeamData = bureausData[activeBureau];

  // Animation au défilement
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1
    };

    const handleIntersect = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    document.querySelectorAll('.scroll-trigger').forEach(el => {
      observer.observe(el);
    });

    return () => {
      document.querySelectorAll('.scroll-trigger').forEach(el => {
        observer.unobserve(el);
      });
    };
  }, []);

  return (
    <Box sx={{ overflow: 'hidden' }}>
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          minHeight: '50vh',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: 'primary.main',
          color: 'white',
          overflow: 'hidden',
          py: { xs: 8, md: 10 }
        }}
      >
        {/* Cercles décoratifs */}
        <Box
          sx={{
            position: 'absolute',
            width: '35vw',
            height: '35vw',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 70%)',
            top: '-10vw',
            right: '-5vw',
            zIndex: 0,
          }}
        />

        <Box
          sx={{
            position: 'absolute',
            width: '25vw',
            height: '25vw',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 70%)',
            bottom: '5vw',
            left: '-10vw',
            zIndex: 0,
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ flex: { xs: '1 1 100%', md: '0 0 83.33%' }, textAlign: 'center' }}>
              <MotionBox
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Typography
                  variant="h2"
                  component="h1"
                  sx={{
                    fontWeight: 700,
                    mb: 3,
                    fontSize: { xs: '2.5rem', sm: '3rem', md: '3.5rem' },
                  }}
                >
                  À propos du Club GI
                </Typography>
                <Typography
                  variant="h6"
                  component="p"
                  sx={{
                    maxWidth: 800,
                    mx: 'auto',
                    fontWeight: 400,
                    opacity: 0.9,
                    lineHeight: 1.6,
                  }}
                >
                  Découvrez notre histoire, notre mission et les personnes qui font du Club GI
                  un espace d'innovation et d'excellence en informatique.
                </Typography>
              </MotionBox>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Section Notre Histoire */}
      <Box
        id="histoire"
        component={MotionBox}
        className="scroll-trigger"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        sx={{ py: { xs: 8, md: 10 }, bgcolor: 'background.default' }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 6, alignItems: 'center' }}>
            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 50%' } }}>
              <Typography
                variant="h6"
                component="p"
                color="primary"
                sx={{ fontWeight: 600, mb: 2 }}
              >
                Notre Histoire
              </Typography>
              <Typography
                variant="h3"
                component="h2"
                sx={{ fontWeight: 700, mb: 3 }}
              >
                Plus d'une décennie d'innovation
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  mb: 3,
                  color: 'text.secondary',
                  whiteSpace: 'pre-line',
                  lineHeight: 1.8
                }}
              >
                {clubHistory.story}
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  gap: 4,
                  flexWrap: 'wrap',
                  mt: 4
                }}
              >
                <Box>
                  <Typography variant="h3" color="primary" sx={{ fontWeight: 700, mb: 1 }}>
                    {new Date().getFullYear() - clubHistory.foundedYear}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    années d'existence
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="h3" color="primary" sx={{ fontWeight: 700, mb: 1 }}>
                    {clubHistory.currentBureau}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    bureau exécutif
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="h3" color="primary" sx={{ fontWeight: 700, mb: 1 }}>
                    200+
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    membres actifs et alumni
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 50%' } }}>
              <Box
                sx={{
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    width: { xs: '80%', md: '70%' },
                    height: { xs: '80%', md: '70%' },
                    borderRadius: 2,
                    bgcolor: 'primary.main',
                    opacity: 0.1,
                    bottom: { xs: -20, md: -30 },
                    right: { xs: -20, md: -30 },
                    zIndex: 0,
                  },
                }}
              >
                <Box
                  component="img"
                  src="/about.jpg"
                  alt="Histoire du Club GI"
                  sx={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: 2,
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                    position: 'relative',
                    zIndex: 1,
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Section Réalisations */}
      <Box
        className="scroll-trigger"
        component={MotionBox}
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        sx={{ py: { xs: 8, md: 10 }, bgcolor: 'background.accent' }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h6"
              component="p"
              color="primary"
              sx={{ fontWeight: 600, mb: 2 }}
            >
              Nos Réalisations
            </Typography>
            <Typography
              variant="h3"
              component="h2"
              sx={{ fontWeight: 700, mb: 3 }}
            >
              Ce qui nous rend fiers
            </Typography>
            <Typography
              variant="body1"
              sx={{
                maxWidth: 800,
                mx: 'auto',
                color: 'text.secondary'
              }}
            >
              Quelques-unes de nos réussites marquantes au fil des années.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              position: 'relative',
              mt: 8,
              mb: 4
            }}
          >
            {/* Ligne de temps verticale */}
            <Box
              sx={{
                position: 'absolute',
                width: 4,
                bgcolor: 'primary.main',
                opacity: 0.3,
                top: 0,
                bottom: 0,
                left: { xs: 20, md: '50%' },
                transform: { xs: 'none', md: 'translateX(-50%)' },
                zIndex: 0,
              }}
            />

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {achievements.map((item, index) => (
                <Box
                  key={index}
                  sx={{
                    position: 'relative'
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: { xs: 'row', md: index % 2 === 0 ? 'row' : 'row-reverse' },
                      position: 'relative',
                      padding: { xs: '0 0 0 50px', md: 0 },
                    }}
                  >
                    {/* Point sur la ligne de temps */}
                    <Box
                      sx={{
                        position: 'absolute',
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        bgcolor: 'primary.main',
                        top: { xs: 0, md: 20 },
                        left: { xs: 12, md: '50%' },
                        transform: { xs: 'none', md: 'translateX(-50%)' },
                        zIndex: 1,
                      }}
                    />

                    {/* Date */}
                    <Box
                      sx={{
                        position: { xs: 'absolute', md: 'relative' },
                        top: { xs: 0, md: 'auto' },
                        left: { xs: 50, md: 'auto' },
                        width: { xs: 'auto', md: '50%' },
                        pr: { xs: 0, md: index % 2 === 0 ? 4 : 0 },
                        pl: { xs: 0, md: index % 2 === 0 ? 0 : 4 },
                        textAlign: { xs: 'left', md: index % 2 === 0 ? 'right' : 'left' },
                        display: { xs: 'block', md: 'flex' },
                        flexDirection: { md: index % 2 === 0 ? 'row-reverse' : 'row' },
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}
                    >
                      <Typography
                        variant="h4"
                        color="primary"
                        sx={{
                          fontWeight: 700,
                          mt: { xs: 0, md: 1 }
                        }}
                      >
                        {item.year}
                      </Typography>
                    </Box>

                    {/* Contenu */}
                    <Box
                      sx={{
                        width: { xs: '100%', md: '50%' },
                        mt: { xs: 6, md: 0 },
                        pr: { xs: 0, md: index % 2 === 0 ? 0 : 4 },
                        pl: { xs: 0, md: index % 2 === 0 ? 4 : 0 },
                      }}
                    >
                      <Paper
                        elevation={2}
                        sx={{
                          p: 3,
                          borderRadius: 2,
                          borderLeft: '4px solid',
                          borderColor: 'primary.main',
                          mb: 4,
                          transition: 'transform 0.3s',
                          '&:hover': {
                            transform: 'translateY(-5px)',
                            boxShadow: 3
                          }
                        }}
                      >
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                          {item.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {item.description}
                        </Typography>
                      </Paper>
                    </Box>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Section Mission et Valeurs */}
      <Box
        id="mission"
        className="scroll-trigger"
        component={MotionBox}
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        sx={{ py: { xs: 8, md: 10 }, bgcolor: 'background.default' }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 6, alignItems: 'center' }}>
            <Box sx={{ flex: { xs: '1 1 100%', md: '0 0 41.66%' } }}>
              <Typography
                variant="h6"
                component="p"
                color="primary"
                sx={{ fontWeight: 600, mb: 2 }}
              >
                Notre Mission
              </Typography>
              <Typography
                variant="h3"
                component="h2"
                sx={{ fontWeight: 700, mb: 3 }}
              >
                Ce qui nous anime
              </Typography>
              <Typography variant="body1" paragraph sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.8 }}>
                {missionValues.mission}
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Nos Objectifs
              </Typography>

              <List>
                {missionValues.objectives.map((objective, index) => (
                  <ListItem key={index} sx={{ px: 0, py: 1 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircle color="primary" />
                    </ListItemIcon>
                    <ListItemText
                      primary={objective}
                      primaryTypographyProps={{
                        variant: 'body2',
                        color: 'text.secondary'
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>

            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 58.33%' } }}>
              <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, textAlign: { xs: 'left', md: 'center' } }}>
                Nos Valeurs
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, flexWrap: 'wrap' }}>
                {missionValues.values.map((value, index) => (
                  <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(33.33% - 16px)' } }} key={index}>
                    <Card
                      sx={{
                        height: '100%',
                        transition: 'transform 0.3s, box-shadow 0.3s',
                        '&:hover': {
                          transform: 'translateY(-8px)',
                          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.1)',
                        }
                      }}
                    >
                      <CardContent sx={{ textAlign: 'center' }}>
                        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
                          {value.icon}
                        </Box>
                        <Typography variant="h6" gutterBottom>
                          {value.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {value.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Section Équipe */}
      <Box
        id="equipe"
        className="scroll-trigger"
        component={MotionBox}
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        sx={{ py: { xs: 8, md: 10 }, bgcolor: 'background.accent' }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h6"
              component="p"
              color="primary"
              sx={{ fontWeight: 600, mb: 2 }}
            >
              Notre Équipe
            </Typography>
            <Typography
              variant="h3"
              component="h2"
              sx={{ fontWeight: 700, mb: 3 }}
            >
              Les visages du Club GI
            </Typography>
            <Typography
              variant="body1"
              sx={{
                maxWidth: 800,
                mx: 'auto',
                color: 'text.secondary',
                mb: 4
              }}
            >
              Découvrez les membres du bureau exécutif et élargi qui font vivre le Club GI
              au quotidien.
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6, gap: 2 }}>
              <Button
                variant={activeBureau === 'bureau12' ? 'contained' : 'outlined'}
                onClick={() => setActiveBureau('bureau12')}
                sx={{ borderRadius: 8, px: 4 }}
              >
                12ème Bureau (Nouveau)
              </Button>
              <Button
                variant={activeBureau === 'bureau11' ? 'contained' : 'outlined'}
                onClick={() => setActiveBureau('bureau11')}
                sx={{ borderRadius: 8, px: 4 }}
              >
                11ème Bureau (Ancien)
              </Button>
            </Box>
          </Box>

          <Box
            component={motion.div}
            variants={teamVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            sx={{ mb: 8 }}
          >
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
              {currentTeamData.members.map((member, index) => (
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 16px)', md: '1 1 calc(25% - 24px)', lg: '1 1 calc(25% - 24px)' } }} key={index}>
                  <MotionCard
                    variants={memberVariants}
                    sx={{
                      height: '100%',
                      borderRadius: 4,
                      overflow: 'hidden',
                      position: 'relative',
                      background: alpha('#ffffff', 0.8),
                      backdropFilter: 'blur(10px)',
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
                      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                      '&:hover': {
                        transform: 'translateY(-12px) scale(1.02)',
                        boxShadow: `0 20px 40px ${alpha(theme.palette.primary.main, 0.15)}`,
                        borderColor: theme.palette.primary.main,
                        '& .member-socials': {
                          opacity: 1,
                          transform: 'translateY(0)'
                        }
                      },
                    }}
                  >
                    <Box
                      sx={{
                        height: 300,
                        overflow: 'hidden',
                        position: 'relative',
                      }}
                    >
                      <Box
                        component="img"
                        src={member.image || "/images/placeholder-avatar.jpg"}
                        alt={member.name}
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                      {/* Social Overlay */}
                      <Box
                        className="member-socials"
                        sx={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          p: 2,
                          background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)',
                          display: 'flex',
                          justifyContent: 'center',
                          opacity: 0,
                          transform: 'translateY(10px)',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        {member.linkedin_url && (
                          <Tooltip title="LinkedIn Profile">
                            <IconButton
                              component="a"
                              href={member.linkedin_url}
                              target="_blank"
                              size="small"
                              sx={{
                                color: 'white',
                                bgcolor: alpha(theme.palette.primary.main, 0.8),
                                '&:hover': { bgcolor: theme.palette.primary.main }
                              }}
                            >
                              <LinkedIn fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}
                      </Box>
                    </Box>
                    <CardContent sx={{ textAlign: 'center', p: 2 }}>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 800,
                          fontSize: '1rem',
                          lineHeight: 1.2,
                          mb: 0.5,
                          color: 'text.primary',
                          textTransform: 'uppercase',
                          letterSpacing: 0.5
                        }}
                      >
                        {member.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 600,
                          color: 'primary.main',
                          display: 'block',
                          letterSpacing: 0.5
                        }}
                      >
                        {member.role}
                      </Typography>
                    </CardContent>
                  </MotionCard>
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Section CTA */}
      <Box
        className="scroll-trigger"
        component={MotionBox}
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: 'primary.main',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Cercles décoratifs */}
        <Box
          sx={{
            position: 'absolute',
            width: '30vw',
            height: '30vw',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 70%)',
            top: '-15vw',
            right: '10vw',
            zIndex: 0,
          }}
        />

        <Box
          sx={{
            position: 'absolute',
            width: '20vw',
            height: '20vw',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 70%)',
            bottom: '-10vw',
            left: '5vw',
            zIndex: 0,
          }}
        />

        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <Typography variant="h3" component="h2" sx={{ fontWeight: 700, mb: 3 }}>
            Rejoignez le Club GI
          </Typography>
          <Typography variant="h6" component="p" sx={{ mb: 4, fontWeight: 400, opacity: 0.9 }}>
            Développez vos compétences, élargissez votre réseau et contribuez à des projets innovants.
          </Typography>
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForward />}
            href="/contact"
            sx={{
              bgcolor: 'white',
              color: 'primary.main',
              px: 4,
              py: 1.5,
              fontWeight: 600,
              '&:hover': {
                bgcolor: 'rgba(255, 255, 255, 0.9)',
              }
            }}
          >
            Devenir membre
          </Button>
        </Container>
      </Box>

      {/* Styles CSS pour les animations au scroll */}
      <style jsx global>{`
        .scroll-trigger {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .scroll-trigger.in-view {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </Box>
  );
}