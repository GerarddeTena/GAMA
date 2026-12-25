import { ComponentType, createContext, useContext, useRef, useState } from "react";
import stateOfComponents from "@store/Flux";
import { FluxTypes, Store } from "@store/types/types";

export const Context = createContext<FluxTypes | null>(null);

export const useAppContext = (): FluxTypes => {
    const context = useContext(Context);
    if (!context) {
        throw new Error("useAppContext must be used within a Context.Provider");
    }
    return context;
}

const InjectContext = <P extends object>(ComponentToInjectContext: ComponentType<P>) => {
    const Container = (props: P) => {
        const stateRef = useRef<FluxTypes | null>(null);
        const [state, setState] = useState<FluxTypes>(() => stateOfComponents({
            getTheStore: () => {
                if (!stateRef.current) throw new Error("State is not initialized yet");
                return stateRef.current.store;
            },
            setStore: (updatedStore: Store) => {
                setState((prevState) => ({
                    store: { ...prevState.store, ...updatedStore },
                    actions: { ...prevState.actions }
                }));
            }
        }));

        return (
            <Context.Provider value={state}>
                <ComponentToInjectContext {...props} />
            </Context.Provider>
        )
    }
    return Container;
}
export default InjectContext;