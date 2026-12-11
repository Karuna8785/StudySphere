import type {
  StudyDocument,
  QuizQuestion,
  QuizConfig,
  QuestionType,
} from '../types';
import { splitSentences, tokenize } from '../utils/textProcessing';
import { extractDefinitions } from './summaryEngine';
import { generateId } from '../utils/idGenerator';

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateQuizFromDocument(
  doc: StudyDocument,
  config: QuizConfig,
): QuizQuestion[] {
  const definitions = extractDefinitions(doc.rawText);
  const sentences = splitSentences(doc.rawText);
  const allTerms = Array.from(new Set(tokenize(doc.rawText))).slice(0, 30);
  const questions: QuizQuestion[] = [];
  const types: QuestionType[] =
    config.questionTypes.length > 0 ? config.questionTypes : ['mcq', 'true-false'];

  for (let i = 0; i < config.count; i++) {
    const qType = types[i % types.length];
    const defItem = definitions[i % Math.max(definitions.length, 1)];
    const sentence = sentences[i % Math.max(sentences.length, 1)] ?? doc.title;

    if (qType === 'mcq' && defItem) {
      const distractors = definitions
        .filter((d) => d.term !== defItem.term)
        .map((d) => d.term);
      while (distractors.length < 3) {
        const candidate = allTerms[(i + distractors.length * 3) % Math.max(allTerms.length, 1)] ?? `Concept ${distractors.length + 1}`;
        const formatted = candidate.charAt(0).toUpperCase() + candidate.slice(1);
        if (!distractors.includes(formatted) && formatted !== defItem.term) {
          distractors.push(formatted);
        } else {
          distractors.push(`Term ${distractors.length + 1}`);
        }
      }

      const options = shuffleArray([defItem.term, ...distractors.slice(0, 3)]);
      questions.push({
        id: generateId('q'),
        type: 'mcq',
        difficulty: config.difficulty,
        prompt: `Which concept is best described as: "${defItem.definition}"?`,
        options,
        correctAnswer: defItem.term,
        explanation: `${defItem.term}: ${defItem.definition}`,
        sourcePage: 1,
      });
    } else if (qType === 'true-false') {
      const makeFalse = i % 2 === 1 && allTerms.length > 3;
      const statement = makeFalse
        ? sentence.replace(/\b(is|are|occurs|produces|uses)\b/i, 'never $1')
        : sentence;
      questions.push({
        id: generateId('q'),
        type: 'true-false',
        difficulty: config.difficulty,
        prompt: `True or False: ${statement}`,
        options: ['True', 'False'],
        correctAnswer: makeFalse ? 'False' : 'True',
        explanation: `Source material states: "${sentence}"`,
        sourcePage: 1,
      });
    } else {
      const targetTerm = defItem?.term ?? allTerms[i % Math.max(allTerms.length, 1)] ?? 'concept';
      const masked = sentence.replace(new RegExp(`\\b${targetTerm}\\b`, 'i'), '_____');
      questions.push({
        id: generateId('q'),
        type: 'short-answer',
        difficulty: config.difficulty,
        prompt:
          masked !== sentence
            ? `Fill in the missing key term: "${masked}"`
            : `In your own words, define or explain "${targetTerm}" based on ${doc.title}.`,
        correctAnswer: targetTerm,
        explanation: `Expected key term: ${targetTerm}. Context: "${sentence}"`,
        sourcePage: 1,
      });
    }
  }

  return questions;
}

export function evaluateAnswer(question: QuizQuestion, userAnswer: string): boolean {
  const cleanUser = (userAnswer ?? '').trim().toLowerCase();
  const cleanCorrect = question.correctAnswer.trim().toLowerCase();
  if (!cleanUser) return false;
  if (question.type === 'short-answer') {
    return cleanUser.includes(cleanCorrect) || cleanCorrect.includes(cleanUser);
  }
  return cleanUser === cleanCorrect;
}
