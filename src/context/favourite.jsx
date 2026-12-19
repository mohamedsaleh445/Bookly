import { createContext, useState, useEffect } from "react";

export const favourite = createContext();

export default function favouriteProvider({ children }) {

    const [myfavourite, setmyfavourite] = useState(() => {
        return JSON.parse(localStorage.getItem('favourite') || '[]');
    });
    useEffect(() => {
        localStorage.setItem('favourite', JSON.stringify(myfavourite));
    }, [myfavourite]);

    function addfavourite(book) {
        setmyfavourite((prev) => {
            const exist = prev.some((item) => item.key === book.key);
            if (exist) {
                return prev
            } else {
                return [...prev, book]

            }
        })
    }

    function removefavourite(key) {
        setmyfavourite((prev) => {
            return prev.filter((item) => item.key !== key)
        })
    }


    return (
        <favourite.Provider value={{ myfavourite, addfavourite, removefavourite }}>
            {children}
        </favourite.Provider>
    );
}