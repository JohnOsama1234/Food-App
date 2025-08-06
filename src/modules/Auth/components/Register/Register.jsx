import React from 'react'
import logo from '../../../../assets/imgs/logo1.svg'
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
export default function Register() {
  let { register, formState: { errors } , handleSubmit , watch} = useForm();
  const password = watch("password");
    const onSubmit = (data) => {
      console.log(data);
  
      try{
        
  
      } catch(error){
  
      }
    }
  return (
     <div className="auth-container">
        <div className="container-fluid register-overlay">
          <div className="row vh-100 justify-content-center align-items-center">
            <div className="col-md-5 rounded-3 bg-white px-3 py-4">
              <div>
                <div className="logo-container text-center">
                  <img className='w-50' src={logo} alt="logo" />
                </div>
                <div className="title">
                  <h4>Register</h4>
                  <p className="text-muted">Welcome Back! Please enter your details</p>
                </div>


               <form onSubmit={handleSubmit(onSubmit)}>

  <div className="row">
    {/* Left Side */}
    <div className="col-md-6 px-2">
      {/* Username */}
      <div className="input-group mb-3">
        <span className="input-group-text"><i className="fa fa-user"></i></span>
        <input
          {...register("username", {
            required: 'UserName is required',
            pattern: {
              value: /^[a-zA-Z0-9_-]{3,16}$/,
              message: 'Invalid UserName'
            }
          })}
          type="text"
          className="form-control"
          placeholder="UserName"
        />
      </div>
      {errors.username && <span className="text-danger mb-2">{errors.username.message}</span>}

      {/* Country */}
      <div className="input-group mb-3">
        <span className="input-group-text"><i className="fa fa-globe"></i></span>
        <input
          {...register("country", {
            required: 'Country is required',
            pattern: {
              value: /^[a-zA-Z0-9_-]{3,16}$/,
              message: 'Invalid Country'
            }
          })}
          type="text"
          className="form-control"
          placeholder="Country"
        />
      </div>
      {errors.country && <span className="text-danger mb-2">{errors.country.message}</span>}

      {/* Password */}
      <div className="input-group mb-3">
        <span className="input-group-text"><i className="fa fa-key"></i></span>
        <input
          {...register("password", { required: 'Password is required' ,minLength: {
        value: 6,
        message: 'Password must be at least 6 characters'
      }})}
          type="password"
          className="form-control"
          placeholder="Password"
        />
      </div>
      {errors.password && <span className="text-danger mb-2">{errors.password.message}</span>}
    </div>

    {/* Right Side */}
    <div className="col-md-6 px-2">
      {/* Email */}
      <div className="input-group mb-3">
        <span className="input-group-text"><i className="fa fa-envelope"></i></span>
        <input
          {...register("email", {
            required: 'Email is required',
            pattern: {
              value: /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/,
              message: 'Invalid email address'
            }
          })}
          type="email"
          className="form-control"
          placeholder="Enter your E-mail"
        />
      </div>
      {errors.email && <span className="text-danger mb-2">{errors.email.message}</span>}

      {/* Phone Number */}
      <div className="input-group mb-3">
        <span className="input-group-text"><i className="fa fa-phone"></i></span>
        <input
          {...register("phone", {
            required: 'Phone number is required',
            pattern: {
              value: /^[0-9]{10}$/,
              message: 'Invalid phone number'
            }
          })}
          type="text"
          className="form-control"
          placeholder="PhoneNumber"
        />
      </div>
      {errors.phone && <span className="text-danger mb-2">{errors.phone.message}</span>}

      {/* Confirm Password */}
      <div className="input-group mb-3">
        <span className="input-group-text"><i className="fa fa-key"></i></span>
        <input
          {...register("confirmPassword", { required: 'Confirm password is required', validate: value =>
      value === password || 'Passwords do not match' })}
          type="password"
          className="form-control"
          placeholder="Confirm-password"
        />
      </div>
      {errors.confirmPassword && <span className="text-danger mb-2">{errors.confirmPassword.message}</span>}

      {/* Login Now Link */}
      <div className="d-flex justify-content-end mb-2">
        <Link to='/login' className='text-success text-decoration-none'>Login Now?</Link>
      </div>
    </div>
  </div>

  <button className="btn btn-success w-100">Register</button>
</form>

              </div>
            </div>
          </div>
        </div>
      </div>
  )
}
