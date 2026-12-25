import {
  getPlayerRequests,
  deletePlayerRequests,
  setPlayerRequests,
} from "@api/requests/player-requests";
import {
  getUsers,
  logInUserRequests,
  registerUserRequests,
} from "@api/requests/user-requests";
import { FluxTypes, StateOfComponentsProps, Store } from "./types/types";
import { User, LogInCredentials} from "./types/api";
import { isUser } from "./helpers/parsers";

const stateOfComponents = ({getTheStore, setStore}: StateOfComponentsProps): FluxTypes => {

  return {
    store: {
      users: [],
      players: [],
    },
    actions: {
      registerUserDispatcher: async (userData) => {
        try {
          const newUser = await registerUserRequests(userData);
          console.log("New user registered:", newUser);
          if (!newUser) {
            console.error("Registration failed: No response from server");
            return null;
          }
          
          const parsed: unknown = newUser;
          if(!isUser(parsed)) {
            console.error("Registration failed: Invalid user data received");
            return null;
          }
          const newStoreUser: Store["users"][number] = {
            ...parsed,
            profilePic: undefined,
            user_bio: "",
            user_level: 0,
          };
          const store = getTheStore();
          setStore({ ...store, users: [...store.users, newStoreUser] });
          return newUser;

        } catch (error) {
          console.error({ "Error registering user": error });
          return null;
        }
          
     },

      loginUserDispatcher: async (userData: LogInCredentials) => {
        try {
          const response = await logInUserRequests(userData);
          if (!response) {
            throw new Error("Login failed: No response from server");
          }
          localStorage.setItem("token", response.token);
          return response;
        } catch (error) {
          console.error({ "Error logging in user": error });
          return null;
        }
      },

      getUserDispatcher: async (id: number): Promise<void> => {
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
      deletePlayersDispatcher: async (id: number) => {
        await deletePlayerRequests(id);
        const store = getTheStore();
        const players = store.players.filter(
          (player) => player.player_id !== id,
        );
        setStore({ ...store, players: players });
      },
    },
  };
};

export default stateOfComponents;

