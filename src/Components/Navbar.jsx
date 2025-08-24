import {Button, Navbar as HeroUiNavbar, NavbarBrand, NavbarContent, NavbarItem} from "@heroui/react";
import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { CounterContext } from "../Context/CounterContext";
import { AuthContext } from '../Context/AuthContext';


export default function Navbar() {

  let {isLoggedIn ,setIsLoggedIn,setUserData} = useContext(AuthContext)
  const navigate = useNavigate()
  function logOut(){
    localStorage.removeItem('token');
    setIsLoggedIn(null)
    setUserData(null)
    navigate('/login')
  }
  let {counter} = useContext(CounterContext)
  return (
    <HeroUiNavbar>
      <NavbarBrand>
        <Link to={'/'} className="font-bold text-inherit">Linked Posts {counter}</Link>
      </NavbarBrand>
      <NavbarContent className="hidden sm:flex gap-4" justify="end"> {isLoggedIn? <>
    
        <NavbarItem onClick={logOut}>
            Logout
        </NavbarItem>

      <NavbarItem>
        <NavLink to={'/profile'}>profile</NavLink>
      </NavbarItem>
      </>:
      <>
      <NavbarItem>
        <NavLink to={'/register'}>sign Up</NavLink>
      </NavbarItem>
            <NavbarItem>
        <NavLink to={'/login'}>Sign In</NavLink>
      </NavbarItem>
      </>
}
    </NavbarContent>
    </HeroUiNavbar> 

  )
}

