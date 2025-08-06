import React from 'react'
import logo from '../../../../assets/imgs/logo1.svg'
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';



export default function ResetPass() {
  let { register, formState: { errors }, handleSubmit, watch } = useForm();
  let navigate = useNavigate();
  const password = watch("password");



    const onSubmit = async (data) => {
    const payload = {
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
      seed: data.otp
    };

    try {
      let res = await axios.post("https://upskilling-egypt.com:3006/api/v1/Users/Reset", payload);
      toast.success(res.data.message);
      navigate('/login');
    } catch (error) {
      toast.error("Failed to reset password");
    }
  }

  return (
   <div className="auth-container">
       <div className="container-fluid bg-overlay">
         <div className="row vh-100 justify-content-center align-items-center">
           <div className="col-md-5 rounded-3 bg-white px-3 py-4">
             <div>
               <div className="logo-container text-center">
                 <img className='w-50' src={logo} alt="logo" />
               </div>
               <div className="title">
                 <h4>Reset Password</h4>
                 <p className="text-muted">Please Enter Your Otp  or Check Your Inbox</p>
               </div>
                <form onSubmit={handleSubmit(onSubmit)}>

                               {/* email*/}
                             <div className="input-group mb-3">
                              <span className="input-group-text" id="basic-addon1">
                               <i className="fa fa-envelope"></i>
                              </span>
                              <input {...register("email", { required: 'Mail is required', pattern: { value: /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/, message: 'Invalid email address' } })} type="email" className="form-control" placeholder="Enter your E-mail" aria-label="Username" aria-describedby="basic-addon1"></input>
                             </div>
                             {errors.email && <span className='text-danger mb-2'>{errors.email.message}</span>}
                                 {/* otp  */}
                              <div className="input-group mb-3">
                              <span className="input-group-text" id="basic-addon1">
                               <i className="fa fa-key"></i>
                              </span>
                              <input {...register("otp", { required: 'Otp is required' })} type="password" className="form-control" placeholder="Otp" aria-label="Username" aria-describedby="basic-addon1"></input>
                             </div>
                             {errors.otp && <span className='text-danger mb-2'>Otp is required</span>}

                            {/* new password */}
<div className="input-group mb-3">
  <span className="input-group-text" id="basic-addon1">
    <i className="fa fa-key"></i>
  </span>
  <input
    {...register("password", { required: 'Password is required' })}
    type="password"
    className="form-control"
    placeholder="New Password"
    aria-label="New Password"
    aria-describedby="basic-addon1"
  />
</div>
{errors.password && <span className='text-danger mb-2'>{errors.password.message}</span>}

{/* confirm new password */}
<div className="input-group mb-3">
  <span className="input-group-text" id="basic-addon1">
    <i className="fa fa-key"></i>
  </span>
  <input
    {...register("confirmPassword", {
      required: 'Please confirm your password',
      validate: (value) => value === watch("password") || "Passwords do not match"
    })}
    type="password"
    className="form-control"
    placeholder="Confirm Password"
    aria-label="Confirm Password"
    aria-describedby="basic-addon1"
  />
</div>
{errors.confirmPassword && <span className='text-danger mb-2'>{errors.confirmPassword.message}</span>}


                            
                             <button className='btn btn-success w-100'>Reset Password</button>
                           </form>
             </div>
           </div>
         </div>
       </div>
     </div>
  )
}
