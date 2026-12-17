/* Tout le contenu du portfolio est ici. Modifie les textes, le site se met à jour tout seul. */
window.PORTFOLIO = {
  name: 'Mano Lecocq',
  role: 'Étudiant BUT R&T cybersécurité · Alternant Thales',
  location: 'Valence, France',
  email: '',                                   // ex. 'mano.lecocq@exemple.fr'
  links: { github: 'https://github.com/ManoLecocq', linkedin: '' },
  resume: '',                                  // ex. 'assets/CV-Mano-Lecocq.pdf'
  // Formulaire de contact : les messages arrivent par mail via FormSubmit (gratuit, sans compte).
  // Remplace l'adresse ci-dessous par la tienne, puis clique sur le lien d'activation reçu au premier envoi.
  contactForm: { endpoint: '' },             // ex. 'https://formsubmit.co/ajax/ton.adresse@mail.fr'
  portrait: 'assets/mano-cutout.webp',
  avatar: 'assets/mano-avatar.webp',

  meta: ['2026', 'BUT 3', 'Réseaux & cybersécurité', 'Alternance'],
  intro: "En 3e année de BUT Réseaux & Télécommunications, parcours cybersécurité, en alternance chez Thales à Valence et chef de projet sur DoppelNet. Active Directory, Linux durci, supervision, VoIP, cloud : j'aime comprendre comment une infra tient debout, et la casser proprement pour voir où elle cède.",

  about: [
    "Je suis en 3e année de BUT Réseaux & Télécommunications à l'IUT de Valence, en parcours cybersécurité, et en alternance chez Thales depuis septembre 2026.",
    "Ce qui me plaît dans ce domaine, c'est le moment où une infra marche enfin et où je comprends pourquoi. En trois ans, j'ai appris à monter des réseaux, des domaines Active Directory et des serveurs Linux, puis à les attaquer moi-même pour voir où ils cèdent. C'est comme ça que je suis arrivé à la cybersécurité.",
    "Chez Thales, je suis technicien Hosting : je travaille sur les serveurs, le stockage et la virtualisation du site de Valence. À l'IUT, je suis chef de projet de DoppelNet, notre projet tutoré. Ça m'apprend ce qu'un TP n'apprend pas : tenir un planning, expliquer mes choix et trancher quand il faut.",
    "Après le BUT, je veux continuer en école d'ingénieur en alternance, pour aller plus loin en cybersécurité.",
    "Et quand je ne suis pas devant un terminal, je suis devant un film. C'est pour ça que ce portfolio ressemble à Netflix."
  ],
  facts: [['Formation', 'BUT R&T · cybersécurité'], ['Entreprise', 'Thales · Valence'], ['Poste', 'Technicien Hosting'], ['Projet tutoré', 'Chef de projet DoppelNet']],

  rails: [
    { id: 'projets', title: 'Projets à la une', hint: 'Clique pour la fiche complète ›' },
    { id: 'tp', title: 'Travaux pratiques : la série complète', hint: 'Tous tirés de mes comptes rendus ›' }
  ],

  projects: [
    {
      id: 'doppelnet', rail: 'projets', title: 'DoppelNet', kicker: 'PTUT · Projet tutoré', year: '2026 – 2027', format: 'En cours',
      role: 'Chef de projet · Copie Proxmox · Sécurité', art: { motif: 'mirror', color: '#00a3c4' },
      logline: "« Cassez tout. C'est une copie. » Une copie isolée d'un vrai réseau dans Proxmox, pour tester un changement avant de le faire en production.",
      synopsis: "Le constat vient de mon stage : une entreprise sans plateforme de test, et des changements jamais testés avant la prod. En SAÉ, c'est pareil : une maquette montée à la main est longue et jamais identique. DoppelNet relève l'infra réelle, la reconstruit dans un Proxmox isolé, applique le changement sur la copie, rejoue les tests et donne deux scores : fidélité de la copie et résilience après l'opération. Une IA locale aide à construire et à lire les résultats, mais c'est toujours un humain qui décide. Je suis chef de projet, et je porte aussi la copie Proxmox, la sécurité et le site vitrine.",
      cast: ['Mano Lecocq : chef de projet, copie Proxmox, sécurité, site vitrine', 'Ewen Reggio : IA, responsable technique', 'Lucas Promayon : serveur et interface web', 'Romain Rozanska : agents et réseau'],
      genres: ['Virtualisation', 'Cybersécurité', 'Gestion de projet'],
      mood: ['Ambitieux', 'En tournage', 'Jamais en prod sans validation'],
      stack: ['Proxmox VE', 'API Proxmox', 'Python', 'Bash', 'cloud-init', 'mTLS', 'IA locale', 'Debian', 'Ubuntu', 'AlmaLinux'],
      episodes: [
        { t: 'Le cadrage', d: "Fiche projet J1 rendue le 2 novembre : périmètre, niveaux N0 à N3, risques, critères d'acceptation. Octobre à juin, entre 800 et 1 250 heures pour quatre personnes." },
        { t: 'Découper pour avancer', d: "9 composants, 86 tâches et une matrice RACI : une seule personne approuve par ligne. Je valide les livrables, Ewen valide la technique." },
        { t: 'La copie, de bout en bout', d: "Ma partie technique. collecte.sh relève l'inventaire en lecture seule, masquer.py remplace les secrets, planifier.py produit le plan, construire.py crée les VM par l'API Proxmox et pousser.py y envoie des configs neutralisées. Validé sur une mini-infra de 4 machines : 8 flux conformes et retour à la référence testé." },
        { t: 'La sécurité dès le niveau 0', d: "Copie sans aucun chemin vers le réel ni Internet, agents en lecture seule et connexion sortante en mTLS, secrets masqués avant l'IA, jeton API Proxmox restreint. C'est aussi la base de l'analyse de risques (AMDEC)." },
        { t: 'Le boîtier', d: "Un concept de produit : deux modules en forme de D, la Source qui lit le réseau du client et la Copie qui fait tourner Proxmox, reliés par un seul cordon. Débranché, la copie est isolée. Plans d'impression 3D et estimation des pièces à la clé." },
        { t: 'Le pitch', d: "Le 7 décembre, 5 minutes et 11 slides : « Tester sur la copie, avant de toucher au vrai ». Prochaine étape : l'affiche le 15 janvier, puis la démo du POC le 9 juin 2027." }
      ],
      takeaway: "Gérer quatre personnes sur neuf mois, c'est autre chose qu'un TP de quatre heures. J'apprends à trancher, à écrire ce qu'on a décidé et à dire non à une fonctionnalité quand le planning ne suit pas. Et sur la partie copie, j'ai compris qu'un secret oublié dans une config suffit à tout faire tomber.",
      link: { label: 'Voir le site', url: 'https://doppelnet.vercel.app' }
    },
    {
      id: 'thales', rail: 'projets', title: 'Thales Hosting', kicker: 'Alternance · Thales Valence', year: 'Depuis sept. 2026', format: 'Entreprise',
      role: 'Technicien Hosting', art: { motif: 'racks', color: '#f59e0b' },
      logline: "Infrastructures systèmes et stockage de données sur le site Thales de Valence.",
      synopsis: "Après un stage de mars à juin 2026, je suis revenu chez Thales en alternance. J'y travaille comme technicien Hosting, au sein des équipes infrastructures systèmes et stockage. C'est ici que je vois ce que donne une infra quand elle doit tourner tous les jours, pas seulement le jour de la soutenance.",
      cast: ['Mano Lecocq : technicien Hosting (alternant)'],
      genres: ['Systèmes', 'Stockage', 'Virtualisation'],
      mood: ['Exigeant', 'Concret', 'Tous les jours'],
      stack: ['Serveurs', 'Stockage', 'Virtualisation'],
      episodes: [
        { t: 'Le stage', d: "Mars à juin 2026 : première immersion dans les équipes infrastructure du site." },
        { t: 'MCS et MCO', d: "Je participe au maintien en condition de sécurité et au maintien en condition opérationnelle des serveurs du site." },
        { t: 'Nouvelles solutions', d: "Je participe à l'intégration de nouvelles solutions de virtualisation." }
      ],
      takeaway: "Je ne détaille pas plus ici, environnement Thales oblige. Mais c'est clairement là que j'apprends le plus vite."
    },
    {
      id: 'acme', rail: 'projets', title: 'ACME.inc', kicker: 'TP · Windows Server & ANSSI', year: '2026', format: 'En binôme',
      role: 'AD multi-site durci façon ANSSI', art: { motif: 'sites', color: '#3b82f6' },
      logline: "Construire et sécuriser toute l'infra Windows d'une entreprise fictive sur deux sites, en suivant le guide de l'ANSSI.",
      synopsis: "Une entreprise, deux sites (Siège et Filiale), chacun derrière son pfSense, reliés en VPN. On monte une forêt Active Directory sur Windows Server 2025 en version Core, sans interface graphique, avec un contrôleur de domaine par site, des serveurs de fichiers répliqués et un bastion d'administration. Puis on applique les recommandations du guide ANSSI-PA-099.",
      cast: ['Mano Lecocq', 'En binôme · IUT de Valence'],
      genres: ['Active Directory', 'Windows Server', 'Durcissement'],
      mood: ['Sans interface', 'Tier 0', 'Testé jusqu\'à la panne'],
      stack: ['Windows Server 2025 Core', 'Active Directory', 'DFS-N / DFS-R', 'GPO', 'LAPS', 'BitLocker', 'pfSense', 'Proxmox'],
      episodes: [
        { t: 'Deux sites, un domaine', d: "Forêt acme.inc, sites AD SIEGE et FILIALE avec AD1 et AD2, VPN site à site entre les deux pfSense. Réplication AD sans erreur." },
        { t: 'Le modèle en tiers', d: "Comptes d'administration séparés par niveau, Tier 0 isolé, politiques de mots de passe fines (PSO), GPO de restriction, LAPS, BitLocker, NTLMv2 et signature SMB." },
        { t: 'Le bastion et l\'incident', d: "Credential Guard s'active par défaut sur les postes Windows 11 joints au domaine, et il est incompatible avec l'hyperviseur de nos VM. Il a fallu comprendre pourquoi les postes ne démarraient plus avant de le contourner proprement." },
        { t: 'Les partages', d: "Espace de noms DFS-N \\\\acme.inc\\Partages répliqué entre les deux sites, droits par service avec la méthode AGDLP." },
        { t: 'Casser pour vérifier', d: "Objet AD supprimé, fichier effacé, serveur DFS en panne, contrôleur de domaine coupé : chaque scénario de reprise a été testé et documenté en procédure." }
      ],
      takeaway: "Sans interface graphique, on ne clique plus au hasard : on sait ce qu'on fait ou ça ne marche pas. Et l'ANSSI m'a appris que la plupart des protections tiennent à une chose simple : ne jamais utiliser un compte admin du domaine là où il n'a rien à faire."
    },
    {
      id: 'voip', rail: 'projets', title: 'Attaque SIP', kicker: 'TP · Téléphonie IP & sécurité', year: '2026', format: 'Audit',
      role: 'Monter, attaquer, durcir', art: { motif: 'phone', color: '#e50914' },
      logline: "Monter un serveur de téléphonie FreePBX, puis l'attaquer avec SIPVicious jusqu'à usurper un poste. Et ensuite, le défendre.",
      synopsis: "Première partie : un serveur FreePBX / Asterisk sur Debian, trois postes qui s'appellent, la messagerie, un standard automatique, un trunk entre deux serveurs, et le chiffrement des appels après les avoir écoutés dans Wireshark. Deuxième partie : j'attaque mon propre serveur avec la suite SIPVicious, comme le ferait quelqu'un sur le réseau, puis je le durcis et je relance les mêmes attaques.",
      cast: ['Mano Lecocq'],
      genres: ['VoIP', 'Pentest', 'Durcissement'],
      mood: ['Offensif', 'Puis défensif', 'Vérifié'],
      stack: ['FreePBX 17', 'Asterisk 22', 'PJSIP', 'SIPVicious', 'Wireshark', 'TLS / SRTP', 'fail2ban'],
      episodes: [
        { t: 'Le standard', d: "FreePBX installé, trois postes sur trois softphones différents, appels, boîtes vocales, standard automatique et trunk entre deux serveurs." },
        { t: 'Écouter, puis chiffrer', d: "Dans Wireshark, la signalisation SIP passe en clair. Avec TLS, elle devient illisible." },
        { t: 'Reconnaissance', d: "svmap trouve le serveur et sa version, svwar énumère les extensions." },
        { t: 'Casser les mots de passe', d: "L'authentification digest ne transmet pas le secret, mais se casse hors ligne. La majorité des postes testés ont cédé, et j'ai usurpé un poste de bout en bout : enregistrement, appel, accès à la messagerie." },
        { t: 'Durcir et rejouer', d: "Identifiants renforcés sur tous les postes et fail2ban (5 essais, 30 minutes de bannissement). Au re-test, svwar et svcrack échouent. svmap marche toujours, et c'est normal : il ne s'authentifie pas." }
      ],
      gallery: [
        { src: 'assets/projets/voip-freepbx.webp', cap: 'Le tableau de bord FreePBX' },
        { src: 'assets/projets/voip-postes.webp', cap: 'Les trois postes créés' },
        { src: 'assets/projets/voip-tls.webp', cap: 'Signalisation SIP chiffrée en TLS' },
        { src: 'assets/projets/voip-fail2ban.webp', cap: "fail2ban bannit l'attaquant" },
        { src: 'assets/projets/voip-retest.webp', cap: 'Re-test : svcrack échoue' }
      ],
      takeaway: "Ce qui protège vraiment, ce sont des identifiants solides et un blocage automatique. Cacher le port du service ne sert presque à rien."
    },
    {
      id: 'hub', rail: 'projets', title: 'Hub & Spoke', kicker: 'SAÉ 3.03 · Réseau multi-site', year: '2025', format: 'Équipe de 3',
      role: 'RADIUS et double facteur, pare-feux, logs', art: { motif: 'hub', color: '#f97316' },
      logline: "Relier un siège lyonnais à un réseau de boutiques en Allemagne, toutes configurées à l'identique, avec des tunnels chiffrés et un accès nomade en double authentification.",
      synopsis: "L'entreprise prévoit des dizaines de boutiques, toutes avec la même configuration réseau. Problème : si toutes ont le même réseau local, le siège ne sait plus à qui il parle. On a conçu une architecture qu'on peut dupliquer : VPN site à site en étoile, DMZ, proxy obligatoire et VPN nomade avec code à usage unique. J'ai pris en charge le serveur RADIUS, les pare-feux et la centralisation des logs.",
      cast: ['Mano Lecocq : RADIUS, pare-feux, logs', '+ 2 camarades de promo'],
      genres: ['VPN', 'Authentification forte', 'Architecture'],
      mood: ['Industrialisable', 'Chiffré', 'Têtu (les tunnels)'],
      stack: ['pfSense', 'OPNsense', 'IPsec IKEv2', 'OpenVPN', 'FreeRADIUS', 'LinOTP', 'Squid', 'syslog-ng', 'Debian 12'],
      episodes: [
        { t: 'Le même réseau partout', d: "Chaque boutique utilise 192.168.1.0/25. On a résolu le conflit avec du NAT 1:1 : dans le tunnel, la boutique 1 devient 192.168.50.0/25, la 2 devient 192.168.51.0/25." },
        { t: 'Des tunnels solides', d: "IPsec IKEv2 en étoile, suites recommandées par l'ANSSI (AES-128-GCM, SHA-256, DH 14, PFS) et DPD pour relancer les tunnels tout seuls après une coupure." },
        { t: 'Deny all, et ensuite ?', d: "Au premier essai, le filtrage coupait tout, même l'admin. J'ai désactivé le moteur (pfctl -d) le temps de lire les logs : DNS et ICMP étaient bloqués. Règles ajoutées, filtrage réactivé." },
        { t: 'Le double facteur', d: "VPN nomade OpenVPN : mot de passe puis code TOTP vérifié par FreeRADIUS et LinOTP. Avec freeradius -X, j'ai trouvé les deux causes des refus : le secret partagé et l'IP du pare-feu dans clients.conf." },
        { t: 'Proxy et durcissement', d: "Tout le web des boutiques passe par Squid, les .exe, .bat et .sh sont bloqués (testé avec EICAR). SSH sur un port non standard, uniquement par clé, root interdit." },
        { t: "L'incident", d: "Une erreur sur l'interface d'écoute nous a coupé l'accès à l'interface du pare-feu. Restauration depuis la sauvegarde XML. Depuis, je sauvegarde avant chaque modif." }
      ],
      takeaway: "C'est le projet où j'ai appris à débugger : lire les logs plutôt que deviner. Et le routage statique, on a vite vu que c'était la vraie limite à grande échelle. La suite logique serait de l'OSPF dans les tunnels."
    },
    {
      id: 'linux', rail: 'projets', title: 'Linux blindé', kicker: 'TP · R5.02 Linux avancé', year: '2026', format: '4 épisodes',
      role: 'Du boot au certificat HTTPS', art: { motif: 'rings', color: '#10b981' },
      logline: "Quatre TP qui se suivent sur les mêmes machines : chaque séance ajoute une couche de sécurité à la précédente.",
      synopsis: "Ça commence par deux Debian 13 : un reverse proxy exposé et un serveur WordPress caché derrière. À la fin, il y a quatre VM, un bastion, un serveur de sauvegarde, une autorité de certification hors ligne et un serveur web confiné. Le fil rouge : réduire ce qu'un attaquant peut faire à chaque étape.",
      cast: ['Mano Lecocq'],
      genres: ['Linux', 'Durcissement', 'PKI'],
      mood: ['Méthodique', 'Paranoïaque (un peu)'],
      stack: ['Debian 13', 'GRUB', 'LVM', 'LUKS', 'PAM / TOTP', 'nftables', 'port knocking', 'rsyslog', 'OpenSSL', 'AppArmor'],
      episodes: [
        { t: 'GRUB, LVM, LUKS', d: "GRUB protégé par mot de passe, un LVM extensible chiffré avec LUKS et un fichier-clé, et /var déplacé dessus. Au passage : update-grub efface mes modifs, et une ligne fstab vide aurait bloqué le démarrage." },
        { t: 'Qui a le droit de quoi', d: "Droits et SGID sur les dossiers web, sudo ciblé, SFTP enfermé dans son dossier, limites de ressources, et un code TOTP en plus de la clé pour se connecter en SSH." },
        { t: 'Le réseau verrouillé', d: "SSH par clés uniquement, clés d'hôte régénérées (elles étaient identiques sur toutes les VM clonées), pare-feux nftables sur les 4 VM et port knocking : le port SSH reste invisible tant que la séquence n'est pas frappée." },
        { t: 'Sauvegarde sans shell', d: "Le serveur de sauvegarde récupère chaque nuit /var/www par une commande SSH forcée, sans jamais avoir de shell sur le serveur web." },
        { t: 'Journaux, PKI, AppArmor', d: "Journaux centralisés sur un serveur dédié, PKI à deux niveaux avec une CA racine coupée du réseau, HTTPS vérifié avec openssl verify, et confinement du serveur web avec AppArmor." }
      ],
      takeaway: "Les clés d'hôte identiques sur des VM clonées, je ne l'aurais jamais vu sans le chercher. Depuis, je me méfie de tout ce qui sort d'un modèle."
    },
    {
      id: 'supervision', rail: 'tp', title: 'Sous surveillance', kicker: 'TP · Supervision', year: '2026', format: '2 épisodes',
      role: 'Nagios, SNMP et Centreon', art: { motif: 'hub', color: '#a855f7' },
      logline: "8 hôtes, 9 groupes, 20 services, 0 erreur. Puis un switch Cisco qui envoie une alerte quand on se trompe de mot de passe.",
      synopsis: "D'abord Nagios Core sur le cloud de l'IUT : mes machines, les services du réseau (DNS, DHCP, passerelle) et un serveur Internet, organisés en groupes et sur une carte avec les liens de parenté. Ensuite SNMP à la main, puis Centreon pour superviser un switch Cisco partagé, jusqu'à la réception d'une alerte.",
      cast: ['Mano Lecocq'],
      genres: ['Supervision', 'SNMP', 'Réseau'],
      mood: ['Vigilant', 'Tout au vert'],
      stack: ['Nagios Core 4.5', 'NCPA', 'SNMP', 'Wireshark', 'Centreon', 'Cisco Catalyst 2960'],
      episodes: [
        { t: 'Nagios', d: "Installation, hôtes, services, groupes, carte réseau avec parents et icônes. Résultat : 8 hôtes, 20 services, 27 commandes, 0 erreur." },
        { t: "L'agent", d: "NCPA sous Linux et sous Windows, pour aller chercher ce que le ping ne voit pas." },
        { t: 'SNMP à la main', d: "snmpget et snmpwalk sur une Debian et sur le switch, et les échanges observés dans Wireshark." },
        { t: 'Centreon et les traps', d: "Le switch Cisco supervisé par Centreon, puis un test volontaire avec une mauvaise communauté : l'alerte arrive, et tout revient au vert après." }
      ],
      takeaway: "Une supervision qui ne sonne jamais n'est pas forcément une bonne nouvelle. Il faut provoquer la panne pour être sûr que l'alerte arrive."
    },
    {
      id: 'cloud', rail: 'tp', title: 'Cloud & DevOps', kicker: 'TP · Azure, OpenStack, Git', year: '2026', format: '3 épisodes',
      role: 'Déployer sans cliquer', art: { motif: 'mirror', color: '#2f80ed' },
      logline: "La même VM déployée trois fois sur Azure, puis une infra à trois niveaux montée en Bash sur OpenStack, rejouable à l'infini.",
      synopsis: "Le module DevOps m'a fait passer du clic au code. Sur Azure, j'ai déployé la même VM Linux par le portail, puis avec Azure CLI dans un script paramétré, puis avec un modèle Bicep. Sur OpenStack, en binôme, on a automatisé une infra complète (proxy, web, base de données) en deux exemplaires, test et prod.",
      cast: ['Mano Lecocq', 'En binôme pour la partie OpenStack'],
      genres: ['Cloud', 'Infrastructure as Code', 'Automatisation'],
      mood: ['Reproductible', 'Idempotent'],
      stack: ['Azure', 'Azure CLI', 'Bicep', 'OpenStack', 'Bash', 'cloud-init', 'nginx', 'Git / GitLab'],
      episodes: [
        { t: 'Azure, trois façons', d: "Portail, Azure CLI, puis Bicep. Plus on avance, moins il y a d'erreurs de saisie, et plus c'est rapide à refaire." },
        { t: 'Trois niveaux sur OpenStack', d: "Internet → IP flottante → proxy nginx → serveur web → base de données, avec des groupes de sécurité en moindre privilège. Deux instances symétriques : test et prod." },
        { t: 'Des scripts rejouables', d: "deploy.sh et destroy.sh tournent autant de fois qu'on veut sans erreur, sur une instance ou les deux. Validés par le prof." },
        { t: 'Git pour de vrai', d: "Branches, fusions et historique en jouant au morpion à deux sur GitLab. Plus utile qu'il n'y paraît." }
      ],
      gallery: [{ src: 'assets/projets/cloud-azure-portail.webp', cap: 'Création de la VM sur le portail Azure, avec clé SSH' }],
      takeaway: "Un script qui ne marche qu'une fois, ce n'est pas de l'automatisation. Écrire du code rejouable change la façon de penser une infra."
    },
    {
      id: 'wifi', rail: 'tp', title: 'Ondes de choc', kicker: 'TP · R5.01 Wi-Fi avancé', year: '2026', format: 'Mesures',
      role: 'Mesurer avant de conclure', art: { motif: 'rings', color: '#06b6d4' },
      logline: "Trois bornes, trois générations de Wi-Fi, et iperf3 pour mesurer ce que changent la distance, un mur, la bande et la largeur de canal.",
      synopsis: "Un serveur iperf3 et un contrôleur UniFi sur une VM du cloud de l'IUT, et trois bornes : une Fonera (802.11b/g), une Cisco Aironet 1142N (802.11n) et une UniFi AC Pro (802.11ac). Pour chacune, des mesures dans des conditions différentes, comparées à une référence en filaire.",
      cast: ['Mano Lecocq'],
      genres: ['Wi-Fi', 'Mesures', 'Réseau'],
      mood: ['Empirique', 'Chiffré'],
      stack: ['iperf3', 'UniFi OS Server', 'Cisco Aironet', 'OpenStack', 'nmcli', 'netsh'],
      episodes: [
        { t: 'La référence', d: "Un débit filaire mesuré d'abord, pour savoir ce qu'on perd en passant au sans-fil." },
        { t: 'Le mur plutôt que la distance', d: "Sur la Cisco, 73 à 82 Mbit/s en vue directe à 20 m, mais 25,9 Mbit/s derrière un mur." },
        { t: 'La bonne bande', d: "En 2,4 GHz, un canal de 40 MHz fait baisser le débit à cause des interférences. En 5 GHz sur l'UniFi, il le pousse de 187 à 280 Mbit/s." },
        { t: 'Ce que j\'ai raté', d: "Brancher la Fonera sur le réseau de l'IUT m'a fait perdre l'accès à la borne. Réinitialisation, puis montage isolé." }
      ],
      gallery: [{ src: 'assets/projets/wifi-iperf.webp', cap: 'UniFi en 5 GHz : 280 Mbit/s mesurés' }],
      takeaway: "On a tous une idée de ce qui ralentit le Wi-Fi. Les mesures m'ont donné tort plusieurs fois."
    },
    {
      id: 'kifaitoo', rail: 'tp', title: 'KIFAITOO', kicker: 'SAÉ 5.01 · Architecture réseau', year: '2026 – 2027', format: 'Projet de groupe',
      role: "Schéma réseau & plan d'adressage", art: { motif: 'sites', color: '#22c55e' },
      logline: "Concevoir le réseau d'une entreprise répartie sur deux sites, du plan d'adressage aux contrôleurs de domaine.",
      synopsis: "Le cahier des charges : deux sites, Barnave et Alpes, quatre services à séparer et un domaine Active Directory commun. Le livrable : un schéma réseau et un plan d'adressage complet sur la plage 172.19.0.0/16, puis une maquette sous Proxmox. C'est aussi l'infra qui servira de référence pour tester DoppelNet.",
      cast: ['Mano Lecocq', 'Groupe SAÉ · IUT de Valence'],
      genres: ['Adressage IP', 'Active Directory', 'Maquettage'],
      mood: ['Méthodique', 'Bien rangé'],
      stack: ['Proxmox', 'Active Directory', 'Windows Server', 'VLSM'],
      episodes: [
        { t: 'Deux sites', d: "Barnave et Alpes, reliés entre eux, chacun avec ses propres sous-réseaux." },
        { t: 'Quatre services', d: "Fabrication, Administration, Technique/SAV et Informatique, chacun dans son sous-réseau." },
        { t: "Le plan d'adressage", d: "Tout est découpé dans le 172.19.0.0/16." },
        { t: 'Le domaine', d: "barnave.lan, avec un contrôleur de domaine par site : DC-BARNAVE et DC-ALPES." }
      ],
      takeaway: "Un bon plan d'adressage, c'est celui qu'on comprend encore six mois plus tard. Je prends le temps de le faire propre avant de toucher aux VM."
    },
    {
      id: 'quizlink', rail: 'tp', title: 'QuizLink', kicker: 'SAÉ · Programmation', year: '2025', format: 'Projet de groupe',
      role: 'Application client-serveur', art: { motif: 'phone', color: '#f97316' },
      logline: "Une appli de quiz Android qui discute avec un serveur Java en sockets TCP.",
      synopsis: "Le côté programmation du BUT : une application Android et un serveur Java qui échangent en TCP. Il fallait gérer les données en mémoire côté serveur, l'accès client-serveur, et documenter le tout avec des diagrammes UML.",
      cast: ['Mano Lecocq', 'Groupe SAÉ · IUT de Valence'],
      genres: ['Développement', 'Client-serveur'],
      mood: ['Réseau, mais en code'],
      stack: ['Java', 'Android', 'Sockets TCP', 'UML'],
      episodes: [
        { t: 'Le serveur', d: "Un serveur Java qui écoute en TCP et gère les données en mémoire." },
        { t: "L'appli", d: "Le client Android qui se connecte au serveur et affiche les quiz." },
        { t: 'La doc', d: "Spécifications et documentation technique en UML." }
      ],
      takeaway: "Écrire le protocole soi-même, c'est la meilleure façon de comprendre ce qu'on voit passer dans Wireshark."
    }
  ],

  top3: [
    { title: 'Sécurité', detail: "Durcissement Linux et Windows (ANSSI), nftables, PKI, AppArmor, tests d'intrusion VoIP. Ce que j'aime le plus.", tools: ['nftables', 'OpenSSL', 'AppArmor', 'SIPVicious'] },
    { title: 'Systèmes', detail: "Active Directory multi-site, Windows Server Core, Debian, virtualisation. Mon quotidien en alternance.", tools: ['Windows Server', 'AD / GPO', 'Debian', 'Proxmox'] },
    { title: 'Réseaux & supervision', detail: "Adressage, VPN, Wi-Fi, VoIP, SNMP. CCNA 1 et 2 en poche, et des alertes qui sonnent quand il faut.", tools: ['Cisco', 'Nagios', 'Centreon', 'FreePBX'] }
  ],
  toolkit: ['Proxmox VE', 'OSPF', 'BGP / MPLS', 'HSRP', 'VLAN', 'Bind9', 'Postfix', 'Active Directory', 'Windows Server', 'GPO', 'DFS-R', 'pfSense', 'OPNsense', 'IPsec', 'OpenVPN', 'FreeRADIUS', 'Squid', 'syslog-ng', 'Debian', 'nftables', 'OpenSSL', 'AppArmor', 'LUKS', 'rsyslog', 'Nagios', 'Centreon', 'SNMP', 'FreePBX', 'Asterisk', 'Wireshark', 'Azure', 'Bicep', 'OpenStack', 'cloud-init', 'Git', 'Python', 'Bash', 'PowerShell', 'Java', 'Android', 'MariaDB', 'nmap', 'GNU Radio', 'Docker', 'Cisco Packet Tracer'],

  butSkills: [
    { code: 'C1', name: 'Administrer', full: 'Administrer les réseaux et l\'Internet',
      pitch: "Concevoir un réseau, l'adresser, le router et y faire tourner les services dont une entreprise a besoin.",
      steps: {
        S2: [['R201', "Routage Cisco : routes statiques et flottantes, RIP, OSPF, NAT/PAT, ACL standard et étendues"], ['SAÉ 21', "Réseau d'entreprise : VLAN, DHCP avec relais, DNS, DMZ, NAT et ACL, plus un document de reprise après crash"], ['R203', "Services de base : DHCP (Kea), DNS, nginx, NTP (chrony), FTP, SSH"]],
        S3: [['R303', "DNS maître avec Bind9, messagerie Postfix et Dovecot"], ['R304', "Active Directory, Kerberos et méthode AGDLP"], ['R301', "Réseau de campus derrière un pare-feu WatchGuard : VLAN, proxy, IPS"]],
        S4: [['R409', "Plan d'adressage VLSM par VLAN et redondance HSRP, avec une passerelle active différente par VLAN"]],
        B3: [['acme', "AD multi-site, DFS-R, deux pfSense en VPN"], ['kifaitoo', "Deux sites, quatre services, 172.19.0.0/16"], ['thales', "Maintien des serveurs en production"]]
      } },
    { code: 'C2', name: 'Connecter', full: 'Connecter les entreprises et les usagers',
      pitch: "Faire passer les données d'un point à un autre : opérateur, radio, fibre, téléphonie, Wi-Fi.",
      steps: {
        S2: [['SAÉ 24', "Projet intégratif téléphonie : FreePBX et softphones Zoiper"], ['SAÉ 22', "Mesure et caractérisation d'une transmission en modulation AM"]],
        S3: [['hub', "VPN IPsec en étoile, NAT 1:1 et VPN nomade OpenVPN"], ['R302', "Réseau opérateur : BGP, MPLS, VPN de niveau 3 avec VRF et MP-BGP"], ['SAÉ 3.01', "Décodage de trames radio à 433,92 MHz (OOK) avec un ADALM-Pluto, GNU Radio et URH"], ['R305', "Chaînes de transmission : ADSL et liaison LoRa analysée au spectre"]],
        S4: [['ToIP', "Téléphonie sur IP : SIP, RTP, Asterisk"]],
        B3: [['wifi', "Mesures Wi-Fi sur trois générations de bornes"], ['voip', "Standard, trunk, chiffrement"], ['cloud', "Réseaux virtuels et routeurs sur OpenStack"]]
      } },
    { code: 'C3', name: 'Programmer', full: 'Créer des outils et applications pour les R&T',
      pitch: "Écrire le code qui manque : un script pour gagner du temps, une appli, un serveur.",
      steps: {
        S2: [['R207', "Bases de données : modélisation, SQL sous MariaDB, accès depuis Python"], ['R208', "Python orienté objet et tests unitaires"], ['SAÉ 23', "Application CRUD avec CherryPy, code versionné avec Git"]],
        S3: [['quizlink', "Appli Android et serveur Java en TCP"], ['Java', "Projet médiathèque : objets, héritage, exceptions"]],
        S4: [['R405', "Scripts Bash et PowerShell pour créer et gérer des comptes utilisateurs"]],
        B3: [['doppelnet', "Chaîne de copie en Python et Bash sur l'API Proxmox"], ['cloud', "Scripts de déploiement idempotents, Bicep et cloud-init"]]
      } },
    { code: 'C4', name: 'Sécuriser', full: 'Administrer un système d\'information sécurisé',
      pitch: "Réduire ce qu'un attaquant peut faire, et le vérifier en attaquant soi-même.",
      steps: {
        S2: [['R202', "Bases Linux : SSH par clé, droits, montage persistant"]],
        S3: [['hub', "Pare-feux en deny all, RADIUS et TOTP, proxy Squid, SSH par clé"], ['Pentest', "CTF : scan nmap, force brute hydra, énumération web, élévation de privilèges jusqu'au flag root"], ['Filtrage', "Filtrage et NAT sous Linux : SNAT, PAT, DNAT"], ['SAÉ Cyber', "Modules Cisco de cybersécurité : menaces, attaques, défenses"]],
        S4: [['Cyber 11', "Web sécurisé avec nginx : HTTPS, reverse proxy, répartition de charge, correction d'une faille CSRF"], ['Crypto', "Hachage, signature, certificats, attaque de l'homme du milieu"], ['R401', "pfSense : VPN IPsec, proxy, haute disponibilité CARP"]],
        B3: [['linux', "LUKS, nftables, port knocking, PKI, AppArmor"], ['acme', "Durcissement Windows selon l'ANSSI"], ['voip', "Attaque puis durcissement d'un serveur SIP"], ['doppelnet', "Sécurité de DoppelNet dès le niveau 0"]]
      } },
    { code: 'C5', name: 'Surveiller', full: 'Surveiller un système d\'information sécurisé',
      pitch: "Voir ce qui se passe, être prévenu quand ça tourne mal, et garder des traces exploitables.",
      steps: {
        S2: [['R202', "Journaux système : journalctl, rsyslog, niveaux de sévérité"]],
        S3: [['hub', "Logs des pare-feux centralisés avec syslog-ng"], ['R301', "IPS et filtrage DNS sur le pare-feu WatchGuard"], ['Pentest', "Lire un scan pour savoir ce qu'on expose"]],
        S4: [['R401', "Journalisation et règles de filtrage pfSense"]],
        B3: [['supervision', "Nagios, SNMP et Centreon, jusqu'à l'alerte sur un switch Cisco"], ['linux', "Journaux centralisés sur un serveur dédié"], ['doppelnet', "Capture des flux réseau par les agents DoppelNet"]]
      } }
  ],

  certifications: [
    { title: 'CCNA 1', org: 'Cisco Networking Academy', detail: 'Introduction to Networks (ITN) · BUT 3', status: 'Obtenue' },
    { title: 'CCNA 2', org: 'Cisco Networking Academy', detail: 'Switching, Routing & Wireless Essentials (SRWE) · BUT 3', status: 'Obtenue' },
    { title: 'Active Directory', org: 'Microsoft Applied Skills', detail: 'Administer Active Directory Domain Services', status: 'Obtenue' },
    { title: 'Ethical Hacker', org: 'Cisco Networking Academy', detail: 'Tests d\'intrusion et piratage éthique · BUT 2', status: 'Obtenue' }
  ],

  seasons: [
    { name: 'Saison 1', title: 'Les bases', period: '2024 – 2026 · BUT 1 et 2', episodes: [
      { title: "Réseau d'entreprise", meta: 'SAÉ 21 · BUT 1', text: "VLAN, DHCP, DNS, DMZ, NAT et ACL, et un plan de reprise après crash." },
      { title: 'Réseaux opérateurs', meta: 'R302 · BUT 2', text: "MPLS et VPN de niveau 3 avec VRF : l'ordre de configuration compte." },
      { title: 'Hub & Spoke', meta: 'SAÉ 3.03 · BUT 2', text: "Siège et boutiques reliés en VPN, double facteur pour les nomades.", project: 'hub' },
      { title: 'QuizLink', meta: 'SAÉ · BUT 2', text: "Appli Android et serveur Java en TCP.", project: 'quizlink' },
      { title: 'Premier CTF', meta: 'Pentest · BUT 2', text: "Du scan nmap au flag root sur une machine vulnérable." },
      { title: 'Web sécurisé', meta: 'Cyber 11 · BUT 2', text: "HTTPS, reverse proxy, répartition de charge et faille CSRF corrigée." },
      { title: 'Ethical Hacker', meta: 'Cisco Networking Academy · BUT 2', text: "Certification Cisco sur les tests d'intrusion et le piratage éthique." },
      { title: 'Premier passage chez Thales', meta: 'Stage · mars – juin 2026', text: "Découverte des équipes infrastructure du site de Valence." }
    ]},
    { name: 'Saison 2', title: "BUT 3 et alternance", period: '2026 – 2027', episodes: [
      { title: 'Thales Hosting', meta: 'Septembre 2026', text: "Retour chez Thales, en alternance cette fois.", project: 'thales' },
      { title: 'CCNA 1 et 2', meta: 'Cisco Networking Academy', text: "Les deux premiers modules du CCNA validés." },
      { title: 'Active Directory', meta: 'Microsoft Applied Skills', text: "Badge obtenu sur l'administration d'Active Directory." },
      { title: 'DoppelNet commence', meta: 'Octobre 2026', text: "Sujet choisi, charte graphique, découpage en 86 tâches.", project: 'doppelnet' },
      { title: 'Cloud & DevOps', meta: 'Novembre 2026', text: "Azure en trois façons, puis OpenStack en Bash.", project: 'cloud' },
      { title: 'Linux blindé', meta: 'Novembre – décembre 2026', text: "Quatre TP, du chiffrement du disque à AppArmor.", project: 'linux' },
      { title: 'Sous surveillance', meta: 'Novembre – décembre 2026', text: "Nagios, SNMP et Centreon.", project: 'supervision' },
      { title: 'Ondes de choc', meta: 'Novembre 2026', text: "Mesurer le Wi-Fi au lieu de le deviner.", project: 'wifi' },
      { title: 'Attaque SIP', meta: 'Décembre 2026', text: "Attaquer son propre serveur de téléphonie.", project: 'voip' },
      { title: 'ACME.inc', meta: 'Décembre 2026', text: "AD multi-site durci selon l'ANSSI.", project: 'acme' },
      { title: 'Le pitch DoppelNet', meta: '7 décembre 2026', text: "5 minutes pour convaincre.", project: 'doppelnet' }
    ]}
  ],
  coming: "L'affiche DoppelNet le 15 janvier, puis la démo du POC le 9 juin 2027.",

  education: [{ school: 'IUT de Valence · Université Grenoble Alpes', degree: 'BUT Réseaux & Télécommunications, parcours cybersécurité', period: '2024 – 2027' }],
  experience: [
    { org: 'Thales · Valence', title: 'Technicien Hosting (alternance)', period: 'Depuis sept. 2026' },
    { org: 'Thales · Valence', title: 'Stage infrastructures', period: 'Mars – juin 2026' },
    { org: 'IUT de Valence', title: 'Chef de projet DoppelNet (PTUT)', period: '2026 – 2027' }
  ]
};
