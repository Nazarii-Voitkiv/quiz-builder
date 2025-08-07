import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

    const quiz1 = await prisma.quiz.create({
    data: {
      title: 'JavaScript Basics Quiz',
      description: 'Test your knowledge of JavaScript fundamentals',
      questions: {
        create: [
          {
            text: 'JavaScript is a compiled language',
            type: 'BOOLEAN',
            answer: false,
            order: 0,
          },
          {
            text: 'What does "var" stand for?',
            type: 'INPUT',
            answer: 'variable',
            order: 1,
          },
          {
            text: 'Which of the following are JavaScript data types?',
            type: 'CHECKBOX',
            options: ['String', 'Number', 'Boolean', 'Object', 'Symbol'],
            answer: ['String', 'Number', 'Boolean', 'Object', 'Symbol'],
            order: 2,
          },
        ],
      },
    },
  });

  const quiz2 = await prisma.quiz.create({
    data: {
      title: 'React Fundamentals',
      description: 'Basic React concepts and hooks',
      questions: {
        create: [
          {
            text: 'React is a library for building user interfaces',
            type: 'BOOLEAN',
            answer: true,
            order: 0,
          },
          {
            text: 'What hook is used for state management in functional components?',
            type: 'INPUT',
            answer: 'useState',
            order: 1,
          },
        ],
      },
    },
  });

  console.log('Seeding completed!');
  console.log('Created quizzes:', { quiz1: quiz1.id, quiz2: quiz2.id });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
