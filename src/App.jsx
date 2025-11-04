
import './App.css'
import Header from'./Components/Header'
import Footer from'./Components/Footer'
import Landingpages from './Pages/Landingpages'
import {Route,Routes}from 'react-router-dom'
import Resumegenerator from './Pages/Resumegenerator'
import Forms from './Pages/Forms'
import History from './Pages/History'
import Pnf from './Pages/Pnf'




function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='' element={<Landingpages/>}/>
      <Route path='/resume-generator' element={<Resumegenerator/>}/>
      <Route path='/form' element={<Forms/>}/>
      <Route path='/history' element={<History/>}/>
      <Route path='/*' element={<Pnf/>}/>
    </Routes>
    <Footer/>
 
      

    </>
  )
}

export default App
