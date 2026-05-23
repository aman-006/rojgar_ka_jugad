'use client';

import { useState } from 'react';

const QUESTIONS = [
  { id: 1, text: "Which of the following is the capital of India?", options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"], answer: 1 },
  { id: 2, text: "What is 15 * 6?", options: ["80", "90", "75", "95"], answer: 1 },
];

export default function MockTestEngine() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const handleSelect = (optionIndex: number) => {
    setAnswers({ ...answers, [QUESTIONS[currentQuestion].id]: optionIndex });
  };

  return (
    <div className="flex flex-col h-[600px] border border-gray-300 rounded-lg overflow-hidden bg-white shadow-lg">
      {/* Test Header */}
      <div className="bg-[#4a90e2] text-white p-3 flex justify-between items-center text-sm font-bold">
        <span>SSC CGL Mock Test - 01</span>
        <div className="flex gap-4">
          <span>Time Left: 58:24</span>
          <button className="bg-red-500 px-2 py-1 rounded">Submit Test</button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Question Area */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="flex justify-between items-center mb-6 border-b pb-2">
            <h4 className="font-bold">Question {currentQuestion + 1}</h4>
            <span className="text-xs text-gray-500">Marks: +2.0, -0.5</span>
          </div>

          <p className="text-lg mb-8">{QUESTIONS[currentQuestion].text}</p>

          <div className="space-y-4">
            {QUESTIONS[currentQuestion].options.map((option, idx) => (
              <label 
                key={idx} 
                className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                  answers[QUESTIONS[currentQuestion].id] === idx 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'hover:bg-gray-50'
                }`}
              >
                <input 
                  type="radio" 
                  name={`q-${QUESTIONS[currentQuestion].id}`} 
                  checked={answers[QUESTIONS[currentQuestion].id] === idx}
                  onChange={() => handleSelect(idx)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-gray-800">{option}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Question Palette (TCS iON Style) */}
        <div className="w-64 bg-gray-100 border-l p-4 hidden md:block">
          <h5 className="text-xs font-bold uppercase text-gray-500 mb-4">Question Palette</h5>
          <div className="grid grid-cols-4 gap-2">
            {QUESTIONS.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestion(idx)}
                className={`w-10 h-10 rounded-t-lg flex items-center justify-center text-xs font-bold transition-all ${
                  currentQuestion === idx 
                    ? 'bg-blue-600 text-white ring-2 ring-blue-300 ring-offset-2' 
                    : answers[q.id] !== undefined
                    ? 'bg-green-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-300'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <div className="mt-8 space-y-2 text-[10px]">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded" />
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded" />
              <span>Not Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-white border border-gray-300 rounded" />
              <span>Not Visited</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="border-t p-4 flex justify-between bg-gray-50">
        <button 
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
          className="px-6 py-2 border rounded font-medium text-sm disabled:opacity-50"
        >
          Previous
        </button>
        <button 
          onClick={() => setCurrentQuestion(Math.min(QUESTIONS.length - 1, currentQuestion + 1))}
          disabled={currentQuestion === QUESTIONS.length - 1}
          className="px-6 py-2 bg-[#4a90e2] text-white rounded font-medium text-sm disabled:opacity-50"
        >
          Save & Next
        </button>
      </div>
    </div>
  );
}
