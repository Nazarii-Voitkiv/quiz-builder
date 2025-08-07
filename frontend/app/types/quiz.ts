export enum QuestionType {
  BOOLEAN = 'BOOLEAN',
  INPUT = 'INPUT',
  CHECKBOX = 'CHECKBOX',
}

export interface Question {
  id?: string;
  text: string;
  type: QuestionType;
  options?: string[];
  answer: string | boolean | string[];
}

export interface Quiz {
  id?: string;
  title: string;
  description?: string;
  questions: Question[];
  createdAt?: string;
  updatedAt?: string;
}

export interface QuizListItem {
  id: string;
  title: string;
  description?: string;
  questionCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateQuizRequest {
  title: string;
  description?: string;
  questions: Omit<Question, 'id'>[];
}
