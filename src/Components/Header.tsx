import { Box, Button, Flex, HStack } from '@chakra-ui/react'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Header = () => {
   const navigate = useNavigate()
  return (
     
      <>
     <HStack px={10} py={5} justifyContent={'space-between'} borderRadius={8}>
             <Box fontFamily={'Agustina Regular'} >Muhammad Zubair Salarzai</Box> 
              <HStack spaceX={6} ><Box  cursor={'pointer'} onClick={()=> navigate('/experience')}>Experience</Box><Box  cursor={'pointer'} onClick={()=> navigate('/education')}>Education</Box><Box  cursor={'pointer'}onClick={()=> navigate('/projects')}>Projects</Box><Box  cursor={'pointer'}onClick={()=> navigate('/contact')}>Contact</Box></HStack>

     </HStack>

    </>
  )
}

export default Header 