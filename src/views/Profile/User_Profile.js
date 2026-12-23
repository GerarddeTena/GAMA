import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { useUser } from "../../DATA/customHooks.jsx";
import EditProfileForm from "./EditProfileForm.tsx";
import Dragon from '../../assets/Page_Assets/Dragon_Hystheria.gif';
import '../../styles/Profile/User_Profile.scss';
// import {Context} from "../../store/GENERAL_CONTEXT/AppContext.jsx";
import { getUsers } from "../../store/Http_calls/HTTP_User_Requests.jsx";
const UserProfile = () => {
    //const {actions} = useContext(Context)
    const [userScore] = useUser('score', 0);
    const [isEditing, setIsEditing] = useState(false);
    const [user, setUser] = useState({
        user_id: '',
        user_name: '',
        profilePic: '',
        email: '',
        bio: '',
        level: 0
    });
    const fetchUser = async () => {
        const userID = localStorage.getItem('user_id');
        const fetchedUser = await getUsers({ id: userID });
        setUser(fetchedUser);
    };
    useEffect(() => {
        fetchUser();
    }, []);
    useEffect(() => {
        const userState = {
            ...user,
            bio: 'I am a user',
            level: 1,
        };
        setUser(userState);
    }, []);
    const handleEditClick = () => {
        setIsEditing(true);
    };
    const handleSave = (updatedUser) => {
        setUser(updatedUser);
        setIsEditing(false);
    };
    if (isEditing) {
        return _jsx(EditProfileForm, { setUser: setUser, user: user, onSave: handleSave });
    }
    return (_jsxs("main", { className: "Profile_Container", children: [_jsxs("section", { className: "Profile_Header", children: [_jsx("img", { className: 'Dragon', src: Dragon, alt: "Dragon Enemy on Histerya Mode" }), _jsx("div", { className: 'Profile_Pic', children: _jsx("img", { src: user.profilePic, alt: "Avatar de prueba" }) })] }), _jsxs("section", { className: 'Profile_Body', children: [_jsxs("div", { className: 'User_Creds', children: [_jsx("h2", { children: user.user_name }), _jsx("p", { children: user.email })] }), _jsx("div", { className: 'User_Bio', children: _jsx("p", { children: user.bio }) })] }), _jsxs("section", { className: "Profile_Footer", children: [_jsxs("span", { children: ["Score: ", _jsx("b", { children: userScore })] }), _jsx("button", { className: 'Edit_Profile', onClick: handleEditClick, children: "Edit profile" })] })] }));
};
export default UserProfile;
