import Login from "../page/login/login";
import {createBrowserRouter} from "react-router";
import {Navigate} from "react-router-dom";
import Retrieve from "../page/newpwd/newpwd";
import Register from "../page/register/register";
import Error from "../page/Error";
const router = createBrowserRouter([
  // {
  //   path:'/',
  //   element: <App/>
  // },
  {
    path:'/login',
    element:<Login/>
  },
  {
    path:'/',
    element: <Navigate to="/login" replace />
  },
  {
    path:'/retrieve',
    element: <Retrieve />
  },
  {
    path:'/register',
    element: <Register />
  },
  {
    path:'*',
    element: <Navigate to="/error" replace />
  },
  {
    path:'/error',
    element: <Error />
  },

])
export default router