import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth0 } from "@auth0/auth0-react";

import { BsCart4 } from 'react-icons/bs'



function Nav(props) {

  const { loginWithRedirect , logout , isAuthenticated , user} = useAuth0();

  return (
    <div className=' flex  justify-evenly text-white bg-black shadow-3xl fixed w-full mb-20'>
      <div>
        <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVz_-_FEpsfvRdUAYKJLhWoMTVUadbmMd_NeS1MJHPA4ZX5v6altcL83qHDQcR9WvXeZA&usqp=CAU' alt='Error' width={50} height={50} />
      </div>

      <div>
        
        <nav>

          <ul className='flex gap-4 mt-3 text-white'>

            <li>
              <NavLink to="/">
                Home
              </NavLink>
            </li>

            <li className=' relative flex text-3xl'>

              <NavLink to="/cartitem">
                <div className=' absolute '>
                <BsCart4></BsCart4></div>
              </NavLink>
              <sup className='ml-7 w-5 h-6 bg-green-600  rounded-full text-base text-center '>{props.count}</sup>
            </li>

            <li>
              <NavLink to="/contactus">
                Contact 
              </NavLink>
            </li>

            <div className=' flex-col ml-6 '>

            {/* <li className=' ml-5'>
              {
                isAuthenticated ?  <img src={user.picture} alt={user.name}  className=' w-6 h-6 rounded-2xl'/>: <p></p>
              }
            </li> */}
            <li >
              {
                isAuthenticated ? <p> {user.name}</p>: <p></p>
              }

            </li>
            </div>

            <li>
              {
                isAuthenticated ? <button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })} className=' bg-red-500 p-1 rounded-lg'>
                Log Out
              </button> : <button onClick={() => loginWithRedirect()}>Log In</button>
              }
           
            </li>

          </ul>

        </nav>

      </div>
    </div>
  )
}

export default Nav
