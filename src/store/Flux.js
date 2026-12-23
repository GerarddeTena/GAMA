import { getPlayerRequests, deletePlayerRequests, setPlayerRequests, } from "./Http_calls/HTTP_Player_Requests";
import { getUsers, logInUserRequests, registerUserRequests, } from "./Http_calls/HTTP_User_Requests";
const stateOfComponents = ({ getTheStore, setStore }) => {
    return {
        store: {
            users: [],
            players: [],
        },
        actions: {
            registerUserDispatcher: async (userData) => {
                try {
                    const newUser = await registerUserRequests(userData);
                    console.log(newUser);
                    const store = getTheStore();
                    setStore({
                        ...store,
                        users: { ...store.users, register_user: newUser },
                    });
                    return newUser;
                }
                catch (error) {
                    console.error({ "Error registering user": error });
                    return null;
                }
            },
            loginUserDispatcher: async (userData) => {
                try {
                    const response = await logInUserRequests(userData);
                    if (!response) {
                        throw new Error("Login failed: No response from server");
                    }
                    localStorage.setItem("token", response);
                    return response;
                }
                catch (error) {
                    console.error({ "Error logging in user": error });
                    return null;
                }
            },
            getUserDispatcher: async (id) => {
                await getUsers(id);
                const store = getTheStore();
                const users = store.users.filter((user) => user.user_id !== id);
                setStore({ ...store, users: users });
            },
            //PLAYER DISPATCHER:
            getPlayersDispatcher: async () => {
                const players = await getPlayerRequests();
                const store = getTheStore();
                setStore({ ...store, players: players });
            },
            setPlayersDispatcher: async (playerData) => {
                await setPlayerRequests(playerData);
            },
            deletePlayersDispatcher: async (id) => {
                await deletePlayerRequests(id);
                const store = getTheStore();
                const players = store.players.filter((player) => player.player_id !== id);
                setStore({ ...store, players: players });
            },
        },
    };
};
export default stateOfComponents;
