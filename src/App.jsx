import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './App.css'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import AuthLayout from './modules/Shared/components/AuthLayout/AuthLayout';
import Login from './modules/Auth/components/Login/Login';
import Register from  './modules/Auth/components/Register/Register';
import ForgetPass from './modules/Auth/components/ForgetPass/ForgetPass';
import ResetPass from './modules/Auth/components/ResetPass/ResetPass';
import VerifyAccount from './modules/Auth/components/VerifyAccount/VerifyAccount';
import NotFound from './modules/Shared/components/NotFound/NotFound';
import MasterLayout from './modules/Shared/components/MasterLayout/MasterLayout';
import Dashboard from './modules/Dashboard/components/Dashboard/Dashboard';
import RecipesList from './modules/Recipes/components/RecipesList/RecipesList';
import RecipesData from './modules/Recipes/components/RecipiesData/RecipesData';
import CategoriesList from './modules/Categories/components/CategoriesList/CategoriesList';
import CategoryData from './modules/Categories/components/CategoryData/CategoryData';
import FavList from './modules/Favourites/components/FavList/FavList';
import UserList from './modules/Users/components/UserList/UserList';
import { jwtDecode } from 'jwt-decode';
import ProtectedRoute from './modules/Shared/components/ProtectedRoute/ProtectedRoute';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
function App() {

    const [loginData, setLoginData] = useState(null);
    const getLoginData = ()=>{
      let encodedToken = localStorage.getItem('token');
      let decodedToken = jwtDecode(encodedToken);
      // console.log(decodedToken);
      setLoginData(decodedToken);
    }

    const logout = () => {
      localStorage.removeItem('token');
      setLoginData(null);
      <Navigate to="/login" />
    }

const routes = createBrowserRouter([
  {
    path:'' ,
    element:<AuthLayout/>,
    errorElement:<NotFound/>,
    children:[
      
        {index:true, element:<Login getLoginData={getLoginData}/>},
        {path:'login', element:<Login  getLoginData={getLoginData}/>},
        {path:'register', element:<Register/>},
        {path:'forgetpass', element:<ForgetPass/>},
        {path:'resetpass', element:<ResetPass/>},
        {path:'verifyaccount', element:<VerifyAccount/>}
      
    ]
  },
  {
    path:'dashboard',
    element:<ProtectedRoute loginData={loginData}><MasterLayout logout={logout}/></ProtectedRoute>,
    errorElement:<NotFound />,
    children: [
      {index: true, element:<Dashboard/>},
      {path:'recipes', element:<RecipesList/>},
      {path:'recipesdata', element:<RecipesData/>},
      {path:'categories', element:<CategoriesList/>},
      {path:'categorydata', element:<CategoryData/>},
      {path:'favs', element:<FavList/>},
      {path:'users', element:<UserList/>}
    ]
  }
])

  return (
    <>
      <RouterProvider router={routes} ></RouterProvider>
      <ToastContainer />
    </>
  )
}

export default App
