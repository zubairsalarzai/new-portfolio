import { Stack } from '@chakra-ui/react'
import React from 'react'
import Home from './Home'
import Contact from './Contact'
import Projects from './Projects'
import { Navigate, Route, Routes } from 'react-router-dom'
import Experience from './Experience'
import Education from './Education'
const routes = [
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/contact',
    Component: Contact,
  },
  {
    path: '/experience',
    Component: Experience,
  },
  {
    path: '/education',
    Component: Education,
  },
  {
    path: '/projects',
    Component: Projects,
  },]
const Routess = () => {

  return (
    <Stack>
      <Routes>
{routes.map(({path,Component})=>(
  <Route path={path} element={<Component/>}/>

))}
<Route path='*' element={<Navigate to='/'/>}/>
      </Routes>
    </Stack>
  )
}

export default Routess