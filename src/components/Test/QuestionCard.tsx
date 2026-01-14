"use client";

import { useState } from "react";

interface QuestionOption {
  id: string;
  text: string;
  code?: string;
}

interface QuestionCardProps {
  questionNumber: number;
  totalQuestions: number;
  questionText: string;
  options: QuestionOption[];
  selectedAnswer?: string;
  onAnswerSelect: (answerId: string) => void;
  isPractice?: boolean;
}

export default function QuestionCard({
  questionNumber,
  totalQuestions,
  questionText,
  options,
  selectedAnswer,
  onAnswerSelect,
  isPractice = false,
}: QuestionCardProps) {
  return (
    <div className="flex items-center justify-center min-h-[60vh] bg-[#f5f5f0]">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 max-w-4xl w-full mx-4">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">Question</h2>
            {isPractice && (
              <div className="bg-blue-50 border border-blue-200 rounded-md px-4 py-2 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-blue-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm text-blue-800 font-medium">
                  This is the {questionNumber}
                  {questionNumber === 1
                    ? "st"
                    : questionNumber === 2
                      ? "nd"
                      : questionNumber === 3
                        ? "rd"
                        : "th"}{" "}
                  practice question.
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="mb-8">
          <p className="text-lg text-gray-900 leading-relaxed">
            {questionText}
          </p>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">
            Select only one answer
          </h3>
          <div className="space-y-3">
            {options.map((option) => (
              <label
                key={option.id}
                className="flex items-start gap-3 p-4 border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <input
                  type="radio"
                  name="answer"
                  value={option.id}
                  checked={selectedAnswer === option.id}
                  onChange={() => onAnswerSelect(option.id)}
                  className="mt-1 w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <div className="flex-1">
                  {option.code ? (
                    <code className="block bg-gray-50 border border-gray-200 rounded px-3 py-2 text-sm font-mono text-gray-800">
                      {option.code}
                    </code>
                  ) : (
                    <span className="text-gray-700">{option.text}</span>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

