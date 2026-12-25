type JsonString<T> = string & { __jsonStringBrand: T };

interface User {
  user_id: number;
  user_name: string;
  user_email: string;
  user_password: string;
}

interface UserStats extends User {
  profilePic: string | undefined;
  user_bio: string;
  user_level: number;
}

interface UserToken extends User {
  token: string;
}

interface Player {
  player_id: number;
  player_name: string;
  player_type: string[];
  player_level: number;
}

interface PlayerStats extends Player {
  player_weight: number,
  player_strength: number,
  player_speed: number,
  player_agility: number,
  player_endurance: number,
  player_score: number
}


// API Requests:
type PostRequests<T> = (data: Partial<T>) => Promise<T> | null;
type GetTokenRequests<T> = (data: LogInCredentials) => Promise<T>;
type GetRequests<T> = (id?: number) => Promise<T>;
type DeleteRequests = (id: number) => Promise<void>;
export interface LoginResponse {
  token: string;
  user_id: number;
}
// Dispatchers:
type LogInCredentials = Pick<User, "user_email" | "user_password">;
type GetUserDispatcher = (id: number) => Promise<void>;
type RegisterUserDispatcher = (userData: Partial<User>) => Promise<User | null>;
type SetPlayersDispatcher = (playerData: Player) => Promise<void>;
type GetPlayersDispatcher = (id: number) => Promise<void>;
type DeletePlayersDispatcher = (id: number) => Promise<void>;

export { User, Player, UserStats, UserToken, PlayerStats, PostRequests, GetRequests, DeleteRequests, GetTokenRequests, JsonString, GetUserDispatcher, SetPlayersDispatcher, LogInCredentials, RegisterUserDispatcher, GetPlayersDispatcher, DeletePlayersDispatcher };
