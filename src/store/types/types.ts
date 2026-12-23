import { User, PlayerStats, UserStats, GetTokenRequests, GetUserDispatcher, RegisterUserDispatcher, SetPlayersDispatcher, JsonString, DeletePlayersDispatcher, GetPlayersDispatcher, LoginResponse } from "./api";

type StorePlayers = PlayerStats;

type StoreUsers = UserStats;

type Store = {
  users: StoreUsers[];
  players: StorePlayers[];
};

type StateOfComponentsProps = {
  getTheStore: () => Store;
  setStore: (store: Store) => void;
};

interface FluxTypes {
  store: Store;

  actions: {
    getUserDispatcher: GetUserDispatcher;
    loginUserDispatcher: GetTokenRequests<LoginResponse | null>;
    registerUserDispatcher: RegisterUserDispatcher;
    setPlayersDispatcher: SetPlayersDispatcher;
    deletePlayersDispatcher: DeletePlayersDispatcher;
    getPlayersDispatcher: GetPlayersDispatcher;
  };
}


interface EditProfileFormProps {
  user: UserStats;
  onSave: (user: UserStats) => void;
  setUser?: (
    value: ((prevState: UserStats) => UserStats) | UserStats,
  ) => Promise<void>;
}

type OnImageUploaded = (file: string | null) => void;

interface ProfileImageProps {
  onImageUploaded: OnImageUploaded;
}

export {
  FluxTypes,
  EditProfileFormProps,
  ProfileImageProps,
  OnImageUploaded,
  Store,
  StateOfComponentsProps
};

