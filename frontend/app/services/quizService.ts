import axios from 'axios';
import { Quiz, QuizListItem, CreateQuizRequest } from '../types/quiz';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const quizService = {
  async getAllQuizzes(): Promise<QuizListItem[]> {
    const response = await api.get<QuizListItem[]>('/quizzes');
    return response.data;
  },

  async getQuizById(id: string): Promise<Quiz> {
    const response = await api.get<Quiz>(`/quizzes/${id}`);
    return response.data;
  },

  async createQuiz(quiz: CreateQuizRequest): Promise<Quiz> {
    const response = await api.post<Quiz>('/quizzes', quiz);
    return response.data;
  },

  async deleteQuiz(id: string): Promise<void> {
    await api.delete(`/quizzes/${id}`);
  },
};
