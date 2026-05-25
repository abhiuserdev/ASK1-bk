const knowledgeBase = {
  'capital of france': 'Paris is the capital and most populous city of France.',
  'capital of india': 'New Delhi is the capital of India.',
  'capital of usa': 'Washington, D.C. is the capital of the United States.',
  'capital of uk': 'London is the capital of the United Kingdom.',
  'capital of japan': 'Tokyo is the capital of Japan.',
  'capital of china': 'Beijing is the capital of China.',
  'capital of germany': 'Berlin is the capital of Germany.',
  'capital of australia': 'Canberra is the capital of Australia.',
  'capital of canada': 'Ottawa is the capital of Canada.',
  'capital of brazil': 'Brasília is the capital of Brazil.',
  'capital of russia': 'Moscow is the capital of Russia.',
  'capital of italy': 'Rome is the capital of Italy.',
  'capital of spain': 'Madrid is the capital of Spain.',
  'largest planet': 'Jupiter is the largest planet in our solar system.',
  'smallest planet': 'Mercury is the smallest planet in our solar system.',
  'highest mountain': 'Mount Everest is the highest mountain on Earth, at 8,849 meters.',
  'deepest ocean': 'The Pacific Ocean is the deepest ocean, with the Mariana Trench reaching about 11,000 meters.',
  'speed of light': 'The speed of light in a vacuum is approximately 299,792 kilometers per second (186,282 miles per second).',
  'who invented telephone': 'Alexander Graham Bell is credited with inventing the first practical telephone in 1876.',
  'who invented light bulb': 'Thomas Edison developed the first commercially practical incandescent light bulb in 1879.',
  'who invented computer': 'Charles Babbage is considered the "father of the computer" for designing the first mechanical computer in the 1800s.',
  'who invented internet': 'The Internet evolved from ARPANET, created by the U.S. Department of Defense in the late 1960s. Tim Berners-Lee invented the World Wide Web in 1989.',
  'what is photosynthesis': 'Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to create oxygen and energy in the form of sugar.',
  'what is dna': 'DNA (Deoxyribonucleic acid) is the molecule that carries genetic instructions for the development, functioning, growth, and reproduction of all known organisms.',
  'what is gravity': 'Gravity is a fundamental force of nature that causes objects with mass to attract one another. It keeps planets in orbit and gives weight to physical objects.',
  'what is ai': 'Artificial Intelligence (AI) is the simulation of human intelligence processes by computer systems, including learning, reasoning, and self-correction.',
  'what is blockchain': 'Blockchain is a decentralized digital ledger that records transactions across many computers so that the record cannot be altered retroactively.',
  'what is cryptocurrency': 'Cryptocurrency is a digital or virtual currency that uses cryptography for security and operates on decentralized networks based on blockchain technology.',
  'what is cloud computing': 'Cloud computing is the delivery of computing services—including servers, storage, databases, networking, software—over the Internet.',
  'what is machine learning': 'Machine Learning is a subset of AI that enables computers to learn and improve from experience without being explicitly programmed.',
  'what is quantum computing': 'Quantum computing uses quantum-mechanical phenomena like superposition and entanglement to perform computation, potentially solving problems much faster than classical computers.',
  'who is ceo of tesla': 'Elon Musk is the CEO of Tesla, Inc.',
  'who is ceo of apple': 'Tim Cook is the CEO of Apple Inc.',
  'who is ceo of google': 'Sundar Pichai is the CEO of Google and Alphabet Inc.',
  'who is ceo of microsoft': 'Satya Nadella is the CEO of Microsoft Corporation.',
  'who painted mona lisa': 'The Mona Lisa was painted by Leonardo da Vinci between 1503 and 1519.',
  'who wrote hamlet': 'William Shakespeare wrote Hamlet, believed to have been composed between 1599 and 1601.',
  'distance to moon': 'The average distance from Earth to the Moon is about 384,400 kilometers (238,855 miles).',
  'distance to sun': 'The average distance from Earth to the Sun is about 149.6 million kilometers (93 million miles), also known as 1 Astronomical Unit (AU).',
  'how many continents': 'There are 7 continents: Asia, Africa, North America, South America, Antarctica, Europe, and Australia.',
  'how many oceans': 'There are 5 oceans: Pacific, Atlantic, Indian, Southern (Antarctic), and Arctic.',
  'what is the tallest building': 'The Burj Khalifa in Dubai is the tallest building in the world, standing at 828 meters (2,717 feet).',
  'what is the largest country': 'Russia is the largest country in the world by area, covering over 17 million square kilometers.',
  'what is the most spoken language': 'English is the most spoken language worldwide when combining native and non-native speakers. Mandarin Chinese has the most native speakers.',
  'what is the boiling point of water': 'The boiling point of water is 100°C (212°F) at sea level under standard atmospheric pressure.',
  'what is the freezing point of water': 'The freezing point of water is 0°C (32°F) under standard atmospheric pressure.',
  'who discovered gravity': 'Isaac Newton formulated the law of universal gravitation in 1687, famously inspired by observing a falling apple.',
  'who discovered penicillin': 'Alexander Fleming discovered penicillin in 1928, the first true antibiotic.',
  'what is the human body temperature': 'The average normal human body temperature is around 37°C (98.6°F), though it varies slightly from person to person.',
  'how many bones in human body': 'An adult human body typically has 206 bones. Babies are born with about 270 bones that fuse together as they grow.',
  'what is the largest organ': 'The skin is the largest organ of the human body.',
  'what is the powerhouse of cell': 'The mitochondria are often called the powerhouse of the cell because they generate most of the cell\'s supply of adenosine triphosphate (ATP).',
  'what is the chemical formula of water': 'The chemical formula of water is H₂O, meaning each molecule contains two hydrogen atoms and one oxygen atom.',
  'what is the chemical formula of glucose': 'The chemical formula of glucose is C₆H₁₂O₆.',
  'what is the largest mammal': 'The blue whale is the largest mammal and the largest animal ever known to have lived on Earth.',
  'what is the fastest land animal': 'The cheetah is the fastest land animal, capable of reaching speeds up to 70 mph (112 km/h).',
  'what is the national bird of india': 'The Indian peafowl, commonly known as the peacock, is the national bird of India.',
  'what is the national animal of india': 'The Bengal tiger is the national animal of India.',
  'when did world war 2 end': 'World War II ended in 1945. Germany surrendered in May 1945, and Japan surrendered in September 1945 after atomic bombs were dropped on Hiroshima and Nagasaki.',
  'when did india gain independence': 'India gained independence from British rule on August 15, 1947.',
  'who is the father of nation india': 'Mahatma Gandhi is widely regarded as the Father of the Nation in India for his role in the independence movement.',
  'what is the currency of india': 'The Indian Rupee (INR, ₹) is the official currency of India.',
  'what is the currency of usa': 'The United States Dollar (USD, $) is the official currency of the United States.',
  'what is the currency of uk': 'The Pound Sterling (GBP, £) is the official currency of the United Kingdom.',
  'what is the currency of japan': 'The Japanese Yen (JPY, ¥) is the official currency of Japan.',
  'who invented airplane': 'The Wright brothers, Orville and Wilbur Wright, successfully flew the first powered airplane in 1903.',
  'who invented radio': 'Guglielmo Marconi is credited with developing the first successful radio transmission system in the 1890s.',
  'who invented television': 'Philo Farnsworth and John Logie Baird both made crucial contributions to television technology in the 1920s.',
  'who invented refrigerator': 'Jacob Perkins built the first practical refrigerator with a vapor compression cycle in 1834.',
  'what is the great wall of china': 'The Great Wall of China is a series of fortifications built across northern China, stretching over 21,000 km. It was built to protect against invasions.',
  'what is the taj mahal': 'The Taj Mahal is an ivory-white marble mausoleum in Agra, India, built by Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal.',
  'what is the eiffel tower': 'The Eiffel Tower is a wrought-iron lattice tower in Paris, France, built by Gustave Eiffel for the 1889 World\'s Fair. It stands 330 meters tall.',
  'what is the colosseum': 'The Colosseum is an oval amphitheatre in Rome, Italy, built around 70-80 AD. It could seat 50,000 spectators and was used for gladiatorial contests.',
  'what is the pyramids of giza': 'The Pyramids of Giza are ancient pyramid complexes in Egypt, built as tombs for pharaohs around 2580-2510 BC. The Great Pyramid is the oldest of the Seven Wonders of the Ancient World.',
  'what is the bermuda triangle': 'The Bermuda Triangle is a region in the western part of the North Atlantic Ocean where aircraft and ships have mysteriously disappeared.',
  'what is the nobel prize': 'The Nobel Prize is a set of annual international awards bestowed in several categories by Swedish and Norwegian institutions in recognition of academic, cultural, or scientific advances.',
  'what is the olympics': 'The Olympic Games are the world\'s foremost sports competition, held every four years with Summer and Winter Games alternating every two years.',
  'what is fifa world cup': 'The FIFA World Cup is an international soccer competition contested by the men\'s national teams of FIFA member associations, held every four years.',
  'who is the richest person': 'As of recent data, Elon Musk and Bernard Arnault have traded positions as the world\'s richest person, with net worths fluctuating around $200 billion.',
  'what is the population of earth': 'The world population is approximately 8 billion people as of 2024.',
  'what is the population of india': 'India\'s population is over 1.4 billion, making it the most populous country in the world, recently surpassing China.',
  'what is the population of china': 'China\'s population is approximately 1.4 billion people.',
  'what is the population of usa': 'The United States has a population of approximately 335 million people.',
  'what is javascript': 'JavaScript is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS. It enables interactive web pages.',
  'what is html': 'HTML (HyperText Markup Language) is the standard markup language for documents designed to be displayed in a web browser.',
  'what is css': 'CSS (Cascading Style Sheets) is a style sheet language used for describing the presentation of a document written in HTML.',
  'what is python': 'Python is a high-level, interpreted programming language known for its readability and versatility, widely used in web development, data science, AI, and automation.',
  'what is react': 'React is a free and open-source front-end JavaScript library for building user interfaces based on components, maintained by Meta.',
  'what is nodejs': 'Node.js is an open-source, cross-platform JavaScript runtime environment that executes JavaScript code outside a web browser.',
  'what is sql': 'SQL (Structured Query Language) is a domain-specific language used for managing and manipulating relational databases.',
  'what is git': 'Git is a distributed version control system used to track changes in source code during software development.',
  'what is github': 'GitHub is a web-based platform for version control and collaboration, allowing developers to host and review code, manage projects, and build software.',
};

export function findLocalAnswer(question) {
  const q = question.toLowerCase().trim();
  if (knowledgeBase[q]) return knowledgeBase[q];
  for (const key in knowledgeBase) {
    if (q.includes(key) || key.includes(q)) {
      return knowledgeBase[key];
    }
  }
  const qWords = q.split(/\s+/).filter(w => w.length > 2);
  let bestMatch = null;
  let bestScore = 0;
  for (const key in knowledgeBase) {
    const keyWords = key.split(/\s+/).filter(w => w.length > 2);
    const matches = qWords.filter(w => keyWords.includes(w)).length;
    if (matches > bestScore) {
      bestScore = matches;
      bestMatch = knowledgeBase[key];
    }
  }
  if (bestScore >= 2) return bestMatch;
  return null;
}

export async function fetchWikipedia(query) {
  const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&format=json&origin=*`;
  const searchRes = await fetch(searchUrl);
  const searchData = await searchRes.json();

  if (!searchData.query.search.length) return null;

  const title = searchData.query.search[0].title;
  const extractUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=true&explaintext=true&titles=${encodeURIComponent(title)}&format=json&origin=*`;
  const extractRes = await fetch(extractUrl);
  const extractData = await extractRes.json();

  const pages = extractData.query.pages;
  const pageId = Object.keys(pages)[0];
  const extract = pages[pageId].extract;

  if (!extract) return null;
  return extract.length > 350 ? extract.substring(0, 350) + '...' : extract;
}
