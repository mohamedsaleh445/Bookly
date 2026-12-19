import { useFormik } from 'formik'
import { useContext } from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import * as Yup from "yup"
import { user } from "../context/user"




export default function Signup() {
    const navigate = useNavigate()
    const { setUserData } = useContext(user)
    const initialValues = {
        username: '',
        email: '',
        password: '',
        repassword: ''
    }
    const validationSchema = Yup.object({
        username: Yup.string()
            .min(3, "Username must be at least 3 characters")
            .max(15, "Username must not exceed 15 characters")
            .required("Username is required"),

        email: Yup.string()
            .email("Invalid email address")
            .required("Email is required"),

        password: Yup.string()
            .matches(
                /^[A-Z][a-z0-9]{2,10}$/,
                "Password must start with a capital letter and contain 6-11 characters"
            )
            .required("Password is required"),

        repassword: Yup.string()
            .oneOf([Yup.ref("password")], "Passwords don't match")
            .required("Please confirm your password"),
    })
    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit: handleRegister
    })

    function handleRegister(values) {
        setUserData(values)
        navigate('/login')

    }



    return (
        <div className="login">
            <div className='border-2 p-2 w-2/3 justify-center rounded-lg'>
                <h1 className='text-center py-2 text-2xl font-bold text-green-800 capitalize'>Sign Up</h1>
                <form onSubmit={formik.handleSubmit} className='flex flex-col gap-5 p-5'>
                    <label className='capitalize font-semibold' htmlFor="username">username</label>
                    <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.username} className='input' type="text" name="username" id="username" />
                    {formik.errors.username && formik.touched.username && (
                        <p className="text-red-500 mx-6 text-sm">{formik.errors.username}</p>
                    )}
                    <label className='capitalize font-semibold' htmlFor="email">E-Mail</label>
                    <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.email} className='input' type="email" name="email" id="email" />
                    {formik.errors.email && formik.touched.email && (
                        <p className="text-red-500 mx-6 text-sm">{formik.errors.email}</p>
                    )}
                    <label className='capitalize font-semibold' htmlFor="password">password</label>
                    <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.password} className='input' type="password" name="password" id="password" />
                    {formik.errors.password && formik.touched.password && (
                        <p className="text-red-500 mx-6 text-sm">{formik.errors.password}</p>
                    )}
                    <label className='capitalize font-semibold' htmlFor="repassword">Re-password</label>
                    <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.repassword} className='input' type="password" name="repassword" id="repassword" />
                    {formik.errors.repassword && formik.touched.repassword && (
                        <p className="text-red-500 mx-6 text-sm">{formik.errors.repassword}</p>
                    )}
                    <h2>already have account .. <span className='text-green-600 font-bold'><Link to={'/login'}>log in</Link></span></h2>
                    <button
                        type='submit' className='mainbtn text-center'>sign up</button>
                </form>
            </div>
        </div>
    )
}
