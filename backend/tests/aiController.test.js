import test from 'node:test';
import assert from 'node:assert/strict';

import { buildTutorAnswerFromContext } from '../controllers/aiController.js';

test('buildTutorAnswerFromContext returns a helpful course-aware answer', () => {
  const answer = buildTutorAnswerFromContext({
    courseTitle: 'JavaScript Basics',
    courseDescription: 'Learn JavaScript fundamentals',
    moduleTitle: 'Variables',
    lessonTitle: 'let vs const',
    lessonNotes: 'Use const for fixed values and let for reassigned values.',
    question: 'What is difference between let and const?'
  });

  assert.match(answer, /let|const|reassign|fixed/i);
  assert.match(answer, /JavaScript Basics|Variables|let vs const/i);
});
