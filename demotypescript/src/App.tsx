import React from 'react';  
import Heads from './Componants/Heads';
import './App.css';

function App() {
  return ( 
       <div>
       <h1 className='bg-dark'>Welcome To EventGlint</h1> 
       <Heads id="desc" title="EventGlint desc" />
    </div> 
  );
}

export default App;
