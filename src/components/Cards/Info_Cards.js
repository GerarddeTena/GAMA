import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { CARD_INFO } from "../../DATA/DEV_DESCRIPTION.tsx";
import '../../styles/components_Styles/Cards/Info_Cards.scss';
const Info_Cards = () => {
    return (_jsx("div", { className: 'About_Description', children: _jsx("div", { className: 'Grid_Cards', children: CARD_INFO.map(card => (_jsxs("article", { className: 'Craft_Description', "data-testid": 'info-cards', children: [_jsx("h3", { className: 'Description_Title', children: card.title }), _jsx("span", { className: 'Description_Info', children: card.description }), _jsx("img", { className: 'Gif', src: card.img })] }, card.id))) }) }));
};
export default Info_Cards;
