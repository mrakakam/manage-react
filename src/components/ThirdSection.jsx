
import anishaimg from '../resources/images/avatar-anisha.png'
import alibravoimg from '../resources/images/avatar-ali.png'
import richardimg from '../resources/images/avatar-richard.png'
import shanaimg from '../resources/images/avatar-shanai.png'

export const ThirdSection = () =>{
    return (
        <>
        
            <section className='flex flex-col items-center gap-[60px] '>

                <h1 className='text-blue-950 text-[35px] font-bold '>What they've said</h1>

                {/* the main div hold all my testimonials cards */}

                <div className="flex flex-row items-start gap-[50px] overflow-x-auto flex-nowrap p-4 pl-[100px] w-full max-w-screen">


                    {/* under here is card one testimonials */}

                    <div className=' flex-shrink-0 flex flex-col items-center bg-[whitesmoke] shadow-lg w-[350px] py-[20px] px-[30px]'>

                        <div className='flex flex-col items-center '>

                            <img src={anishaimg} alt="" className="w-[30%] mt-[-35px] " />

                        </div>

                        <div className='flex flex-col items-center gap-[15px] '>

                            <h4 className='text-blue-900 font-bold text-'>Anisha Li</h4>

                            <p className='text-[12px] text-gray-500 text-center w-[120%]'>

                                "Manage has supercharged our team's workflow. The <br />
                                ability to maintain visibility on larger milestones at all times <br />
                                keeps everyone motivated"

                            </p>

                        </div>
                    </div>

                    {/* under here is card two testimonials */}

                    <div className=' flex-shrink-0 flex flex-col items-center bg-[whitesmoke] shadow-lg w-[350px] py-[20px] px-[30px]'>

                        <div className='flex flex-col items-center'>
                            
                            <img src={alibravoimg} alt="" className="w-[30%] mt-[-35px]" />

                        </div>

                        <div className='flex flex-col items-center gap-[15px]   '>

                            <h4 className='text-blue-900 font-bold text-'> Ali Bravo</h4>

                            <p className='text-[12px] text-gray-500 text-center w-[120%]'>

                                "We have been able to cancel so many other subscriptions <br />
                                since using manage. There is no more cross-channel <br />
                                confusion and everyone is more focused."

                            </p>

                        </div>

                    </div>

                    {/* under here is card three testimonials */}

                    <div className='flex-shrink-0 flex flex-col items-center bg-[whitesmoke] shadow-lg w-[350px] py-[20px] px-[30px]'>

                        <div className='flex flex-col items-center'>

                            <img src={richardimg} alt=""  className="w-[30%] mt-[-35px]" />

                        </div>

                        <div  className='flex flex-col items-center gap-[15px]'>

                            <h4 className='text-blue-900 font-bold text-'>Richard Watts</h4>

                            <p className='text-[12px] text-gray-500 text-center w-[120%]'>

                                "Manage allows us to provide structure and process it <br />
                                keeps us organized and focused. i can't stop recommending  <br />
                                them to everyone  i talked too!."
                                
                            </p>

                        </div>
                    </div>

                    {/* under here is card four testimonials */}

                    <div  className='flex-shrink-0 flex flex-col items-center bg-[whitesmoke] shadow-lg w-[350px] py-[20px] px-[30px]'>

                        <div className='flex flex-col items-center'>

                            <img src={shanaimg} alt=""className="w-[30%] mt-[-35px]" />

                        </div>

                        <div className='flex flex-col items-center gap-[15px]'>

                            <h4 className='text-blue-900 font-bold text-'>Shanai Gough</h4>

                            <p className='text-[12px] text-gray-500 text-center w-[120%]'>

                                "Their software allows us to track, message and collaborate <br />
                                on our projects from anywhere. it keeps the whole team 
                                in-sync without being intrusive"
                            </p>

                        </div>

                    </div>

                    
                </div>

            </section>
        
        </>
    )
}