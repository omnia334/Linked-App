import { createBrowserRouter, RouterProvider } from "react-router-dom"
import MainLayout from "./Layout/MainLayout"
import AuthLayout from "./Layout/AuthLayout"
import FeedPage from "./Pages/FeedPage"
import Profile from "./Pages/Profile"
import PostDetails from "./Pages/PostDetails"
import Login from "./Pages/Login"
import Register from "./Pages/Register"
import ProtectedRoute from "./Layout/ProtectedRoute"
import AuthProtectedRoute from "./Layout/AuthProtectedRoute"




const router=createBrowserRouter([
  {path:'',element:<MainLayout/> ,children:[
    {index:true , element: <ProtectedRoute><FeedPage/></ProtectedRoute>},
    {path:'profile' , element: <ProtectedRoute><Profile/></ProtectedRoute>},
    {path:'post-deatails/:id', element: <ProtectedRoute><PostDetails/></ProtectedRoute>},

  ]},
  {path:'',element:<AuthLayout/> ,children:[
    {path:'Login' , element: <AuthProtectedRoute><Login/></AuthProtectedRoute>},
    {path:'register', element: <AuthProtectedRoute><Register/></AuthProtectedRoute>},


  ]}

])
export default function App() {
  return (
    <>
    <RouterProvider router={router} />
    </>
  )
}
