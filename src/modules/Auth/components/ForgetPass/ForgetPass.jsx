import React from 'react'
import logo from '../../../../assets/imgs/logo1.svg'
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';


export default function ForgetPass() {
  
  let { register, formState: { errors } , handleSubmit} = useForm();
    let navigate = useNavigate();

    const onSubmit = async (data) => {
    try {
      let res = await axios.post("https://upskilling-egypt.com:3006/api/v1/Users/Reset/Request", data);
      toast.success(res.data.message);
      navigate('/resetpass');
    } catch (error) {
      toast.error("Something went wrong, please try again");
    }
  }
  return (
     <div className="auth-container">
             <div className="container-fluid bg-overlay">
               <div className="row vh-100 justify-content-center align-items-center">
                 <div className="col-md-5 rounded-3 bg-white px-5 py-4">
                   <div>
                     <div className="logo-container text-center">
                       <img className='w-50' src={logo} alt="logo" />
                     </div>
                     <div className="title">
                       <h4>Forgot Your Password?</h4>
                       <p className='text-muted'>No worries! Please enter your email and we will send a password reset link </p>
                     </div>
                     <form onSubmit={handleSubmit(onSubmit)} className='mt-5 '>
                                  <div className="input-group mb-3">
                                   <span className="input-group-text" id="basic-addon1">
                                    <i className="fa fa-envelope"></i>
                                   </span>
                                   <input {...register("email", { required: 'Mail is required', pattern: { value: /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/, message: 'Invalid email address' } })} type="email" className="form-control" placeholder="Enter your E-mail" aria-label="Username" aria-describedby="basic-addon1"></input>
                                  </div>
                                  {errors.email && <span className='text-danger mb-2'>{errors.email.message}</span>}
                                  <button className='btn btn-success w-100 mt-5 '>Submit</button>

                      </form>
                   </div>
                 </div>
               </div>
             </div>
           </div>
  )
}
