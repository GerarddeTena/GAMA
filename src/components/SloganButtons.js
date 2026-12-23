import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import '../styles/components_Styles/SloganButtons.scss';
import { Link } from "react-router-dom";
const SloganButtons = () => {
    return (_jsxs("div", { children: [_jsx(Link, { className: 'Btn-Link nes-btn is-warning', to: '/sign-up', children: "Sing Up" }), _jsx(Link, { className: 'Btn-Link nes-btn is-warning', to: '/sign-in', children: "Sing In" })] }));
};
export default SloganButtons;
