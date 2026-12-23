import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import About_Cards from "../components/Cards/About_Cards.tsx";
import '../styles/views_Styles/Stathic/AboutUs.scss';
import Info_Cards from "../components/Cards/Info_Cards.tsx";
const AboutUs = () => {
    return (_jsxs("main", { className: 'About_Container', children: [_jsx("div", { className: 'About_Title', "data-testid": 'h1', children: _jsx("h1", { children: "DEV Team" }) }), _jsx(About_Cards, {}), _jsx("div", { className: 'About_Title', "data-testid": 'h2', children: _jsx("h2", { children: "Our Mission" }) }), _jsx("section", { className: "About_Text", children: _jsx(Info_Cards, {}) }), _jsx("div", { className: 'Heart' })] }));
};
export default AboutUs;
