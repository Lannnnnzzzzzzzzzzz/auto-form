export function parseQuestions(text, format = 'ABCD') {
  const questions = [];
  const lines = text.split('\n').filter(line => line.trim());
  
  let currentQuestion = null;
  let currentOptions = [];
  let correctAnswer = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Check if it's a question (starts with number)
    const questionMatch = line.match(/^(\d+)\.\s*(.+)/);
    if (questionMatch) {
      // Save previous question if exists
      if (currentQuestion) {
        questions.push({
          question: currentQuestion,
          options: currentOptions,
          correctAnswer: correctAnswer,
        });
      }

      currentQuestion = questionMatch[2];
      currentOptions = [];
      correctAnswer = null;
      continue;
    }

    // Check if it's an option
    const optionPattern = format === 'ABCD' 
      ? /^([A-D])\.\s*(.+)/
      : /^([a-d])\.\s*(.+)/;
    
    const optionMatch = line.match(optionPattern);
    if (optionMatch) {
      currentOptions.push({
        letter: optionMatch[1],
        text: optionMatch[2],
      });
      continue;
    }

    // Check if it's an answer
    const answerMatch = line.match(/^Jawaban:\s*([A-Da-d])/i);
    if (answerMatch) {
      correctAnswer = answerMatch[1].toUpperCase();
    }
  }

  // Add last question
  if (currentQuestion) {
    questions.push({
      question: currentQuestion,
      options: currentOptions,
      correctAnswer: correctAnswer,
    });
  }

  return questions;
}

export function formatQuestionsForPreview(questions) {
  return questions.map((q, index) => ({
    id: index + 1,
    ...q,
  }));
}
