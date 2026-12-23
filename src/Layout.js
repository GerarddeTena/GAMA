import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import ProjectSlogan from "./views/ProjectEslogan.tsx";
import AboutUs from "./views/AboutUs.tsx";
import Navbar from "./components/Navbar.tsx";
import Human from "./views/Customization&Players/Human.tsx";
import Cyborg from "./views/Customization&Players/Cyborg.tsx";
import Reptile from "./views/Customization&Players/Reptile.tsx";
import Signup from "./views/LogIn/SignUp.jsx";
import InjectContext from './store/GENERAL_CONTEXT/AppContext.jsx';
import SignIn from "./views/LogIn/SignIn.jsx";
import User_Profile from "./views/Profile/User_Profile.tsx";
import PhaserConfig from "./Phaser/GameConfig/PhaserConfig.jsx";
import { AuthContext, AuthProvider } from "./store/GENERAL_CONTEXT/AuthContext.tsx";
import { useLoading } from "./store/GENERAL_CONTEXT/LoadingContext.tsx";
import { Loader } from "./components/Loader.tsx";
// eslint-disable-next-line react-refresh/only-export-components
const Layout = () => {
    const { loading } = useLoading();
    const [isVisible, setIsVisible] = useState(false);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    const handleAuth = localStorage.getItem('token');
    const PrivateRoute = ({ component: Component, ...restOfComponents }) => {
        const { isAuthenticated } = useContext(AuthContext);
        return isAuthenticated ? _jsx(Component, { ...restOfComponents }) : _jsx(Navigate, { to: '/' });
    };
    const toggleNavbar = () => {
        setIsVisible(!isVisible);
    };
    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);
    useEffect(() => {
        if (windowWidth <= 768) {
            setIsVisible(false);
        }
        else {
            setIsVisible(true);
        }
    }, [windowWidth]);
    return (_jsx(_Fragment, { children: _jsxs(BrowserRouter, { children: [_jsx(Navbar, { toggleNavbar: toggleNavbar, isVisible: isVisible }), loading && _jsx(Loader, {}), _jsx(AuthProvider, { children: handleAuth ? (_jsxs(Routes, { children: [_jsx(Route, { path: '/about', element: _jsx(AboutUs, {}) }), _jsx(Route, { path: '/player-info-human', element: _jsx(PrivateRoute, { component: Human }) }), _jsx(Route, { path: '/player-info-cyborg', element: _jsx(PrivateRoute, { component: Cyborg }) }), _jsx(Route, { path: '/player-info-reptile', element: _jsx(PrivateRoute, { component: Reptile }) }), _jsx(Route, { path: '/user-profile', element: _jsx(PrivateRoute, { component: User_Profile }) }), _jsx(Route, { path: '/game', element: _jsx(PrivateRoute, { component: PhaserConfig }) })] })) : (_jsxs(Routes, { children: [_jsx(Route, { path: '/', element: _jsx(ProjectSlogan, {}) }), _jsx(Route, { path: '/sign-up', element: _jsx(Signup, {}) }), _jsx(Route, { path: '/sign-in', element: _jsx(SignIn, {}) })] })) })] }) }));
};
// eslint-disable-next-line react-refresh/only-export-components
export default InjectContext(Layout);
