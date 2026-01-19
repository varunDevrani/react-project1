import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Name from './Name'
import Code from './Code'
import Designation from './Designation'

function App() {

  return (
    <div>
      <Name value={"Varun"}></Name>
      <Code value={6767}/>
      <Designation value={"Software Engineer I"}></Designation>
    </div>
  )
}

export default App
