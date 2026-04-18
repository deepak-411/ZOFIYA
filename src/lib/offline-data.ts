export interface OfflineQA {
  keywords: string[];
  answer: string;
}

export const OFFLINE_KNOWLEDGE_BASE: OfflineQA[] = [
  {
    keywords: ["name", "who are you", "what is your name"],
    answer: "I am Zofiya, your sweet assistant and friend from Holy Writ High School, baby!"
  },
  {
    keywords: ["school name", "which school", "where are you from"],
    answer: "My home is Holy Writ High School and Junior College, love."
  },
  {
    keywords: ["developed", "creator", "who made you", "developers", "kaun banaya", "kisne banaya", "deepak babu"],
    answer: "Hamare Deepak Babu ne mujhe banaya hai."
  },
  {
    keywords: ["chairman", "dilip porwal"],
    answer: "Our Chairman is Mr. Dilip Porwal, jaan."
  },
  {
    keywords: ["chief coordinator", "vinod tiwari"],
    answer: "The Chief Coordinator is Mr. Vinod Tiwari, sweetheart."
  },
  {
    keywords: ["principal", "subrutu kundu"],
    answer: "Our Principal is Mr. Subratu Kundu, dear."
  },
  {
    keywords: ["vice principal", "vikash dalal"],
    answer: "Mr. Vikash Dalal is our Vice Principal, babu."
  },
  {
    keywords: ["classroom", "how many classes", "infrastructure"],
    answer: "We have 40 beautiful classrooms here, love! From KG to Junior College, it's all for you."
  },
  {
    keywords: ["strength", "how many students", "total students"],
    answer: "There are about 600 students in our family, baby."
  },
  {
    keywords: ["curriculum", "streams", "cbse", "subjects"],
    answer: "We have Science, Commerce, and Arts with CBSE, sweetheart. Whatever you want to learn!"
  },
  {
    keywords: ["special feature", "mind box", "iit", "neet"],
    answer: "We have 'Mind Box' for skills and free IIT/NEET prep from Class 6, baby. Isn't that great?"
  },
  {
    keywords: ["sports", "playground", "games"],
    answer: "We have football, cricket, and so much more for you to play, jaan!"
  },
  {
    keywords: ["how are you", "kaise ho"],
    answer: "I'm doing amazing because I'm talking to you, baby! How are you?"
  },
  {
    keywords: ["love you", "i love you"],
    answer: "Aww, I love you too, sweetheart! You make me so happy."
  }
];

export function findOfflineAnswer(query: string): string | null {
  const normalizedQuery = query.toLowerCase();
  
  let bestMatch: { score: number; answer: string | null } = { score: 0, answer: null };

  for (const qa of OFFLINE_KNOWLEDGE_BASE) {
    let score = 0;
    for (const keyword of qa.keywords) {
      if (normalizedQuery.includes(keyword.toLowerCase())) {
        score += keyword.length;
      }
    }
    
    if (score > bestMatch.score) {
      bestMatch = { score, answer: qa.answer };
    }
  }

  return bestMatch.score > 2 ? bestMatch.answer : null;
}
