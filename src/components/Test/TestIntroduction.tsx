"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface TestIntroductionProps {
  testTitle: string;
  practiceQuestionCount: number;
  countdownSeconds?: number;
  onCountdownComplete?: () => void;
}

export default function TestIntroduction({
  testTitle,
  practiceQuestionCount,
  countdownSeconds = 6,
  onCountdownComplete,
}: TestIntroductionProps) {
  const [countdown, setCountdown] = useState(countdownSeconds);
  const router = useRouter();

  useEffect(() => {
    if (countdown <= 0) {
      if (onCountdownComplete) {
        onCountdownComplete();
      }
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown, onCountdownComplete]);

  return (
    <div className="flex items-center justify-center min-h-[60vh] bg-[#f5f5f0]">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 max-w-2xl w-full mx-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          This is the next test:
        </h2>

        <h1 className="text-3xl font-bold text-gray-900 mb-3">{testTitle}</h1>

        <div className="mb-6">
          <span className="inline-block bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            Practice questions
          </span>
        </div>

        <p className="text-gray-700 mb-6 leading-relaxed">
          You will first see{" "}
          <strong>{practiceQuestionCount} practice questions</strong> for this
          test to get a sense of what to expect. After that, your actual tests
          will begin.
        </p>

        <div className="border-t border-gray-200 my-6"></div>

        <p className="text-gray-700 mb-6">
          Practice questions will start in <strong>{countdown} seconds</strong>
        </p>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
          <p className="text-sm text-gray-700">
            <strong>Please stay on this screen.</strong> The timer for your next
            test has <strong>started</strong> and{" "}
            <strong>cannot be paused</strong>. The timer continues even when you
            close the browser.
          </p>
        </div>
      </div>
    </div>
  );
}
