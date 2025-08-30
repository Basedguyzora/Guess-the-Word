#!/usr/bin/env node

const readline = require('readline');

const SECRET_WORDS = ['apple', 'banana', 'cherry', 'dragon', 'elephant'];
const MAX_ATTEMPTS = 5;

function getRandomWord() {
  return SECRET_WORDS[Math.floor(Math.random() * SECRET_WORDS.length)];
}

function welcomeMessage() {
  console.log('🎉 Welcome to Guess the Word!');
  console.log(`You have ${MAX_ATTEMPTS} attempts to guess the secret word.\n`);
}

async function playGame() {
  const secretWord = getRandomWord();
  let attempts = 0;

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const askGuess = () => {
    return new Promise((resolve) => {
        rl.question(`Attempt ${attempts + 1}/${MAX_ATTEMPTS} — Your guess: `, resolve);
    });
  };

  welcomeMessage();

  while (attempts < MAX_ATTEMPTS) {
    const guess = (await askGuess()).trim().toLowerCase();
    attempts++;

    if (guess === secretWord) {
      console.log(`\n🎯 Congrats! You guessed it right: "${secretWord}" in ${attempts} attempt(s)!`);
      rl.close();
      return;
    } else {
      console.log('❌ Wrong guess! Try again.\n');
    }
  }

  console.log(`\n💀 Game Over! The secret word was: "${secretWord}".`);
  rl.close();
}

playGame();
