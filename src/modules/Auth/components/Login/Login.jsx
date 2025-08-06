import React from 'react'   
import logo from '../../../../assets/imgs/logo1.svg'
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Login({ getLoginData }) {

  let { register, formState: { errors } , handleSubmit} = useForm();
  let navigate = useNavigate();
  
  const onSubmit = async (data) => {
    try{
      let response = await axios.post('https://upskilling-egypt.com:3006/api/v1/Users/Login',data);
      localStorage.setItem('token', response.data.token);
      getLoginData();
      toast.success("Logged in successfully!");
      navigate('/dashboard');
    } catch(error){
      console.log(error);
      const msg = error.response?.data?.message || "Login failed, please try again.";
      toast.error(msg);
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
              <h4>Log In</h4>
              <p className='text-muted'>Welcome Back! Please enter your details</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)}>

              {/* email */}
              <div className="input-group mb-3">
               <span className="input-group-text" id="basic-addon1">
                <i className="fa fa-envelope"></i>
               </span>
               <input {...register("email", { required: 'Mail is required', pattern: { value: /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/, message: 'Invalid email address' } })} type="email" className="form-control" placeholder="Enter your E-mail" aria-label="Username" aria-describedby="basic-addon1"></input>
              </div>
              {errors.email && <span className='text-danger mb-2'>{errors.email.message}</span>}

              {/* password   @Password123!  John@1234  */}
               <div className="input-group mb-3">
               <span className="input-group-text" id="basic-addon1">
                <i className="fa fa-key"></i>
               </span>
               <input {...register("password", { required: 'Password is required' })} type="password" className="form-control" placeholder="Password" aria-label="Username" aria-describedby="basic-addon1"></input>
              </div>
              {errors.password && <span className='text-danger mb-2'>Password is required</span>}

              {/* links*/}
              <div className="link d-flex justify-content-between my-2 ">
                <Link to='/register' className='text-black text-decoration-none'>Register Now?</Link>
                <Link to='/forgetpass' className='text-success text-decoration-none'>Forgot Password?</Link>
              </div>
              <button className='btn btn-success w-100'>Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}
