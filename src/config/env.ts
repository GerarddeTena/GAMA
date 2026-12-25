import { defaultEnv, validateEnv } from './validateEnv'

export { AppEnv, AuthMode } from './validateEnv';

export const envResult = validateEnv(import.meta.env, window.location.origin, import.meta.env.DEV);
export const env = envResult.ok ? envResult.value : defaultEnv(window.location.origin);

