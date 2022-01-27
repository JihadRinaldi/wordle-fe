import React, { useState } from 'react';
import Grid from './components/Grid/Grid'
import Keyboard from './components/Keyboard/Keyboard'
import './App.css';
import { getWordSolution } from './utils/words';

function App() {
  const [currentGuess, setCurrentGuess] = useState('')
  const [guesses, setGuesses] = useState<string[]>(['LOLIP'])

  const onChar = (value: string) => {
    if (currentGuess.length < 5 && guesses.length < 6) {
      setCurrentGuess(`${currentGuess}${value}`)
    }
  }

  const onDelete = () => {
    setCurrentGuess(currentGuess.slice(0, -1))
  }

  const onEnter = () => {

  }

  return (
    <div className="App">
      <div>
        Solution: {getWordSolution()}
      </div>
      <Grid guesses={guesses} currentGuess={currentGuess} />
      <Keyboard
        onChar={onChar}
        onDelete={onDelete}
        onEnter={onEnter}
        guesses={guesses}
      />
    </div>
  );
}

export default App;
