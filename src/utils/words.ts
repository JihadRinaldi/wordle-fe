import { WORDS } from '../constants/wordList';
export const getWordSolution = () => {
  const random = Math.floor(Math.random() * WORDS.length);
  console.log(WORDS[random]);
  return 'ROBOT';
};
