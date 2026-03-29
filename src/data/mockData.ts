export interface Question {
  id: string;
  type: 'mcq' | 'coding';
  category: string;
  title: string;
  description: string;
  options?: string[];
  correctAnswer?: string;
  initialCode?: string;
  solution?: string;
}

export const mockQuestions: Question[] = [
  {
    id: '1',
    type: 'mcq',
    category: 'JavaScript',
    title: 'Closure in JavaScript',
    description: 'What is a closure in JavaScript?',
    options: [
      'A function that is returned from another function',
      'The combination of a function bundled together with references to its surrounding state',
      'A way to close the browser window',
      'A decorative pattern in JS'
    ],
    correctAnswer: 'The combination of a function bundled together with references to its surrounding state'
  },
  {
    id: '2',
    type: 'mcq',
    category: 'React',
    title: 'useEffect Hook',
    description: 'When does the useEffect hook run by default if no dependency array is provided?',
    options: [
      'Only on the first mount',
      'On every render',
      'Only when the component unmounts',
      'Never'
    ],
    correctAnswer: 'On every render'
  },
  {
    id: '3',
    type: 'coding',
    category: 'Algorithms',
    title: 'Two Sum',
    description: 'Write a function that takes an array of numbers and a target, and returns the indices of the two numbers that add up to the target.',
    initialCode: 'function twoSum(nums, target) {\n  // Write your code here\n}',
    solution: 'function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n}'
  },
  {
    id: '4',
    type: 'coding',
    category: 'Algorithms',
    title: 'FizzBuzz',
    description: 'Write a function that returns an array of strings from 1 to n. For multiples of 3, use "Fizz", for multiples of 5, use "Buzz", and for both, use "FizzBuzz".',
    initialCode: 'function fizzBuzz(n) {\n  // Write your code here\n}',
    solution: 'function fizzBuzz(n) {\n  const result = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 15 === 0) result.push("FizzBuzz");\n    else if (i % 3 === 0) result.push("Fizz");\n    else if (i % 5 === 0) result.push("Buzz");\n    else result.push(i.toString());\n  }\n  return result;\n}'
  }
];

export const mockLeaderboard = [
  { id: 1, name: 'Alex Johnson', score: 95, time: '12:45' },
  { id: 2, name: 'Sarah Chen', score: 92, time: '14:20' },
  { id: 3, name: 'Michael Smith', score: 88, time: '13:10' },
  { id: 4, name: 'Emily Davis', score: 85, time: '15:05' },
  { id: 5, name: 'David Wilson', score: 82, time: '11:50' }
];
