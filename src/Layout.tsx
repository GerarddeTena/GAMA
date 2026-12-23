import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import ProjectSlogan from "./views/ProjectEslogan";
import AboutUs from "./views/AboutUs";
import Navbar from "./components/Navbar";
import Human from "./views/Customization&Players/Human";
import Cyborg from "./views/Customization&Players/Cyborg";
import Reptile from "./views/Customization&Players/Reptile";
import Signup from "./views/LogIn/SignUp.js";
import InjectContext from './store/context/AppContext.js';
import SignIn from "./views/LogIn/SignIn.js";
import User_Profile from "./views/Profile/User_Profile";
import PhaserConfig from "./phaser/game-config/PhaserConfig.jsx";
import { AuthContext, AuthProvider } from "./store/context/AuthContext";
import { useLoading } from "./store/context/LoadingContext";
import { Loader } from "./components/Loader";

interface PrivateRouteTypes {
    component: React.ComponentType<unknown>;
}

// eslint-disable-next-line react-refresh/only-export-components
const Layout = () => {
    const { loading } = useLoading();
    const [isVisible, setIsVisible] = useState(false);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    const handleAuth = localStorage.getItem('token');

    const PrivateRoute = ({ component: Component, ...restOfComponents }: PrivateRouteTypes) => {
        const { isAuthenticated } = useContext(AuthContext);
        return isAuthenticated ? <Component {...restOfComponents} /> : <Navigate to='/' />;
    }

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
        } else {
            setIsVisible(true);
        }
    }, [windowWidth]);

    return (
        <>
            <BrowserRouter>
                <Navbar toggleNavbar={toggleNavbar} isVisible={isVisible} />
                {loading && <Loader />}
                <AuthProvider>
                    {handleAuth ? (
                        <Routes>
                            <Route path='/about' element={<AboutUs />} />
                            <Route path='/player-info-human' element={<PrivateRoute component={Human} />} />
                            <Route path='/player-info-cyborg' element={<PrivateRoute component={Cyborg} />} />
                            <Route path='/player-info-reptile' element={<PrivateRoute component={Reptile} />} />
                            <Route path='/user-profile' element={<PrivateRoute component={User_Profile} />} />
                            <Route path='/game' element={<PrivateRoute component={PhaserConfig} />} />
                        </Routes>
                    ) : (
                        <Routes>
                            <Route path='/' element={<ProjectSlogan />} />
                            <Route path='/sign-up' element={<Signup />} />
                            <Route path='/sign-in' element={<SignIn />} />
                        </Routes>
                    )}
                </AuthProvider>
            </BrowserRouter>
        </>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export default InjectContext(Layout);
