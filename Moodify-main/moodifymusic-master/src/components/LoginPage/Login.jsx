import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import { Navigate } from 'react-router-dom'
const Login = () => {

    const [username,setUsername] = useState('')
    const [password, setpassword] = useState('')
    const [showSubmitErrMsg, setShowSubmitErrMsg] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')
    const navigate = useNavigate()


    function handleUsername(event) {
        setUsername(event.target.value)
    }
    function handlePassword(event) {
        setpassword(event.target.value)
    }

    function onSubmitSucess(jwtToken) {
        Cookies.set('jwt_token',jwtToken,{expires:30})
        navigate('/home', {replace:true})
    }
    function onSubmitFailure(errorMsg) {
        setShowSubmitErrMsg(true)
        setErrorMsg(errorMsg)
    }

    const submitForm = async event => {
        event.preventDefault()
        const userDetails = {username, password}
        const apiUrl='https://apis.ccbp.in/login'
        const options = {
            method: 'POST',
            body: JSON.stringify(userDetails),
        }
        const response = await fetch(apiUrl,options)
        const data = await response.json()
        if(response.ok === true) {
            onSubmitSucess(data.jwt_token)
        }else {
            onSubmitFailure(data.error_msg)
        }

    }

    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
        return <Navigate to='/home' replace/>
    }

  return (
    <div className='min-h-screen w-full m-auto pt-30 px-4 sm:pt-20 sm:px-6 md:pt-30 md:px-10 bg-gradient-to-b from-[#2a2a2a] via-[#1c1c1c] to-black'>
    <form className='bg-gradient-to-t from-[#1c1c1c] via-[#2a2a2a] to-black p-6 sm:p-8 max-w-md sm:max-w-lg md:max-w-xl mx-auto flex flex-col justify-evenly shadow-xl text-white rounded-md gap-4' onSubmit={submitForm}>
    <img src='https://w0.peakpx.com/wallpaper/601/350/HD-wallpaper-spotify-black-white.jpg' alt='app-logo' className='w-20 sm:w-24 md:w-25 mx-auto rounded'/>
    <h1 className='text-2xl sm:text-2xl font-bold text-center mb-6'>LOGIN TO MOODIFY</h1>
    <label htmlFor='username' className='font-semibold block mb-1'>USERNAME</label>
    <input type='text' placeholder='username' id='username' required className='border rounded bg-transparent p-3 w-full focus:outline-none' onChange={handleUsername}/>
    <label htmlFor='password' className='font-semibold block mb-1'>PASSWORD</label>
    <input type='password' placeholder='password' id='password' required className='border rounded bg-transparent p-3 w-full focus:outline-none' onChange={handlePassword}/>
    {showSubmitErrMsg && <p className='text-red-500 mt-2 text-sm text-center'>⚠ {errorMsg}</p>}
    <button type='submit' className='bg-white text-black p-3 rounded-md font-bold text-xl w-full sm:w-auto hover:scale-105 transition-transform cursor-pointer'>Login</button>
  </form>
</div>

  )
}

export default Login 