import { Text, HStack,Image, Stack } from '@chakra-ui/react'
 import feelingProud from '../asserts/feelingProud.svg'
import React from 'react'

const Home = () => {
  return (
    <>
    <HStack>
       <Stack> <Text  fontSize={'60px'} fontWeight={'extrabold'}>Muhammad Zubair Salarzai</Text>
        <Text fontSize={'30px'} fontWeight={'bold'}>A passionate individual who always thrives to work on end to end products which develop sustainable and scalable social and technical systems to create impact.</Text>
    </Stack>
    <Image src={feelingProud}/>
    </HStack>
    </>
  )
}

export default Home