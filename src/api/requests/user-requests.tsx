import {
  PostRequests, GetRequests, User as UserData, LogInCredentials, LoginResponse
} from "@store/types/api";
const serverURL = "";

export const registerUserRequests: PostRequests<UserData> = async (
  userData,
) => {
  console.log("serverURL:", serverURL);
  const response = await fetch(`${serverURL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
    mode: "cors",
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return await response.json();
};

export const logInUserRequests = async ( userData: LogInCredentials): Promise<LoginResponse | null> => {
  const response = await fetch(`${serverURL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (
    typeof data !== "object" ||
    data === null ||
    !("token" in data) ||
    typeof data.token !== "string" ||
    !("user_id" in data) ||
    typeof data.user_id !== "number"
  ) {
    throw new Error("Invalid login response: missing token or user_id");
  }

  return {
    token: data.token,
    user_id: data.user_id,
  };
};

export const getUsers: GetRequests<UserData> = async (id) => {
  const response = await fetch(`${serverURL}/user?user_id=${id}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return await response.json();
};
