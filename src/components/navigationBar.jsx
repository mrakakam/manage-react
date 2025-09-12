

import logo from '../resources/images/logo.svg'

import hamburgerimg from '../resources/images/icon-hamburger.svg'

import closeimg from '../resources/images/icon-close.svg'

export default function Managenav () {

    
   
    return(
        <>
            <header>

                <nav className='flex flex-row items-start justify-between pt-[30px] pr-[40px] pb-[60px] pl-[50px] '>

                    <img src={logo} alt="Logo" />

                    <ul className='flex flex-row gap-[40px]'>

                        <li> <a href="#" className='text-blue-950 font-bold'>Pricing</a> </li>
                    
                        <li> <a href="#" className='text-blue-950 font-bold'>Product</a> </li>
                        <li> <a href="#"className='text-blue-950 font-bold'>About us</a> </li>
                        <li> <a href="#" className='text-blue-950 font-bold'>Careers</a> </li>
                        <li> <a href="#" className='text-blue-950 font-bold'>Community</a> </li>

                    </ul>

                    <button className="py-[5px] px-[20px] rounded-[20px] bg-orange-500 text-white font-bold hover:shadow-[0_4px_15px_rgba(249,115,22,0.7)] transition duration-300">Get Started</button>


                    <div className='hidden'>

                        <img src={hamburgerimg} alt="" />

                        <img src= {closeimg} alt="" />

                    </div>

                </nav>
            </header>
        </>
    )
}