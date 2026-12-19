import { Link } from 'react-router-dom'
import { user } from "../context/user"
import { useContext } from 'react'
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { useState } from 'react';



export default function Login() {
    const navigate = useNavigate()
    const [errormsg, seterrormsg] = useState(false)

    const { Userinfo } = useContext(user)

    const initialValues = {
        username: "",
        password: "",
    }
    const formik = useFormik({
        initialValues,
        onSubmit: handleLogin,
    });
    function handleLogin(values) {
        if (Userinfo &&
            Userinfo.username === values.username &&
            Userinfo.password === values.password) {
            navigate('/')
        } else {
            console.log("Invalid email or password")
            seterrormsg(true)
        }

    }

    return (
        <div className="login">
            <div className='border-2 p-2 w-2/3 justify-center rounded-lg'>
                <h1 className='text-center py-2 text-2xl font-bold text-green-800 capitalize'>login</h1>
                <form className='flex flex-col gap-5 p-5' onSubmit={formik.handleSubmit}>
                    <label className='capitalize font-semibold' htmlFor="username">username</label>
                    <input onChange={formik.handleChange}
                        value={formik.values.username}
                        onBlur={formik.handleBlur}
                        className='input' type="text" name="username" id="username" />
                    <label className='capitalize font-semibold' htmlFor="password">password</label>
                    <input onChange={formik.handleChange}
                        value={formik.values.password}
                        onBlur={formik.handleBlur}
                        className='input' type="password" name="password" id="password" />
                    <h3>if you don't have account <span className='text-green-600 font-bold'><Link to={'/signup'}>Sign up</Link></span></h3>
                    <button type='submit' className='mainbtn'>Log In</button>
                </form>
                <div>
                    {errormsg ? <p className='text-center text-red-600'>Invalid email or password</p> : <p></p>}
                </div>
            </div>
        </div>
    )
}
