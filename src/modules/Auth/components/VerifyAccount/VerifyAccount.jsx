import React from 'react'
import logo from '../../../../assets/imgs/logo1.svg'
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
export default function VerifyAccount() {

   let { register, formState: { errors } , handleSubmit} = useForm();
    const onSubmit = (data) => {
      console.log(data);
  
      try{
        
  
      } catch(error){
  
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
                   <h4>Verify Account</h4>
                   <p className="text-muted">Please Enter Your Otp  or Check Your Inbox</p>
                 </div>
                 <form onSubmit={handleSubmit(onSubmit)}>

                  {/* email  */}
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

              
              <button className='btn btn-success w-100'>Login</button>
            </form>
               </div>
             </div>
           </div>
         </div>
       </div>
  )
}
