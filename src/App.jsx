import React from 'react'
import Confetti from 'react-confetti'
import "./index.css";
import Die from "./components/Die.jsx";
import { useState } from "react";

function App() {
  const [dice, setDice] = useState(()=>generateAllNewDice());

  // function to generate an random number from 1-6
  function randomDieValue() {
    return Math.floor(Math.random() * 6) + 1;
  }

  // generates 10 dice objects with its attributes
  function generateAllNewDice() {
    let randNum = [];
    for (let i = 0; i <= 9; i++) {
      randNum.push({
        key: i,
        id: "dieNum_" + i,
        value: randomDieValue(),
        isHeld: false,
      });
    }
    return randNum;
  }
  
  const diceElements = dice.map((dieObj) => (
    <Die
      key={dieObj.key}
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      hold={() => hold(dieObj.id)}
    />
  ));
  
  // state to keep track of the amount of roll(s)
  const [rollCount, setRollCount] = useState(0)
  // state to keep track of the lowerst amount of rolls, sets the inital state to the largest safe number in JavaScript
  const [bestRoll, setBestRoll] = useState(Number.MAX_SAFE_INTEGER)

  function reRoll() {
    if(!gameWon) {
      setRollCount(prev => prev+1)
      setDice((prevDie) =>
      prevDie.map((die) =>
        die.isHeld ? die : { ...die, value: randomDieValue() }
      )
      )} else{
        setBestRoll(Math.min(rollCount,bestRoll))
        setRollCount(0)
        setDice(generateAllNewDice())
      }
  }

  function hold(id) {
    setDice((oldDice) =>
      oldDice.map((die) =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die
      )
    );
  }

  const gameWon = dice.every(die => die.isHeld) && 
  dice.every(die => die.value === dice[0].value)

  return (
    <main className="bg-[#F5F5F5] w-100 h-100 max-h-[450px] max-w-[450px] rounded-2xl h-100vh flex flex-col text-xl font-bold justify-center">
      {gameWon && <Confetti/>}
      <h1 className="m-0 text-[40px] text-center">Tenzies</h1>
      <p className="mt-0 mb-2 font-normal text-center px-4 text-[20px]">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>
      <div className="flex-wrap justify-evenly">{diceElements}</div>
      <div className='flex'>
        <p className='flex justify-center-safe text-[14px] w-[33%] align-content pt-10'>Current roll(s): {rollCount}</p>
        <button
          onClick={reRoll}
          className="w-[29%] p-1 mt-5 text-white bg-purple-600 rounded-sm mx-auto cursor-pointer"
          >
          {gameWon ? "New Game": "Roll Dice"}
        </button>
        <p className='w-[33%] text-[14px] flex justify-center-safe pt-10'>Best: {bestRoll===Number.MAX_SAFE_INTEGER ? 0 : bestRoll}</p>
      </div>
    </main>
  );
}

export default App;