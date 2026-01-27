// src/data/mockProjects.js
export const projectsData = [
    {
        id: 1,
        title: "Application Mobile Campus",
        description: "Application pour aider les étudiants à naviguer sur le campus, accéder aux horaires des cours et aux ressources académiques.",
        detailedDescription: "Cette application révolutionnaire permet aux étudiants de l'ENSPY de retrouver facilement leurs salles de cours, de consulter les emplois du temps en temps réel et de recevoir des notifications importantes de l'administration. Elle intègre également une carte interactive du campus et un accès rapide aux supports de cours.",
        image: "/project/app_mobile.jpg",
        category: "Mobile",
        status: "En cours",
        tech: ["React Native", "Firebase", "Node.js"],
        link: "/projects/1"
    },
    {
        id: 2,
        title: "Système de Gestion de Bibliothèque",
        description: "Plateforme web pour gérer les emprunts et retours de livres de la bibliothèque de l'ENSPY.",
        detailedDescription: "Le système de gestion de bibliothèque automatise entièrement le processus d'emprunt. Les étudiants peuvent rechercher des livres, vérifier leur disponibilité et les réserver en ligne. L'administration dispose d'un tableau de bord complet pour suivre les stocks et les retards.",
        image: "/images/projects/library-system.jpg",
        category: "Web",
        status: "Terminé",
        tech: ["React", "Express", "MongoDB"],
        link: "/projects/2"
    },
    {
        id: 3,
        title: "Assistant IA pour Étudiants",
        description: "Chatbot alimenté par GPT pour aider les étudiants dans leurs études d'informatique.",
        detailedDescription: "L'assistant IA est conçu spécifiquement pour les programmes de l'ENSPY. Il peut expliquer des concepts complexes de programmation, aider au débogage de code et suggérer des ressources d'apprentissage pertinentes basées sur le curriculum du génie informatique.",
        image: "/project/ai-assistant.png",
        category: "IA",
        status: "En cours",
        tech: ["Python", "TensorFlow", "OpenAI API"],
        link: "/projects/3"
    },
    {
        id: 4,
        title: "Plateforme de Covoiturage",
        description: "Application web permettant aux étudiants de l'ENSPY de partager des trajets pour le transport quotidien.",
        detailedDescription: "Une solution écologique et économique pour les étudiants. La plateforme permet de mettre en relation les conducteurs ayant des places libres et les passagers empruntant le même trajet vers le campus de Polytechnique.",
        image: "/images/projects/carpooling.jpg",
        category: "Web",
        status: "En cours",
        tech: ["Vue.js", "Laravel", "MySQL"],
        link: "/projects/4"
    },
    {
        id: 5,
        title: "Système IoT de Surveillance Environnementale",
        description: "Réseau de capteurs pour surveiller les conditions environnementales sur le campus.",
        detailedDescription: "Ce projet utilise un réseau de capteurs intelligents déployés sur tout le campus pour mesurer la qualité de l'air, la température et l'humidité. Les données sont visualisables en temps réel via un tableau de bord accessible à tous.",
        image: "/images/projects/environmental-monitoring.jpg",
        category: "IoT",
        status: "Prototype",
        tech: ["Arduino", "ESP32", "MQTT", "React"],
        link: "/projects/5"
    },
    {
        id: 6,
        title: "Plateforme d'E-learning",
        description: "Site web offrant des cours et ressources d'apprentissage pour les étudiants en informatique.",
        detailedDescription: "Une plateforme d'apprentissage en ligne centralisant tous les cours magistraux, travaux dirigés et annales d'examens. Elle permet également le suivi de la progression et l'évaluation interactive des connaissances.",
        image: "/images/projects/e-learning.jpg",
        category: "Web",
        status: "Terminé",
        tech: ["Next.js", "MongoDB", "AWS"],
        link: "/projects/6"
    },
    {
        id: 7,
        title: "Projet antivirus",
        description: "Une antivurs performant conçus par la cellule projet du club GI.",
        detailedDescription: "Un antivirus léger et puissant capable d'identifier les signatures de malwares locaux et globaux. Développé en C++, il offre une protection en temps réel avec un impact minimal sur les performances du système.",
        image: "/project/antivirus.jpg",
        category: "Sécurité",
        status: "Terminé",
        tech: ["C++", "Qt", "Win32 API"],
        link: "/projects/7"
    }
];
