import React from 'react';

import Home from './Pages/Home';
import Navbar from './Components/Navbar';
import GamePage from './Pages/PageA';

const App = () => {
  return (
    <div>
      <Navbar/>
      <Home/>
      <GamePage/>
    </div>
  );
}

export default App;
