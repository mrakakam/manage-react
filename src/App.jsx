import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Managenav  from './components/navigationBar'
import  { Herosection } from './components/Herosection'
import { SecondSection } from './components/SecondSection'
import { ThirdSection } from './components/ThirdSection'

import './index.css'

function App() {
  

  return (
    <>
      <Managenav/>
      <Herosection/>
      <SecondSection/>
      <ThirdSection/>
      
    </>
  )
}

export default App
