import logo from '../resources/images/logo.svg'

export const Footer =() =>{
    return (
        <>
        
            <footer className='flex flex-row items-center justify-center gap-[170px] bg-blue-950 mt-[-30px] p-[30px]'>

                <div className='flex flex-col items-center justify-center gap-[80px]'>

                    <img src={logo} alt="" className="invert brightness-0"/>

                    <span className='flex flex-row items-center justify-center gap-[20px]'>

                        <i className ="bi bi-facebook text-white"></i>

                        <i className="bi bi-youtube text-white"></i>

                        <i className ="bi bi-twitter-x text-white"></i>

                        <i className="bi bi-pinterest text-white"></i>

                        <i className="bi bi-instagram text-white"></i>

                    </span>

                </div>

                <div className='flex flex-row items-center justify-center  gap-[50px] '>

                      <ul className='flex flex-col gap-[20px]'>

                            <li> <a href="#" className='text-white font-bold'>Home</a> </li>
                    
                            <li> <a href="#" className='text-white font-bold'>Pricing</a> </li>

                            <li> <a href="#"className= ' text-white  font-bold'>Products</a> </li>

                            <li> <a href="#" className='text-white font-bold'>About us</a> </li>

                    </ul>

                      <ul className='flex flex-col gap-[40px]'>

                            <li> <a href="#" className='text-white font-bold'>Careers</a> </li>
                    
                            <li> <a href="#" className='text-white font-bold'>Community</a> </li>

                            <li> <a href="#"className= ' text-white  font-bold'>Privacy Policy</a> </li>

                           
                    </ul>

                </div>
                
                <div>

                    <form title="email"  id="email-form" className='flex flex-row items-center gap-[20px]'>

                        <input title="email input" type="text" id="email" placeholder="Updates in your inbox..." className="px-[8px] py-[10px] rounded-[40px] border border-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-[whitesmoke]"/>

                        <button type="submit" className='bg-orange-500 py-[3px] px-[15px] rounded-[20px] font-bold text-white'>GO</button>

                        <small></small>

                    </form>

                </div>

            </footer>
        
        </>
    )
}