import React from 'react'
import { Link } from 'react-router-dom'
import Img from '../assets/logo/tripodeal_logo_ctm26.png'

function Logo() {
  return (
    <>
    <Link className=' flex items-center' to='/cab'> <img className='w-[150px] h-auto' src={Img} alt="Logo" /></Link>
    </>
  )
}

export default Logo