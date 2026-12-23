import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { CARD_DATA } from "../../DATA/DEV_DESCRIPTION.tsx";
import '../../styles/components_Styles/Cards/About_Cards.scss';
const Cards = () => {
    return (_jsx("section", { className: 'Container_Info', children: _jsx("article", { className: 'Card_Container', children: CARD_DATA.map(card => (_jsxs("div", { className: 'Card', "data-testid": 'about-cards', children: [_jsx("img", { className: 'About_Avatar', src: card.avatar, alt: card.name }), _jsx("h1", { children: card.name }), _jsxs("div", { className: 'icons', children: [_jsx("a", { href: card.links.github, target: '_blank', children: _jsx("i", {}) }), _jsx("a", { href: card.links.linkedin, target: '_blank', children: _jsx("i", {}) })] })] }, card.name))) }) }));
};
export default Cards;
