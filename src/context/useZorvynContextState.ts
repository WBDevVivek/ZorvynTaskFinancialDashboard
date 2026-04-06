



import { ZorvynAllState } from "./ZorvynContextProvider";

export const useZorvynContextState = () => {
    const context = ZorvynAllState();

    if (!context) {
        throw new Error("useZorvyn must be used within ZorvynProvider");
    }

    return context;
};