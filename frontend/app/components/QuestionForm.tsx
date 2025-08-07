import { useState } from 'react';
import { Question, QuestionType } from '../types/quiz';

interface QuestionFormProps {
  question: Question;
  index: number;
  onUpdate: (index: number, question: Question) => void;
  onRemove: (index: number) => void;
}

export default function QuestionForm({ question, index, onUpdate, onRemove }: QuestionFormProps) {
  const [localQuestion, setLocalQuestion] = useState<Question>(question);

  const handleQuestionTextChange = (text: string) => {
    const updatedQuestion = { ...localQuestion, text };
    setLocalQuestion(updatedQuestion);
    onUpdate(index, updatedQuestion);
  };

  const handleTypeChange = (type: QuestionType) => {
    const updatedQuestion: Question = {
      ...localQuestion,
      type,
    };

    let finalQuestion = updatedQuestion;
    switch (type) {
      case QuestionType.BOOLEAN:
        finalQuestion = { ...updatedQuestion, answer: true, options: undefined };
        break;
      case QuestionType.INPUT:
        finalQuestion = { ...updatedQuestion, answer: '', options: undefined };
        break;
      case QuestionType.CHECKBOX:
        finalQuestion = { ...updatedQuestion, answer: [], options: [''] };
        break;
    }

    setLocalQuestion(finalQuestion);
    onUpdate(index, finalQuestion);
  };

  const handleAnswerChange = (answer: string | boolean | string[]) => {
    const updatedQuestion = { ...localQuestion, answer };
    setLocalQuestion(updatedQuestion);
    onUpdate(index, updatedQuestion);
  };

  const handleOptionChange = (optionIndex: number, value: string) => {
    const newOptions = [...(localQuestion.options || [])];
    newOptions[optionIndex] = value;
    const updatedQuestion = { ...localQuestion, options: newOptions };
    setLocalQuestion(updatedQuestion);
    onUpdate(index, updatedQuestion);
  };

  const addOption = () => {
    const newOptions = [...(localQuestion.options || []), ''];
    const updatedQuestion = { ...localQuestion, options: newOptions };
    setLocalQuestion(updatedQuestion);
    onUpdate(index, updatedQuestion);
  };

  const removeOption = (optionIndex: number) => {
    const newOptions = (localQuestion.options || []).filter((_, i) => i !== optionIndex);
    const updatedQuestion = { ...localQuestion, options: newOptions };
    setLocalQuestion(updatedQuestion);
    onUpdate(index, updatedQuestion);
  };

  const handleCheckboxAnswerChange = (option: string, checked: boolean) => {
    const currentAnswers = Array.isArray(localQuestion.answer) ? localQuestion.answer : [];
    let newAnswers: string[];
    
    if (checked) {
      newAnswers = [...currentAnswers, option];
    } else {
      newAnswers = currentAnswers.filter(answer => answer !== option);
    }
    
    handleAnswerChange(newAnswers);
  };

  return (
    <div className="border border-gray-200 rounded-lg p-6 bg-white">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium text-gray-900">
          Question {index + 1}
        </h3>
        <button
          type="button"
          onClick={() => onRemove(index)}
          className="text-red-500 hover:text-red-700"
          title="Remove question"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Question Text *
          </label>
          <textarea
            value={localQuestion.text}
            onChange={(e) => handleQuestionTextChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            rows={2}
            placeholder="Enter your question..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Question Type *
          </label>
          <select
            value={localQuestion.type}
            onChange={(e) => handleTypeChange(e.target.value as QuestionType)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value={QuestionType.BOOLEAN}>Boolean (True/False)</option>
            <option value={QuestionType.INPUT}>Text Input</option>
            <option value={QuestionType.CHECKBOX}>Multiple Choice</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Answer Configuration *
          </label>
          
          {localQuestion.type === QuestionType.BOOLEAN && (
            <div className="space-y-2">
              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name={`question-${index}-answer`}
                    checked={localQuestion.answer === true}
                    onChange={() => handleAnswerChange(true)}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2">True</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name={`question-${index}-answer`}
                    checked={localQuestion.answer === false}
                    onChange={() => handleAnswerChange(false)}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2">False</span>
                </label>
              </div>
            </div>
          )}

          {localQuestion.type === QuestionType.INPUT && (
            <input
              type="text"
              value={localQuestion.answer as string}
              onChange={(e) => handleAnswerChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="Expected answer..."
              required
            />
          )}

          {localQuestion.type === QuestionType.CHECKBOX && (
            <div className="space-y-3">
              <div className="space-y-2">
                <label className="text-sm text-gray-600">Options:</label>
                {(localQuestion.options || []).map((option, optionIndex) => (
                  <div key={optionIndex} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => handleOptionChange(optionIndex, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      placeholder={`Option ${optionIndex + 1}`}
                      required
                    />
                    <input
                      type="checkbox"
                      checked={Array.isArray(localQuestion.answer) && localQuestion.answer.includes(option)}
                      onChange={(e) => handleCheckboxAnswerChange(option, e.target.checked)}
                      className="text-blue-600 focus:ring-blue-500"
                      title="Mark as correct answer"
                    />
                    <button
                      type="button"
                      onClick={() => removeOption(optionIndex)}
                      className="text-red-500 hover:text-red-700"
                      disabled={localQuestion.options?.length === 1}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addOption}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                + Add Option
              </button>
              <p className="text-xs text-gray-500">
                Check the boxes next to correct answers
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
