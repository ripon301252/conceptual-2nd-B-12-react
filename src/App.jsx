import { Suspense } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
// import Box from './Components/Box'
import Issues from './Components/Issues'




const fetchPromise = fetch('../data.json').then(res => res.json())

function App() {

  // console.log(toggleActiveBtn)
  

  return (
    <>

      <Navbar />
     
      <Suspense fallback = {'loading...'}>
        <Issues fetchPromise={fetchPromise}></Issues>
      </Suspense>
      <Footer />

    </>
  )
}

export default App
