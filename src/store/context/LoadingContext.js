import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useState } from 'react';
const LoadingContext = createContext(undefined);
export const useLoading = () => {
    const context = useContext(LoadingContext);
    if (context === undefined) {
        throw new Error('useLoading must be used within a LoadingProvider');
    }
    return context;
};
export const LoadingProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    return (_jsx(LoadingContext.Provider, { value: { loading, setLoading }, children: children }));
};
