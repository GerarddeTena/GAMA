import {useEffect, useState} from 'react';
import {User, UserStats} from '@store/types/api'
import {useUser} from "@data/customHooks";
import EditProfileForm from "@pages/profile/EditProfileForm";
import Dragon from '@assets/Page_Assets/Dragon_Hystheria.gif';
import '@styles/Profile/User_Profile.scss';
import {getUsers} from "@api/requests/user-requests";

const UserProfile = () => {
 
    const [userScore] = useUser('score', 0)
    const [isEditing, setIsEditing] = useState(false);
    const [user, setUser] = useState<Partial<UserStats>>({
        user_id: 0,
        user_name: '',
        user_email: '',
        user_bio: '',
        user_level: 0,
        profilePic: '',
    });
    const fetchUser = async () => {
        const userID = Number(localStorage.getItem('user_id')) ?? 0;
        const fetchedUser = await getUsers(userID);
        setUser(fetchedUser);
    }
    useEffect(() => {
        fetchUser();
    }, [])

    useEffect(() => {
        const userState = {
            ...user,
            bio: 'I am a user',
            level: 1,
        }
        setUser(userState);
    }, [])

    const handleEditClick = () => {
        setIsEditing(true);
    };

    const handleSave = (updatedUser: Partial<UserStats>) => {
        setUser(updatedUser);
        setIsEditing(false);
    };

    if (isEditing) {
        return <EditProfileForm setUser={setUser} user={user} onSave={handleSave}/>;
    }


    return (
        <main className="Profile_Container">
            <section className="Profile_Header">
                <img className='Dragon' src={Dragon} alt="Dragon Enemy on Histerya Mode"/>
                <div className='Profile_Pic'>
                    <img src={user.profilePic} alt="Avatar de prueba"/>
                </div>
            </section>
            <section className='Profile_Body'>
                <div className='User_Creds'>
                <h2>{user.user_name}</h2>
                    <p>{user.user_email}</p>
                </div>
                <div className='User_Bio'>
                    <p>{user.user_bio}</p>
                </div>
            </section>
            <section className="Profile_Footer">
                <span>Score: <b>{userScore}</b></span>
                <button className='Edit_Profile' onClick={handleEditClick}>Edit profile</button>
            </section>


        </main>
    );
};

export default UserProfile;