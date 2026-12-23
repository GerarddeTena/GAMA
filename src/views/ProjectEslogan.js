import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import SloganButtons from "../components/SloganButtons.tsx";
import '../styles/views_Styles/Stathic/ProjectSlogan.scss';
import bg from "../assets/Page_Assets/TITLE_PROJECT.png";
import rtl from "../assets/Page_Assets/Walking_Reptile.gif";
import hmn from "../assets/Page_Assets/Walking_Human.gif";
import cbr from "../assets/Page_Assets/Walking_Cyborg.gif";
const ProjectSlogan = () => {
    return (_jsx(_Fragment, { children: _jsx("section", { className: 'Slogan', children: _jsxs("section", { className: 'Slogan_Container', children: [_jsx("img", { className: 'Title_Image', src: bg, alt: "Project title" }), _jsxs("div", { className: 'Char_Container', children: [_jsx("img", { className: 'Character_BG', src: rtl, alt: "" }), _jsx("img", { className: 'Character_BG', src: hmn, alt: "" }), _jsx("img", { className: 'Character_BG', src: cbr, alt: "" })] }), _jsx(SloganButtons, {})] }) }) }));
};
export default ProjectSlogan;
