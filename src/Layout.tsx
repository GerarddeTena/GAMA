import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import ProjectSlogan from "@pages/ProjectEslogan";
import AboutUs from "@pages/AboutUs";
import Navbar from "./components/Navbar";
import Human from "@pages/player-customization/Human";
import Cyborg from "@pages/player-customization/Cyborg";
import Reptile from "@pages/player-customization/Reptile";
import Signup from "@pages/authentication/SignUp";
import InjectContext from './store/context/AppContext.js';
import SignIn from "@pages/authentication/SignIn.js";
import User_Profile from "@pages/profile/User_Profile";
import PhaserConfig from "./phaser/game-config/PhaserConfig.js";
import { AuthContext, AuthProvider } from "./store/context/AuthContext";
import { useLoading } from "./store/context/LoadingContext";
import { Loader } from "./components/Loader";

interface PrivateRouteTypes {
    component: React.ComponentType<unknown>;
}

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

export default InjectContext(Layout);
