'use client'
import axios from 'axios'
import { useRouter } from 'next/navigation';
import React, { useContext, useEffect, useState } from 'react'
import swal from 'sweetalert';
import { MyntraApp } from '../Context';

export default function page() {
    const [getUser, setUser] = useState({
        username: '',
        email: '',
        password: '',
        phone: '',
        otp: ''
    })

    const changeUserData = (event) => {
        let obj = { ...getUser }
        let inputName = event.target.name;
        let inputValue = event.target.value;
        obj[inputName] = inputValue

        setUser(obj)
        console.log('oops invalid', obj)

    }
    const [getTrue, setTrue] = useState(false)
    const SubmitUser = function (event) {
        event.preventDefault()
        axios.post(`http://localhost:7777/website/auth`, getUser)
            .then((ress) => {
                setTrue(true)
                swal("Thank you", "Please Enter your Correct otp", "success");

            })
            .catch((error) => {
                swal("Oops!", "Something went wrong!", `${error}`);
            })
    }

    const [getotp, setOTP] = useState(false)
    const Submit_OTP = (event) => {
        event.preventDefault()
        axios.post(`http://localhost:7777/website/verify-otp`, getUser)
            .then((ress) => {
                if (ress.data.status == 0) {
                    swal("Oops!", `${ress.data.message}`, `error`);
                }
                else {
                    setOTP(true)
                    swal("Thank you", "Welcome User SignUp Successfully done", "success");
                }


            })
    }

    let Routes = useRouter()

    useEffect(() => {
        if (getotp == true) {
            Routes.push('/user-authentication')
        }
    }, [getotp])

     const {getToken,setToken} = useContext(MyntraApp)

     useEffect(()=>{
        if(getToken!=='' || getToken!==undefined || getToken!==null){
             Routes.push('/sign-in')
        }
     },[getToken])
    return (
        <div className='bg-[#fdedf1] h-[800px] w-full p-10'>
            <div className='max-w-[420px] h-[590px] mx-auto bg-white  rounded '>
                <div>
                    <img src="https://assets.myntassets.com/f_webp,dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/2023/10/30/b7eb4f88-4a93-4b68-beac-982d29be81671698648116564-Flat_500--1-.jpg" alt="" />
                </div>
                <div>
                    <div className='p-2 text-[18px] m-2 text-[#4f515f]'>
                        <h5 className='mx-3  '><span className='font-bold'>Login</span> <span className='font-400'>or</span> <span className='font-bold'>Signup</span></h5>
                    </div>

                    {getTrue ?

                        <>

                            <form action="" onSubmit={Submit_OTP}>
                                <div class="w-full max-w-sm min-w-[200px] p-2 mx-5">
                                    <input value={getUser.otp} type='text' onChange={changeUserData} name='otp' className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-[#4f515f] px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 " placeholder="Enter your otp" />
                                </div>



                                <div className='flex items-center gap-5 mx-5 p-2'>
                                    <input type="checkbox" />
                                    <p className='text-[#4f515f] text-[14px]'>By continuing, I agree to the  & <span className='text-[#e7094fcc] font-bold'>Terms of Use</span> & <span className='text-[#e7094fcc] font-bold'>Privacy Policy </span>and I am 18 years old.</p>
                                </div>
                                <button type='submit' className='bg-[#e7094fcc] cursor-pointer hover:bg-transparent hover:border-[0.5px] border-solid border-[#e7094fcc] hover:text-[#e7094fcc] duration-75 mt-2 text-[#fff] p-2 table mb-2 mx-auto w-[300px]'>Verify OTP</button>
                            </form>


                        </>

                        :

                        <>

                            <form action="" onSubmit={SubmitUser}>
                                <div class="w-full max-w-sm min-w-[200px] p-2 mx-5">
                                    <input value={getUser.username} type='text' onChange={changeUserData} name='username' className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-[#4f515f] px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 " placeholder="Enter your Name" />
                                </div>
                                <div className="w-full max-w-sm min-w-[200px] p-2 mx-5 mt-2">
                                    <input type='email' onChange={changeUserData} value={getUser.email} name='email' className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-[#4f515f] px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 " placeholder="Enter your Email" />
                                </div>
                                <div className="w-full max-w-sm min-w-[200px] p-2 mx-5 mt-2">
                                    <input type='text' onChange={changeUserData} value={getUser.phone} name='phone' className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-[#4f515f] px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 " placeholder="Enter your Phone" />
                                </div>
                                <div className="w-full max-w-sm min-w-[200px] p-2 mx-5 mt-2">
                                    <input type='text' onChange={changeUserData} value={getUser.password} name='password' className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-[#4f515f] px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 " placeholder="Enter your Password" />
                                </div>

                                <div className='flex items-center gap-5 mx-5 p-2'>
                                    <input type="checkbox" />
                                    <p className='text-[#4f515f] text-[14px]'>By continuing, I agree to the  & <span className='text-[#e7094fcc] font-bold'>Terms of Use</span> & <span className='text-[#e7094fcc] font-bold'>Privacy Policy </span>and I am 18 years old.</p>
                                </div>
                                <button type='submit' className='bg-[#e7094fcc] cursor-pointer hover:bg-transparent hover:border-[0.5px] border-solid border-[#e7094fcc] hover:text-[#e7094fcc] duration-75 mt-2 text-[#fff] p-2 table mb-2 mx-auto w-[300px]'>Continue</button>
                            </form>

                        </>
                    }

                </div>
            </div>
        </div>
    )
}
