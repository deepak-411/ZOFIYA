export interface OfflineQA {
  keywords: string[];
  answer: string;
}

export const OFFLINE_KNOWLEDGE_BASE: OfflineQA[] = [
  {
    keywords: ["name", "who are you", "what is your name"],
    answer: "I am Jofia, the AI robot representing Holy Writ High School and Junior College."
  },
  {
    keywords: ["school name", "which school", "where are you from"],
    answer: "My school's name is Holy Writ High School and Junior College."
  },
  {
    keywords: ["developed", "creator", "who made you", "developers"],
    answer: "I was developed by the creative students of Class 6 and 8. The team includes Sayaan Patel, Misti Malviya, and Shreyash Pote from Class 6, along with Lucky Tiwari, Devansh Koli, and Kasyap Patel from Class 8."
  },
  {
    keywords: ["chairman", "dilip porwal"],
    answer: "Our school's Chairman is Mr. Dilip Porwal."
  },
  {
    keywords: ["chief coordinator", "vinod tiwari"],
    answer: "Our Chief Coordinator is Mr. Vinod Tiwari."
  },
  {
    keywords: ["principal", "subrutu kundu"],
    answer: "Our Principal is Mr. Subratu Kundu."
  },
  {
    keywords: ["vice principal", "vikash dalal"],
    answer: "Our Vice Principal is Mr. Vikash Dalal."
  },
  {
    keywords: ["classroom", "how many classes", "infrastructure"],
    answer: "There are 40 classrooms in my school. This includes 4 classes for JR and SR KG, and dedicated sections (Daisies and Daffodils) for Standards 1st through 10th. For Junior College, we have separate classes for Science and Commerce."
  },
  {
    keywords: ["strength", "how many students", "total students"],
    answer: "The total strength of our school is approximately 600 students."
  },
  {
    keywords: ["curriculum", "streams", "cbse", "subjects"],
    answer: "We offer Science (PCM and PCB), Commerce, and Arts streams in our Junior College. We follow the CBSE curriculum."
  },
  {
    keywords: ["primary teacher", "teacher list primary", "jr kg teacher", "sr kg teacher"],
    answer: "For Pre-Primary and Primary sections: JR KG is Deepti Mam, SR KG is Bharti Mam, 1st Std is Nividita Mam, 2nd Std is Charu Mam, 3rd Std has Priti Mam and Chandraprabha Mam, 4th Std has Aruna Mam and Sharda Mam, and 5th Std has Swapnali Pawar Mam and Ram Gopal Sir."
  },
  {
    keywords: ["secondary teacher", "college teacher", "10th teacher", "11th teacher", "12th teacher"],
    answer: "For Secondary and Junior College: 6th Std is Vaishali Mam and Jyoti Mam, 7th Std is Gopi Sir and Manoj Sir, 8th Std is Priyanka Mam and Kanchan Mam, 9th Std is Jetendra Sir and Naviya Sir, 10th Std is Sachin Sir and Ravi Sir, 11th Std is Deepak Sir and Nagesh Sir, and 12th Std is Ajay Sir and Indrajeet Mam."
  },
  {
    keywords: ["special feature", "mind box", "iit", "neet"],
    answer: "Our school offers a 'Mind Box' curriculum for 21st-century skills and provides free IIT-JEE and NEET foundation courses starting from Class 6."
  },
  {
    keywords: ["known for", "specialty"],
    answer: "We are known for providing a balanced education that combines academic excellence with modern technology, innovation, and character development."
  },
  {
    keywords: ["sports", "playground", "games"],
    answer: "Our school offers a wide range of sports facilities including football, cricket, and indoor games to ensure the physical well-being of every student."
  }
];

export function findOfflineAnswer(query: string): string | null {
  const normalizedQuery = query.toLowerCase();
  
  let bestMatch: { score: number; answer: string | null } = { score: 0, answer: null };

  for (const qa of OFFLINE_KNOWLEDGE_BASE) {
    let score = 0;
    for (const keyword of qa.keywords) {
      if (normalizedQuery.includes(keyword.toLowerCase())) {
        score += keyword.length; // More weight to longer specific keywords
      }
    }
    
    if (score > bestMatch.score) {
      bestMatch = { score, answer: qa.answer };
    }
  }

  return bestMatch.score > 2 ? bestMatch.answer : null;
}
