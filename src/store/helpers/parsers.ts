import { User } from "../types/api";
const isJson = (value: unknown): value is Record<string, unknown> => {
    return typeof value === "object" && value !== null;
}

const isUser = (value: unknown): value is User => {
    return isJson(value) &&
        typeof value.user_id === "number" &&
        typeof value.user_name === "string" &&
        typeof value.user_email === "string" &&
        typeof value.user_password === "string";
}

export { isJson, isUser };