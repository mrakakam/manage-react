
import Heroimg from '../resources/images/illustration-intro.svg'

export  const Herosection = () => {
  return (
    <>

    <section className='flex flex-row items-center justify-center gap-[350px]'>

        <div className='flex flex-col items-start gap-[30px]'>

            <h1 className='text-[35px] font-bold text-blue-950'>

                Bring everyone <br />
                together to build <br />
                better products.

            </h1>

            <p className='text-[15px] text-gray-500'>
                Manage makes it simple for software teams <br />
                to plan day-to-day tasks while keeping the  <br />
                larger team goals in view.
            </p>

            <button className="py-[5px] px-[20px] rounded-[20px] bg-orange-500 text-white font-bold hover:shadow-[0_4px_15px_rgba(249,115,22,0.7)] transition duration-300">Get Started</button>

        </div>

        <div>
            <img src={Heroimg} alt="" />
        </div>

    </section>


    </>
  )
}


