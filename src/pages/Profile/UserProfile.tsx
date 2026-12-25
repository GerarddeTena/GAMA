import { useEffect, useState } from "react";
import { useUser } from "@data/customHooks";
import { env } from "@/src/config/env";
import EditProfileForm from "./EditProfileForm";
import Dragon from "@assets/Page_Assets/Dragon_Hystheria.gif";
import "@styles/Profile/User_Profile.scss";
import { UserStats } from "@/src/store/types/api";



const DEFAULT_USER: Partial<UserStats> = {
    user_id: 0,
    user_name: "",
    profilePic: "",
    user_email: "",
    user_bio: "I am a user",
    user_level: 1,
};

const UserProfile = () => {
    const [userScore] = useUser<number>("score", 0);
    const [isEditing, setIsEditing] = useState(false);
    const [user, setUser] = useState<Partial<UserStats>>(DEFAULT_USER);

    useEffect(() => {
        const userID = localStorage.getItem("user_id");
        if (!userID) return;

        const controller = new AbortController();

        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`${env.apiBaseUrl}/users/${userID}`, {
                    signal: controller.signal,
                    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
                });

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status} al cargar el usuario`);
                }
                
                const data: Partial<UserStats> = await response.json();

                setUser((prev) => ({
                    ...prev,
                    ...data,
                    user_bio: data.user_bio ?? prev.user_bio,
                    user_level: data.user_level ?? prev.user_level,
                }));
            } catch (err) {
                if (err instanceof DOMException && err.name === "AbortError") return;
                console.error("Error al obtener el perfil:", err);
            }
        };

        fetchUser();
        return () => controller.abort();
    }, []);

    const handleSave = (updatedUser: Partial<UserStats>) => {
        setUser(updatedUser);
        setIsEditing(false);
    };

    if (isEditing) {
        return <EditProfileForm user={user} onSave={handleSave} />;
    }

    return (
        <main className="Profile_Container">
            <section className="Profile_Header">
                <img className="Dragon" src={Dragon} alt="Dragon Enemy on Hysteria Mode" />
                <div className="Profile_Pic">
                    <img src={user.profilePic} alt="Avatar de prueba" />
                </div>
            </section>
            <section className="Profile_Body">
                <div className="User_Creds">
                    <h2>{user.user_name}</h2>
                    <p>{user.user_email}</p>
                </div>
                <div className="User_Bio">
                    <p>{user.user_bio}</p>
                </div>
            </section>
            <section className="Profile_Footer">
                <span>
                    Score: <b>{userScore}</b>
                </span>
                <button className="Edit_Profile" onClick={() => setIsEditing(true)}>
                    Edit profile
                </button>
            </section>
        </main>
    );
};

export default UserProfile;