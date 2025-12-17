import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Assistance() {
    const [open, setOpen] = useState(false);
    const profileToggel = () => {
        setOpen(prev => !prev);
    }
    return (
        <>
            <div className='flex gap-2 items-center justify-content-center '>
                <div className="details text-right">
                    <span className='bg-[#28a745] text-white rounded px-2 py-0 inline-block text-sm'>Live Assistance</span>
                    <p className='flex '>
                        <Link to='tel:+919999331771' className='flex items-center gap-1 text-gray-600 tracking-tight'><span className='material-symbols-outlined'>call</span><span className='text-[#007bff] font-bold text-xl'>09999-331-771</span></Link>
                    </p>
                </div>
                <div className='relative'>
                    <div className='flex items-center p-0'>
                        <button onClick={profileToggel} className="icon cursor-pointer bg-[#007bff] w-[50px] h-[50px]  rounded-[50px] flex items-center relative">
                            <span className='material-symbols-outlined text-white inline-block m-auto'>person</span>
                        </button>
                        <span className='material-symbols-outlined ml-[-5px]'>{(open ? 'arrow_drop_up' : 'arrow_drop_down')}</span>
                    </div>

                    {
                        open && (
                            <div className=' absolute w-[200px] bg-white z-30 h-auto right-4 top-16 p-0 rounded border border-gray-300'>
                                <div className='flex items-center gap-2 border-b-gray-300 border-b  p-2 mb-0'>
                                    <button className="icon bg-[#007bff] w-[50px] h-[50px]  rounded-[50px] flex items-center">
                                        <span className='material-symbols-outlined text-white inline-block m-auto'>person</span>
                                    </button>
                                    <p className='text-xl '>Pawan Rana</p>
                                </div>
                                <div className='flex items-center gap-2 border-b-gray-300 border-b  p-2'>
                                    <button className="icon bg-[#007bff] w-[50px] h-[50px]  rounded-[50px] flex items-center">
                                        <span className='material-symbols-outlined text-white inline-block m-auto'>person</span>
                                    </button>
                                    <p className='text-xl '>Pawan Rana</p>
                                </div>

                            </div>
                        )
                    }
                </div>

            </div>


        </>
    )
}

export default Assistance