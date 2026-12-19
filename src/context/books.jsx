import { createContext } from "react";

export const BookApi = createContext();

export default function BookApiProvider({ children }) {





    return (
        <BookApi.Provider value={{}}>
            {children}
        </BookApi.Provider>
    );
}