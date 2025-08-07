'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { quizService } from '../../services/quizService';
import { Quiz, QuestionType, Question } from '../../types/quiz';

export default function QuizDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (params.id) {
      loadQuiz(params.id as string);
    }
  }, [params.id]);

  const loadQuiz = async (id: string) => {
    try {
      setLoading(true);
      const data = await quizService.getQuizById(id);
      setQuiz(data);
    } catch (err) {
      setError('Failed to load quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!quiz || !confirm('Are you sure you want to delete this quiz?')) {
      return;
    }

    try {
      await quizService.deleteQuiz(quiz.id!);
      router.push('/quizzes');
    } catch (err) {
      setError('Failed to delete quiz');
    }
  };

  const renderQuestionPreview = (question: Question) => {
    switch (question.type) {
      case QuestionType.BOOLEAN:
        return (
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <input type="radio" disabled className="text-blue-600" />
              <label className="text-gray-700">True</label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="radio" disabled className="text-blue-600" />
              <label className="text-gray-700">False</label>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Correct answer: {question.answer ? 'True' : 'False'}
            </p>
          </div>
        );
      
      case QuestionType.INPUT:
        return (
          <div className="space-y-2">
            <input
              type="text"
              disabled
              placeholder="Enter your answer..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
            />
            <p className="text-sm text-gray-500">
              Expected answer: {question.answer}
            </p>
          </div>
        );
      
      case QuestionType.CHECKBOX:
        return (
          <div className="space-y-2">
            {question.options?.map((option: string, optionIndex: number) => (
              <div key={optionIndex} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  disabled
                  checked={Array.isArray(question.answer) && question.answer.includes(option)}
                  className="text-blue-600"
                />
                <label className="text-gray-700">{option}</label>
              </div>
            ))}
            <p className="text-sm text-gray-500 mt-2">
              Correct answers: {Array.isArray(question.answer) ? question.answer.join(', ') : question.answer}
            </p>
          </div>
        );
      
      default:
        return <p className="text-gray-500">Unknown question type</p>;
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-red-800">{error || 'Quiz not found'}</p>
          <div className="mt-4 flex space-x-2">
            <button 
              onClick={() => params.id && loadQuiz(params.id as string)}
              className="text-red-600 hover:text-red-800"
            >
              Try again
            </button>
            <Link href="/quizzes" className="text-blue-600 hover:text-blue-800">
              Back to quizzes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-6">
        <Link 
          href="/quizzes"
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          ← Back to Quizzes
        </Link>
      </div>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="px-6 py-8 border-b border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {quiz.title}
              </h1>
              {quiz.description && (
                <p className="text-gray-600 text-lg">
                  {quiz.description}
                </p>
              )}
              <div className="mt-4 flex items-center space-x-4 text-sm text-gray-500">
                <span>{quiz.questions.length} {quiz.questions.length === 1 ? 'question' : 'questions'}</span>
                {quiz.createdAt && (
                  <span>Created: {new Date(quiz.createdAt).toLocaleDateString()}</span>
                )}
              </div>
            </div>
            <button
              onClick={handleDelete}
              className="text-red-500 hover:text-red-700 p-2"
              title="Delete quiz"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        <div className="px-6 py-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Questions</h2>
          <div className="space-y-8">
            {quiz.questions.map((question, index) => (
              <div key={question.id || index} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Question {index + 1}
                  </h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {question.type.toLowerCase()}
                  </span>
                </div>
                
                <p className="text-gray-800 mb-4 text-base">
                  {question.text}
                </p>
                
                {renderQuestionPreview(question)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
