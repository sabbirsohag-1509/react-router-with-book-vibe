import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {

    const navlink = <> 

        <div className='lg:flex gap-7'> 

        <NavLink to='/' className={({isActive, isPending})=> 
          isPending?'pending':isActive?'active':''
        } >Home</NavLink>
        <NavLink to='/readList'>Listed Books</NavLink>
        <NavLink to='/pagesToRead'>Pages to Read</NavLink>
        <NavLink to='/about'>About</NavLink>

        </div>
    </>

    return (
        <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">

              <li>{navlink}</li>

            </ul>
          </div>
          <Link to='/'> 
          <a className="btn btn-ghost text-2xl font-semibold">Book Vibe</a>
          </Link>
        </div>
  <div className="navbar-center hidden lg:flex ">
    <ul>

      <li>{navlink}</li>

    </ul>
  </div>
  <div className="navbar-end flex gap-5">
    <a className="btn bg-[#23BE0A] text-white rounded-lg">Sign In</a>
    <a className="btn bg-[#59C6D2] text-white rounded-lg">Sign Up</a>
  </div>
</div>
      
    );
};

export default Navbar;