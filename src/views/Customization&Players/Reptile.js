import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import '../../styles/views_Styles/Stathic/Characters/Reptile.scss';
import { REPTILE } from "../../DATA/PLAYER_DESC.tsx";
const Reptile = () => {
    return REPTILE.map((item) => (_jsx("main", { children: _jsxs("section", { className: 'Contain_Info_Reptile', children: [_jsx("div", { className: 'Character_Reptile', children: _jsx("img", { className: 'Character_W', src: item.img, alt: "#" }) }), _jsx("div", { className: 'Specs', children: item.specs.map(spec => (_jsxs(_Fragment, { children: [_jsxs("div", { children: [_jsx("span", { children: spec }), _jsx("br", {})] }), _jsx("br", {})] }))) }), _jsx("div", { className: 'Description', children: item.descriptionType }), _jsx("div", { className: 'Button_Character', children: _jsx("button", { className: 'GoLab', children: _jsx(Link, { to: '/about', className: 'Link', children: "GO BACK" }) }) })] }) }, item.name)));
};
export default Reptile;
