"use client";
import Link from 'next/link';
import React, { useState } from 'react';

const questions = [
  {
    question: 'What is my favorite color?',
    options: ['Red', 'Blue', 'Green', 'Black'],
    correctAnswer: 'Black',
  },
  {
    question: 'Where did we meet?',
    options: ['MIBA University', 'A coffee shop', 'The park', 'At a party'],
    correctAnswer: 'MIBA University',
  },
  {
    question: 'What is my favorite food?',
    options: ['Pizza', 'Sushi', 'Burger', 'Pasta'],
    correctAnswer: 'Burger',
  },
  {
    question: 'What is my favorite movie genre?',
    options: ['Action', 'Comedy', 'Romance', 'Horror'],
    correctAnswer: 'Horror',
  },
  {
    question: 'What is my dream vacation destination?',
    options: ['Paris', 'Tokyo', 'New York', 'London'],
    correctAnswer: 'London',
  },
  {
    question: 'What is my favorite hobby?',
    options: ['Reading', 'Gaming', 'Cooking', 'Traveling'],
    correctAnswer: 'Traveling',
  },
  {
    question: 'What’s my favorite music genre?',
    options: ['Pop', 'Rock', 'Jazz', 'Classical'],
    correctAnswer: 'Rock',
  },
  {
    question: 'Which pet would I prefer?',
    options: ['Dog', 'Cat', 'Rabbit', 'Bird'],
    correctAnswer: 'Cat',
  },
  {
    question: 'What is my favorite season?',
    options: ['Winter', 'Spring', 'Summer', 'Fall'],
    correctAnswer: 'Winter',
  },
  {
    question: 'What’s my favorite type of movie?',
    options: ['Action', 'Romantic Comedy', 'Sci-Fi', 'Drama'],
    correctAnswer: 'Sci-Fi',
  },
];

const OptionButton = ({ option, selectedAnswer, correctAnswer, onSelect, disabled }) => {
  let buttonStyle = 'p-3 w-80 border rounded-lg';
  if (selectedAnswer) {
    if (selectedAnswer === option) {
      buttonStyle += selectedAnswer === correctAnswer ? ' bg-green-500' : ' bg-red-500';
    } else if (option === correctAnswer) {
      buttonStyle += ' bg-green-500'; // Correct answer always green
    } else {
      buttonStyle += ' bg-white'; // Other options remain white
    }
  }

  return (
    <button
      onClick={() => onSelect(option)}
      className={buttonStyle}
      disabled={disabled}
    >
      {option}
    </button>
  );
};

function Game() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [answerRevealed, setAnswerRevealed] = useState(false);

  const handleAnswerSelection = (answer) => {
    if (!selectedAnswer) {
      setSelectedAnswer(answer);
      setAnswerRevealed(true);
    }
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }
    setSelectedAnswer(null);
    setAnswerRevealed(false);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  const handleTryAgain = () => {
    setScore(0);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswerRevealed(false);
  };

  if (currentQuestionIndex >= questions.length) {
    return (
      <div className='min-h-screen flex flex-col gap-4 items-center justify-center'>
        <div className='text-4xl lg:text-6xl'>Game Over!</div>
        <div className='text-lg lg:text-2xl'>
          Your score: {score} out of {questions.length}
        </div>
        <div className='mt-4'>
          <button
            onClick={handleTryAgain}
            className='bg-blue-400 py-2 px-5 rounded-full mr-4'
          >
            Try Again
          </button>
          <Link
            href="/"
            className='bg-gray-400 py-2 px-5 rounded-full'
          >
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className='min-h-screen flex flex-col items-center justify-center'>
      <div className='text-xl lg:text-2xl'>Question {currentQuestionIndex + 1}</div>
      <div className='text-3xl lg:text-5xl'>{currentQuestion.question}</div>
      <div className='flex flex-col gap-2 pt-10'>
        {currentQuestion.options.map((option, index) => (
          <OptionButton
            key={index}
            option={option}
            selectedAnswer={selectedAnswer}
            correctAnswer={currentQuestion.correctAnswer}
            onSelect={handleAnswerSelection}
            disabled={answerRevealed} // Disable after answer is selected
          />
        ))}
      </div>

      {answerRevealed && (
        <div className='mt-4 text-xl'>
          {selectedAnswer === currentQuestion.correctAnswer
            ? 'Correct!'
            : `Wrong! The correct answer is: ${currentQuestion.correctAnswer}`}
        </div>
      )}

      <button
        onClick={handleNextQuestion}
        disabled={!answerRevealed}
        className='mt-10 bg-green-400 py-2 px-5 rounded-full'
      >
        Next Question
      </button>
    </div>
  );
}

export default Game;