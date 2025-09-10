import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Managenav from './components/navigationBar'
import { Herosection } from './components/Herosection'
import { SecondSection } from './components/SecondSection'
import { ThirdSection } from './components/ThirdSection'
import { Fourthsection } from './components/Fourthsection'
import { Footer } from './components/Footer'

import './index.css'



function App() {
  

  return (
    <div className="overflow-x-hidden">
      <header>
        <Managenav />
      </header>

      <main className='flex flex-col gap-[30px]'>
        <Herosection />
        <SecondSection />
        <ThirdSection />
        <Fourthsection/>
        <Footer/>
      </main>

    </div>
  )
}

export default App
