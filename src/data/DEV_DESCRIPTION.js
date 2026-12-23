import { jsx as _jsx } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import Reptile from '../assets/Page_Assets/Reptile.gif';
import Human from '../assets/Page_Assets/Human_Thin.gif';
import Cyborg from '../assets/Page_Assets/Cyborg-export.gif';
import Gerard_Avatar from '../assets/Page_Assets/Gerard-export.png';
import Adrian_Avatar from '../assets/Page_Assets/Adradrom.png';
import Alejandro_Avatar from '../assets/Page_Assets/Alejandro-export.png';
import Mauro_Avatar from '../assets/Page_Assets/MAu5.png';
export const CARD_DATA = [
    {
        name: 'Gerard de Tena',
        avatar: Gerard_Avatar,
        links: {
            github: 'https://github.com/GerarddeTena',
            linkedin: 'https://www.linkedin.com/in/gerard-de-tena-948624174/',
        }
    },
    {
        name: 'Adrian Araque',
        avatar: Adrian_Avatar,
        links: {
            github: 'https://github.com/adrarom',
            linkedin: 'https://www.linkedin.com/in/adrarom/',
        }
    },
    {
        name: 'Alejandro De Vita',
        avatar: Alejandro_Avatar,
        links: {
            github: 'https://github.com/alejo0022',
            linkedin: 'https://www.linkedin.com/in/alejandro-de-vita-4043861b3/',
        }
    },
    {
        name: 'Mauro Santangelo',
        avatar: Mauro_Avatar,
        links: {
            github: 'https://github.com/Mauros721',
            linkedin: 'https://www.linkedin.com/in/mauro-alejandro-santangelo-colmenarez-a965082b8/',
        }
    }
];
export const CARD_INFO = [
    {
        id: 0,
        title: 'What we do?',
        description: `Provide a platform for the development of video games,
          where users can create their own characters, share them with the community
          and play with them in a competitive environment.`
    },
    {
        id: 1,
        title: 'TYPES',
        description: `You can choose one of the following types to start and finish our game:`
    },
    {
        id: 2,
        description: _jsx(Link, { to: '/player-info-human', className: 'PlayerGoButton', children: "HUMAN" }),
        img: Human,
    },
    {
        id: 3,
        description: _jsx(Link, { to: '/player-info-cyborg', className: 'PlayerGoButton', children: "CYBORG" }),
        img: Cyborg,
    },
    {
        id: 4,
        description: _jsx(Link, { to: '/player-info-reptile', className: 'PlayerGoButton', children: "REPTILE" }),
        img: Reptile,
    }
];
