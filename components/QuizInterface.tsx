
import React, { useState } from 'react';
import { Quiz } from '../types';
import { CheckCircle, XCircle, ArrowRight, RotateCcw, Award } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

interface QuizInterfaceProps {
  content: Quiz;
  onComplete: () => void;
}

const QuizInterface: React.FC<QuizInterfaceProps> = ({ content, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  // Defensive check if questions are missing
  if (!content.questions || content.questions.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        <p>No questions available for this quiz.</p>
        <button onClick={onComplete} className="mt-4 text-blue-400 hover:underline">
          Skip Quiz
        </button>
      </div>
    );
  }

  const question = content.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === content.questions.length - 1;

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    
    setIsAnswered(true);
    if (selectedOption === question.correctAnswerIndex) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      setShowResults(true);
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  if (showResults) {
    const percentage = Math.round((score / content.questions.length) * 100);
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto mt-8 p-8 bg-slate-900 border border-slate-800 rounded-2xl text-center"
      >
        <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
          <Award size={40} className={percentage >= 70 ? "text-yellow-400" : "text-slate-400"} />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Quiz Completed!</h2>
        <p className="text-slate-400 mb-8">You scored {score} out of {content.questions.length}</p>
        
        <div className="w-full bg-slate-800 rounded-full h-4 mb-8 overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={clsx(
              "h-full",
              percentage >= 70 ? "bg-green-500" : "bg-blue-500"
            )}
          />
        </div>

        <div className="flex justify-center gap-4">
          <button 
            onClick={restartQuiz}
            className="px-6 py-2 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors flex items-center gap-2"
          >
            <RotateCcw size={18} />
            Retry
          </button>
          <button 
            onClick={onComplete}
            className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors flex items-center gap-2"
          >
            Continue Course
            <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>
    );
  }

  // Calculate progress for the bar (1-based index / total)
  const progressPercentage = ((currentQuestionIndex + 1) / content.questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto pb-20">
      {/* Visual Progress Bar */}
      <div className="w-full bg-slate-800 rounded-full h-2 mb-8 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progressPercentage}%` }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
          className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
        />
      </div>

      {/* Text Info */}
      <div className="mb-6 flex items-center justify-between text-sm text-slate-500">
        <span>Question {currentQuestionIndex + 1} of {content.questions.length}</span>
        <span>Score: {score}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8"
        >
          <h3 className="text-xl font-semibold text-white mb-6 leading-relaxed">
            {question.question}
          </h3>

          <div className="space-y-3">
            {question.options.map((option, index) => {
              let stateClasses = "border-slate-700 bg-slate-800/50 hover:bg-slate-800";
              
              if (isAnswered) {
                if (index === question.correctAnswerIndex) {
                  stateClasses = "border-green-500/50 bg-green-500/10 text-green-400";
                } else if (index === selectedOption) {
                  stateClasses = "border-red-500/50 bg-red-500/10 text-red-400";
                } else {
                  stateClasses = "border-slate-800 opacity-50";
                }
              } else if (selectedOption === index) {
                stateClasses = "border-blue-500 bg-blue-500/10 text-blue-400";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleOptionClick(index)}
                  disabled={isAnswered}
                  className={clsx(
                    "w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between",
                    stateClasses
                  )}
                >
                  <span>{option}</span>
                  {isAnswered && index === question.correctAnswerIndex && (
                    <CheckCircle size={20} className="text-green-500" />
                  )}
                  {isAnswered && index === selectedOption && index !== question.correctAnswerIndex && (
                    <XCircle size={20} className="text-red-500" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Area */}
          <AnimatePresence>
            {isAnswered && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-6 pt-6 border-t border-slate-800"
              >
                <div className="flex gap-3">
                  <div className="mt-1">
                    {selectedOption === question.correctAnswerIndex ? (
                      <CheckCircle className="text-green-500" size={24} />
                    ) : (
                      <XCircle className="text-red-500" size={24} />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200 mb-1">
                      {selectedOption === question.correctAnswerIndex ? "Correct!" : "Incorrect"}
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {question.explanation}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="mt-8 flex justify-end">
        {!isAnswered ? (
          <button
            onClick={handleSubmit}
            disabled={selectedOption === null}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20"
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition-all flex items-center gap-2"
          >
            {isLastQuestion ? "View Results" : "Next Question"}
            <ArrowRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizInterface;
