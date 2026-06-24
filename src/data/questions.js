export const questions = [
  // Programming - Easy
  { id: 1, category: "Programming", difficulty: "Easy", question: "Which language is used for React development?", options: ["Python", "JavaScript", "Java", "C++"], answer: "JavaScript" },
  { id: 101, category: "Programming", difficulty: "Easy", question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Tool Markup Language"], answer: "Hyper Text Markup Language" },
  { id: 102, category: "Programming", difficulty: "Easy", question: "Which symbol is used for comments in JavaScript?", options: ["//", "/*", "<!--", "#"], answer: "//" },
  
  // Programming - Medium
  { id: 2, category: "Programming", difficulty: "Medium", question: "What is the purpose of a useMemo hook in React?", options: ["To cause side effects", "To memoize a callback function", "To memoize a calculated value", "To manipulate the DOM directly"], answer: "To memoize a calculated value" },
  { id: 103, category: "Programming", difficulty: "Medium", question: "Which method is used to add an element to the end of an array in JS?", options: ["push()", "pop()", "shift()", "unshift()"], answer: "push()" },
  { id: 104, category: "Programming", difficulty: "Medium", question: "What is the output of typeof null in JavaScript?", options: ["null", "undefined", "object", "string"], answer: "object" },
  
  // Programming - Hard
  { id: 3, category: "Programming", difficulty: "Hard", question: "In JavaScript, what is a closure?", options: ["A variable declared with const", "A function bundled together with its lexical environment", "A block of code inside a loop", "A method to close browser tabs"], answer: "A function bundled together with its lexical environment" },
  { id: 105, category: "Programming", difficulty: "Hard", question: "What does the 'this' keyword refer to in a JavaScript arrow function?", options: ["The object calling the function", "The window object", "The lexical scope enclosing the function", "Undefined"], answer: "The lexical scope enclosing the function" },
  { id: 106, category: "Programming", difficulty: "Hard", question: "In React, what is the default behavior of the Context API when a provider value changes?", options: ["Only the direct children re-render", "All consuming components re-render", "No components re-render unless explicitly told", "The entire app re-renders"], answer: "All consuming components re-render" },
  
  // Science - Easy
  { id: 4, category: "Science", difficulty: "Easy", question: "What planet is known as the Red Planet?", options: ["Venus", "Jupiter", "Mars", "Saturn"], answer: "Mars" },
  { id: 201, category: "Science", difficulty: "Easy", question: "What gas do plants absorb from the atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: "Carbon Dioxide" },
  { id: 202, category: "Science", difficulty: "Easy", question: "What is the boiling point of water at sea level in Celsius?", options: ["50", "90", "100", "120"], answer: "100" },

  // Science - Medium
  { id: 5, category: "Science", difficulty: "Medium", question: "What is the chemical symbol for Gold?", options: ["Au", "Ag", "Fe", "Cu"], answer: "Au" },
  { id: 203, category: "Science", difficulty: "Medium", question: "Which subatomic particle has a negative charge?", options: ["Proton", "Neutron", "Electron", "Photon"], answer: "Electron" },
  { id: 204, category: "Science", difficulty: "Medium", question: "What part of the cell is known as the powerhouse?", options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"], answer: "Mitochondria" },

  // Science - Hard
  { id: 6, category: "Science", difficulty: "Hard", question: "What is the hardest naturally occurring substance on Earth?", options: ["Graphene", "Diamond", "Tungsten", "Lonsdaleite"], answer: "Diamond" },
  { id: 205, category: "Science", difficulty: "Hard", question: "What is the most abundant element in the universe?", options: ["Oxygen", "Carbon", "Helium", "Hydrogen"], answer: "Hydrogen" },
  { id: 206, category: "Science", difficulty: "Hard", question: "Which theory explains the origin of the universe?", options: ["Steady State Theory", "Big Bang Theory", "Nebular Hypothesis", "String Theory"], answer: "Big Bang Theory" },
  
  // General Knowledge - Easy
  { id: 7, category: "General Knowledge", difficulty: "Easy", question: "How many continents are there on Earth?", options: ["5", "6", "7", "8"], answer: "7" },
  { id: 301, category: "General Knowledge", difficulty: "Easy", question: "What is the capital of France?", options: ["Berlin", "Madrid", "Rome", "Paris"], answer: "Paris" },
  { id: 302, category: "General Knowledge", difficulty: "Easy", question: "How many days are in a leap year?", options: ["364", "365", "366", "367"], answer: "366" },

  // General Knowledge - Medium
  { id: 8, category: "General Knowledge", difficulty: "Medium", question: "Which country has the highest population?", options: ["India", "USA", "China", "Indonesia"], answer: "India" },
  { id: 303, category: "General Knowledge", difficulty: "Medium", question: "What is the currency of Japan?", options: ["Yuan", "Won", "Yen", "Dollar"], answer: "Yen" },
  { id: 304, category: "General Knowledge", difficulty: "Medium", question: "Which language has the most native speakers?", options: ["English", "Spanish", "Hindi", "Mandarin Chinese"], answer: "Mandarin Chinese" },

  // General Knowledge - Hard
  { id: 9, category: "General Knowledge", difficulty: "Hard", question: "What is the smallest country in the world by land area?", options: ["Monaco", "Nauru", "Tuvalu", "Vatican City"], answer: "Vatican City" },
  { id: 305, category: "General Knowledge", difficulty: "Hard", question: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: "Nile" },
  { id: 306, category: "General Knowledge", difficulty: "Hard", question: "Which element is said to keep bones strong?", options: ["Iron", "Calcium", "Potassium", "Zinc"], answer: "Calcium" },

  // Sports - Easy
  { id: 10, category: "Sports", difficulty: "Easy", question: "In soccer, how many players from one team are on the field at a time?", options: ["9", "10", "11", "12"], answer: "11" },
  { id: 401, category: "Sports", difficulty: "Easy", question: "What sport is known as the 'king of sports'?", options: ["Basketball", "Cricket", "Soccer (Football)", "Tennis"], answer: "Soccer (Football)" },
  { id: 402, category: "Sports", difficulty: "Easy", question: "How many points is a touchdown worth in American football?", options: ["3", "5", "6", "7"], answer: "6" },

  // Sports - Medium
  { id: 11, category: "Sports", difficulty: "Medium", question: "Which country won the 2018 FIFA World Cup?", options: ["Brazil", "Germany", "Argentina", "France"], answer: "France" },
  { id: 403, category: "Sports", difficulty: "Medium", question: "In tennis, what piece of fruit is found at the top of the men's Wimbledon trophy?", options: ["Apple", "Pineapple", "Strawberry", "Grape"], answer: "Pineapple" },
  { id: 404, category: "Sports", difficulty: "Medium", question: "How long is a marathon?", options: ["26.2 miles", "24.2 miles", "28.2 miles", "30.2 miles"], answer: "26.2 miles" },

  // Sports - Hard
  { id: 12, category: "Sports", difficulty: "Hard", question: "In what year were the first modern Olympic Games held?", options: ["1896", "1900", "1904", "1912"], answer: "1896" },
  { id: 405, category: "Sports", difficulty: "Hard", question: "Who holds the record for the most Olympic gold medals?", options: ["Usain Bolt", "Michael Phelps", "Carl Lewis", "Mark Spitz"], answer: "Michael Phelps" },
  { id: 406, category: "Sports", difficulty: "Hard", question: "What is the maximum break possible in a standard game of snooker?", options: ["147", "155", "160", "180"], answer: "147" },

  // History - Easy
  { id: 13, category: "History", difficulty: "Easy", question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"], answer: "George Washington" },
  { id: 501, category: "History", difficulty: "Easy", question: "Which ship sank in 1912 on its maiden voyage?", options: ["Lusitania", "Titanic", "Britannic", "Queen Mary"], answer: "Titanic" },
  { id: 502, category: "History", difficulty: "Easy", question: "Who discovered America in 1492?", options: ["Vasco da Gama", "Ferdinand Magellan", "Christopher Columbus", "James Cook"], answer: "Christopher Columbus" },

  // History - Medium
  { id: 14, category: "History", difficulty: "Medium", question: "In which year did World War II end?", options: ["1943", "1945", "1947", "1950"], answer: "1945" },
  { id: 503, category: "History", difficulty: "Medium", question: "Who was the first woman to fly solo across the Atlantic?", options: ["Amelia Earhart", "Bessie Coleman", "Harriet Quimby", "Jacqueline Cochran"], answer: "Amelia Earhart" },
  { id: 504, category: "History", difficulty: "Medium", question: "What wall was torn down in 1989?", options: ["Great Wall of China", "Berlin Wall", "Hadrian's Wall", "Western Wall"], answer: "Berlin Wall" },

  // History - Hard
  { id: 15, category: "History", difficulty: "Hard", question: "Which ancient civilization built the Machu Picchu complex in Peru?", options: ["Aztecs", "Mayans", "Incas", "Olmecs"], answer: "Incas" },
  { id: 505, category: "History", difficulty: "Hard", question: "Who was the last Tsar of Russia?", options: ["Alexander III", "Nicholas II", "Ivan the Terrible", "Peter the Great"], answer: "Nicholas II" },
  { id: 506, category: "History", difficulty: "Hard", question: "In what year did the French Revolution begin?", options: ["1776", "1789", "1804", "1815"], answer: "1789" }
];

export const categories = Array.from(new Set(questions.map((q) => q.category)));
export const difficulties = Array.from(new Set(questions.map((q) => q.difficulty)));
