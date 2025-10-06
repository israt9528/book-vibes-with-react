import React from 'react';
import './Navbar.css'
import '../../index.css'
import { Link } from 'react-router';

const Navbar = () => {
 
   const links =  <>
      <Link to='/'><li className='p-2'>Home</li></Link>
      <Link to='/listedBooks'><li className='p-2'>Listed Books</li></Link>
      <Link to='/about'><li className='p-2'>Pages to Read</li></Link>
    </>
   

    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm fontStyle2">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <a className=" text-3xl font-bold">Book Vibe</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 space-x-3">
      {links}
    </ul>
  </div>
  <div className="navbar-end space-x-4 ">
    <a className="btn bg-[#23BE0A] text-white rounded">Sign In</a>
    <a className="btn bg-[#59C6D2] text-white rounded">Sign Up</a>
  </div>
</div>
        </div>
    );
};

export default Navbar;