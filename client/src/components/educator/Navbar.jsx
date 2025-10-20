import React from 'react'
import { dummyEducatorData } from '../../assets/assets';
import { UserButton,useUser } from '@clerk/clerk-react';
import { assets } from '../../assets/assets';


const Navbar = () => {
 const educatorData=dummyEducatorData
 const {user}=useUser()
  return (
    <div className='flex items-center justify-between px-4 md:px-8 border-b border-gray-500 py-3' >
      <link to='/'>
      <img src={assets.logo} alt="logo" className='w-28 lg:w-32' />
      </link>
      <div>
        <p>Hi! {user ? user.fullName : 'developers'}</p>{
          user ? <userButton/> : <img  className='max-w-8' src={assets.profile_img} alt="" />
        }
      </div>
    </div>
  )
}

export default Navbar