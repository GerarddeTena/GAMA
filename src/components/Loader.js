import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
import '../styles/components_Styles/Loader.scss';
import LoaderGIF from "../assets/Loader.gif";
export const Loader = () => {
    return (_jsx(_Fragment, { children: _jsx("section", { className: 'Loader_Container', children: _jsx("img", { className: 'Loader', src: LoaderGIF, alt: "Loader image" }) }) }));
};
