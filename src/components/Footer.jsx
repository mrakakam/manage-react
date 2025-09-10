import logo from '../resources/images/logo.svg'

export const Footer =() =>{
    return (
        <>
        
            <footer>

                <div>

                    <img src={logo} alt="" />

                    <span>

                        <i class="bi bi-facebook"><a href="#">facebook</a></i>

                        <i class="bi bi-youtube"><a href="#">Youtube</a></i>

                        <i class="bi bi-twitter-x"><a href="#">X </a></i>

                        <i class="bi bi-pinterest"><a href="#">Pinterest</a></i>

                        <i class="bi bi-instagram"><a href="#">Instagram</a></i>

                    </span>

                </div>

                <div>
                      <ul className='flex flex-row gap-[40px]'>

                            <li> <a href="#" className='text-blue-950 font-bold'>Pricing</a> </li>
                    
                            <li> <a href="#" className='text-blue-950 font-bold'>Product</a> </li>

                            <li> <a href="#"className='text-blue-950 font-bold'>About us</a> </li>

                            <li> <a href="#" className='text-blue-950 font-bold'>Careers</a> </li>

                            <li> <a href="#" className='text-blue-950 font-bold'>Community</a> </li>

                    </ul>

                </div>
                
                <div>

                    <form title="email"  id="email-form">

                        <input title="email input" type="text" id="email" placeholder="Updates in your inbox..."/>

                        <button type="submit">GO</button>

                        <small></small>

                    </form>

                </div>

            </footer>
        
        </>
    )
}