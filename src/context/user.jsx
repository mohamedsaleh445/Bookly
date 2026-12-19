import { useState } from "react";
import { createContext } from "react";


export const user = createContext()

export default function UserProvider({ children }) {

    const userdata = JSON.parse(localStorage.getItem("userinfo"))
    const [Userinfo, setUserinfo] = useState(userdata) || ''



    function setUserData(values) {
        console.log(values)
        localStorage.setItem('userinfo', JSON.stringify(values))
        console.log(userdata);
        setUserinfo(values)
        console.log('====================================');
        console.log(Userinfo);
        console.log('====================================');
    }
    function checkLogin() {
        const user = JSON.parse(localStorage.getItem("userinfo"))
        if (user) {
            setUserinfo(user)
        }

    }



    return (
        <user.Provider value={{ setUserData, Userinfo, checkLogin }}>
            {children}
        </user.Provider>
    )
}