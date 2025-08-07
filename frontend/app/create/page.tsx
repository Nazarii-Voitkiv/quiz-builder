'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { quizService } from '../services/quizService';
import { Question, QuestionType, CreateQuizRequest } from '../types/quiz';
import QuestionForm from '../components/QuestionForm';

const quizSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title too long'),
  description: z.string().max(500, 'Description too long').optional(),
});

type QuizFormData = z.infer<typeof quizSchema>;

export default function CreateQuizPage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([
    {
      text: '',
      type: QuestionType.BOOLEAN,
      answer: true,
    }
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuizFormData>({
    resolver: zodResolver(quizSchema),
  });

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        text: '',
        type: QuestionType.BOOLEAN,
        answer: true,
      }
    ]);
  };

  const updateQuestion = (index: number, updatedQuestion: Question) => {
    const newQuestions = [...questions];
    newQuestions[index] = updatedQuestion;
    setQuestions(newQuestions);
  };

  const removeQuestion = (index: number) => {
    if (questions.length > 1) {
      setQuestions(questions.filter((_, i) => i !== index));
    }
  };

  const validateQuestions = (): string | null => {
    for (let i = 0; i < questions.length; i++) {
      const question = questions[i];
      
      if (!question.text.trim()) {
        return `Question ${i + 1}: Question text is required`;
      }

      if (question.type === QuestionType.INPUT && !question.answer) {
        return `Question ${i + 1}: Answer is required for text input questions`;
      }

      if (question.type === QuestionType.CHECKBOX) {
        if (!question.options || question.options.length === 0) {
          return `Question ${i + 1}: At least one option is required for multiple choice questions`;
        }
        
        if (question.options.some(option => !option.trim())) {
          return `Question ${i + 1}: All options must have text`;
        }

        if (!Array.isArray(question.answer) || question.answer.length === 0) {
          return `Question ${i + 1}: At least one correct answer must be selected`;
        }
      }
    }
    return null;
  };

  const onSubmit = async (data: QuizFormData) => {
    const validationError = validateQuestions();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      const quizData: CreateQuizRequest = {
        title: data.title,
        description: data.description || undefined,
        questions: questions.map(({ id: _, ...question }) => question),
      };

      const createdQuiz = await quizService.createQuiz(quizData);
      router.push(`/quizzes/${createdQuiz.id}`);
    } catch (err) {
      setError('Failed to create quiz. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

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
          <h1 className="text-3xl font-bold text-gray-900">Create New Quiz</h1>
          <p className="mt-2 text-gray-600">
            Build a custom quiz with various question types
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-8">
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          <div className="space-y-6 mb-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quiz Title *
              </label>
              <input
                type="text"
                {...register('title')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter quiz title..."
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description (Optional)
              </label>
              <textarea
                {...register('description')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                rows={3}
                placeholder="Enter quiz description..."
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">Questions</h2>
              <button
                type="button"
                onClick={addQuestion}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 text-sm font-medium"
              >
                + Add Question
              </button>
            </div>

            <div className="space-y-6">
              {questions.map((question, index) => (
                <QuestionForm
                  key={index}
                  question={question}
                  index={index}
                  onUpdate={updateQuestion}
                  onRemove={removeQuestion}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-end space-x-4">
            <Link
              href="/quizzes"
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Creating...' : 'Create Quiz'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
