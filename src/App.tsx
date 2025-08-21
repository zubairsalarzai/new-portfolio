import React from 'react';
import Header from './Components/Header';
import { Box } from '@chakra-ui/react';
import { BrowserRouter} from 'react-router-dom';
import Routess from './Components/Routess';
function App() {
  return (
    <Box p={4}>
        
      <BrowserRouter>
        <Header/>
      <Routess/>
    </BrowserRouter>
    </Box>
  );
}

export default App;
