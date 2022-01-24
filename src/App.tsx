import React, { useState } from 'react';
import Grid from './components/Grid/Grid'
import './App.css';

function App() {
  const [currentGuess, setCurrentGuess] = useState('AUDIO')
  const [guesses, setGuesses] = useState<string[]>(['JIHAD', 'DRIVE'])
  return (
    <div className="App">
      <Grid guesses={guesses} currentGuess={currentGuess} />
    </div>
  );
}

export default App;
