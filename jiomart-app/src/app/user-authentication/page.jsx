'use client'
import axios from 'axios';
import { useRouter } from 'next/navigation';
import React, { useContext, useEffect, useState } from 'react'
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import swal from 'sweetalert';
import { MyntraApp } from '../Context';


export default function page() {
    const {getToken,setToken} = useContext(MyntraApp)
    const [getLogin,setLogin] = useState({
        email:'',
        password:''
    })
    const changeLoginData = function(event){
          let obj = {...getLogin}
          let inputName = event.target.name;
          let inputValue = event.target.value;
          obj[inputName] = inputValue
          setLogin(obj)
          console.log(obj)
    }

    const [getSuccess , setSuccess] = useState (false)
    const UserAuthentication = (event)=>{
          event.preventDefault()
          axios.post(`http://localhost:7777/website/login-authentication`,getLogin)
          .then((ress)=>{
            if(ress.data.status==1){
             
                  setSuccess(true)  
                  swal("Yeah..!", `${ress.data.message}`, "success");
                  setToken(ress.data.token)
                  console.log('your token', getToken)
            }
            else{
                  swal("Oo No!", `${ress.data.message}`, "error"); 
            }
             
              

          })
    }

    const Redirect = useRouter()
    useEffect(()=>{
         if(getSuccess==true){
             Redirect.push('/')
         }
    },[getSuccess])

   /*  useEffect(()=>{
        if(getToken!=='' || getToken!==undefined || getToken!==null){
             Redirect.push('/')
        }
    },[getToken]) */
  return (
    <div>
        <div className='bg-[#fdedf1] h-[800px] w-full p-10'>
            <div className='max-w-[420px] h-[590px] mx-auto bg-white  rounded '>
                <div>
                    <img src="https://assets.myntassets.com/f_webp,dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/2023/10/30/b7eb4f88-4a93-4b68-beac-982d29be81671698648116564-Flat_500--1-.jpg" alt="" />
                </div>
                <div>
                    <div className='p-2 text-[18px] m-2 text-[#4f515f]'>
                        <h5 className='mx-3  '><span className='font-bold'>Login</span> </h5>
                    </div>

                      
                      <>

                       <form action="" onSubmit={UserAuthentication}>
                        <div class="w-full max-w-sm min-w-[200px] p-2 mx-5">
                            <input autoFocus onChange={changeLoginData} value={getLogin.email} type='text'  name='email' className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-[#4f515f] px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 " placeholder="Enter your email" />
                        </div>
                        <div className="w-full max-w-sm min-w-[200px] p-2 mx-5 mt-2">
                            <input onChange={changeLoginData} value={getLogin.password} type='text'  name='password' className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-[#4f515f] px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 " placeholder="Enter your password" />
                        </div>
                       
                        
                        <div className='flex items-center gap-5 mx-5 p-2'>
                            <input type="checkbox" />
                            <p className='text-[#4f515f] text-[14px]'>By continuing, I agree to the  & <span className='text-[#e7094fcc] font-bold'>Terms of Use</span> & <span className='text-[#e7094fcc] font-bold'>Privacy Policy </span>and I am 18 years old.</p>
                        </div>
                        <button type='submit' className='bg-[#e7094fcc]  cursor-pointer  mt-2 text-[#fff] p-2 flex items-center justify-center mb-2 mx-auto gap-4 w-[300px]'>Login
                            <MdKeyboardDoubleArrowRight className='text-white text-[30px] '/>

                        </button>

                        <div className='m-4'>
                            <p className='text-[#4f515f] text-[14px] text-center'>Have trouble login?</p>
                        </div>
                    </form>
                      
                      </>
                   
                    
                </div>
            </div>
        </div>
    </div>
  )
}
