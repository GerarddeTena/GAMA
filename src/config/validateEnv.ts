import common from "./config-responses/common.json";

type EnvValues = Partial<Record<`VITE_${string}`, string>>;
export type AuthMode = 'Development' | 'Production';

export type EnvRes = { ok: true; value: AppEnv } | { ok: false; error: string; };

export interface AppEnv {
    apiBaseUrl: string;
    authMode: AuthMode;
    apiScope: string;
    validateToken: string;
    userReq: {
        get: string;
        post: string;
    },
    playerReq: {
        get: string;
        post: string;
        patch: string;
        delete: string;
    }
}

export const defaultEnv = (origin: string): AppEnv => ({
    apiBaseUrl: '/api/v1',
    authMode: 'Development',
    apiScope: '#',
    validateToken: '#',
    userReq: {
        get: '#',
        post: '#'
    },
    playerReq: {
        get: '#',
        post: '#',
        patch: '#',
        delete: '#'
    }

});

export const validateEnv = (values: EnvValues, origin: string, development: boolean): EnvRes => {
    const authMode = values.VITE_AUTH_MODE?.trim() || 'Production';

    if (authMode !== 'Production' && authMode !== 'Development') { return { ok: false, error: common.startup.invalidMode } }
    if (authMode == 'Development' && !development) { return { ok: false, error: common.startup.devUnavailable }}
    // Prod environment pending... 

    return {
        ok: true, 
        value: {
            apiBaseUrl: values.VITE_API_URL?.trim() ?? '',
            authMode: values.VITE_AUTH_MODE as AuthMode,
            apiScope: values.VITE_API_SCOPE?.trim() ?? '',
            validateToken: values.VITE_VALIDATE_TOKEN_URL?.trim() ?? '',
            userReq: {
                get: values.VITE_GET_USER_URL?.trim() ?? '',
                post: values.VITE_POST_USER_URL?.trim() ?? '',
            },
            playerReq: {

                get: values.VITE_GET_PLAYER_URL?.trim() ?? '',
                post: values.VITE_POST_PLAYER_URL?.trim() ?? '',
                patch: values.VITE_PATCH_PLAYER_URL?.trim() ?? '',
                delete: values.VITE_DELETE_PLAYER_URL?.trim() ?? ''
            }

        }
    }
}