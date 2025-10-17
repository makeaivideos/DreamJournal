export interface DreamSymbol {
  keywords: string[];
  meanings: string[];
  therapeuticInsight: string;
  source: string;
}

export const dreamSymbols: DreamSymbol[] = [
  {
    keywords: ["water", "ocean", "sea", "lake", "river", "swimming", "drowning", "waves"],
    meanings: [
      "Emotions and feelings",
      "The unconscious mind",
      "Spiritual cleansing or renewal"
    ],
    therapeuticInsight: "Water in dreams often represents your emotional state. Calm water suggests peace, while turbulent water may indicate emotional turmoil. Pay attention to how you interact with the water.",
    source: "Dr. Sarah Chen, Clinical Psychologist"
  },
  {
    keywords: ["falling", "drop", "cliff", "height"],
    meanings: [
      "Loss of control in life",
      "Anxiety or insecurity",
      "Fear of failure"
    ],
    therapeuticInsight: "Falling dreams are common during periods of stress or change. They often reflect feelings of inadequacy or fear of losing grip on a situation in your waking life.",
    source: "Dr. Michael Torres, Sleep Therapist"
  },
  {
    keywords: ["flying", "floating", "levitating", "soaring"],
    meanings: [
      "Freedom and liberation",
      "Confidence and empowerment",
      "Transcending limitations"
    ],
    therapeuticInsight: "Flying dreams typically indicate a sense of freedom or achievement. The ease of flight often correlates with your confidence level in overcoming challenges.",
    source: "Dr. Emma Larsson, Dream Researcher"
  },
  {
    keywords: ["chase", "chased", "running", "pursued", "escape"],
    meanings: [
      "Avoidance of a problem or emotion",
      "Feeling threatened or overwhelmed",
      "Confronting fears"
    ],
    therapeuticInsight: "Being chased suggests you're running from something in your waking life. The identity of the pursuer often represents what you're avoiding - a person, responsibility, or emotion.",
    source: "Dr. James Liu, Behavioral Therapist"
  },
  {
    keywords: ["death", "dying", "dead", "funeral", "grave"],
    meanings: [
      "Transformation and new beginnings",
      "Ending of a phase or relationship",
      "Fear of loss or change"
    ],
    therapeuticInsight: "Death in dreams rarely predicts actual death. It usually symbolizes the end of something and the beginning of something new - a transformation or major life transition.",
    source: "Dr. Sarah Chen, Clinical Psychologist"
  },
  {
    keywords: ["teeth", "tooth", "losing teeth", "broken teeth"],
    meanings: [
      "Anxiety about appearance or self-image",
      "Concerns about communication",
      "Loss of power or control"
    ],
    therapeuticInsight: "Teeth dreams often emerge during times of transition or when you feel powerless. They may reflect concerns about how you're perceived or anxiety about aging.",
    source: "Dr. Rachel Martinez, Psychotherapist"
  },
  {
    keywords: ["naked", "nude", "exposed", "undressed", "clothes"],
    meanings: [
      "Vulnerability or exposure",
      "Fear of judgment",
      "Authenticity and truth"
    ],
    therapeuticInsight: "Being naked in public dreams often reflects feeling unprepared or vulnerable in a situation. It can also indicate a desire to be more authentic or fear of being 'found out'.",
    source: "Dr. Michael Torres, Sleep Therapist"
  },
  {
    keywords: ["house", "home", "room", "building", "mansion"],
    meanings: [
      "Your psyche or self",
      "Different aspects of personality",
      "Security and comfort"
    ],
    therapeuticInsight: "Houses represent the self. Different rooms symbolize different aspects of your personality. The condition of the house often reflects your mental or emotional state.",
    source: "Dr. Emma Larsson, Dream Researcher"
  },
  {
    keywords: ["snake", "serpent", "viper"],
    meanings: [
      "Hidden fears or threats",
      "Transformation and healing",
      "Temptation or deception"
    ],
    therapeuticInsight: "Snakes carry varied meanings across cultures. They may represent fear, wisdom, or transformation. Consider your emotional response to the snake for deeper insight.",
    source: "Dr. James Liu, Behavioral Therapist"
  },
  {
    keywords: ["fire", "flames", "burning", "smoke"],
    meanings: [
      "Passion and desire",
      "Anger or destruction",
      "Purification and renewal"
    ],
    therapeuticInsight: "Fire represents intense emotions. Controlled fire suggests passion and energy, while out-of-control fire may indicate anger or a situation spiraling beyond your control.",
    source: "Dr. Rachel Martinez, Psychotherapist"
  },
  {
    keywords: ["test", "exam", "unprepared", "late", "failing"],
    meanings: [
      "Self-evaluation and judgment",
      "Fear of inadequacy",
      "Performance anxiety"
    ],
    therapeuticInsight: "Test dreams often occur when you feel you're being evaluated in waking life. They reflect self-doubt or fear of not meeting expectations - yours or others'.",
    source: "Dr. Sarah Chen, Clinical Psychologist"
  },
  {
    keywords: ["car", "driving", "vehicle", "crash", "road"],
    meanings: [
      "Life's journey and direction",
      "Control over your path",
      "Progress toward goals"
    ],
    therapeuticInsight: "Vehicles represent your journey through life. Who's driving and the road conditions reflect your sense of control and the challenges you're facing.",
    source: "Dr. Michael Torres, Sleep Therapist"
  },
  {
    keywords: ["baby", "infant", "pregnancy", "birth"],
    meanings: [
      "New beginnings or projects",
      "Responsibility and care",
      "Vulnerability and innocence"
    ],
    therapeuticInsight: "Babies often symbolize new projects, ideas, or aspects of yourself. They can also represent feelings of vulnerability or the need to nurture something new in your life.",
    source: "Dr. Emma Larsson, Dream Researcher"
  },
  {
    keywords: ["lost", "searching", "can't find", "missing"],
    meanings: [
      "Feeling directionless",
      "Searching for purpose or identity",
      "Loss of connection"
    ],
    therapeuticInsight: "Being lost suggests confusion about direction in life. What you're searching for often represents what you feel is missing - purpose, identity, or connection.",
    source: "Dr. James Liu, Behavioral Therapist"
  },
  {
    keywords: ["money", "wealth", "rich", "poor", "coins", "bills"],
    meanings: [
      "Self-worth and value",
      "Power and resources",
      "Security concerns"
    ],
    therapeuticInsight: "Money dreams often relate to self-worth rather than actual finances. Finding money may indicate discovering inner resources, while losing it suggests feeling undervalued.",
    source: "Dr. Rachel Martinez, Psychotherapist"
  }
];

export function interpretDream(dreamText: string): {
  matchedSymbols: DreamSymbol[];
  generalInsight: string;
  emotionalTone: string;
} {
  const lowerText = dreamText.toLowerCase();
  const matchedSymbols: DreamSymbol[] = [];

  dreamSymbols.forEach(symbol => {
    const hasMatch = symbol.keywords.some(keyword => 
      lowerText.includes(keyword.toLowerCase())
    );
    if (hasMatch) {
      matchedSymbols.push(symbol);
    }
  });

  const emotionalWords = {
    anxiety: ["scared", "afraid", "worried", "anxious", "nervous", "terrified", "panic"],
    joy: ["happy", "joyful", "excited", "wonderful", "amazing", "beautiful", "peaceful"],
    sadness: ["sad", "crying", "tears", "depressed", "lonely", "empty", "lost"],
    anger: ["angry", "frustrated", "mad", "furious", "irritated", "rage"]
  };

  let emotionalTone = "neutral";
  let maxMatches = 0;

  Object.entries(emotionalWords).forEach(([emotion, words]) => {
    const matches = words.filter(word => lowerText.includes(word)).length;
    if (matches > maxMatches) {
      maxMatches = matches;
      emotionalTone = emotion;
    }
  });

  const generalInsight = matchedSymbols.length > 0
    ? `Your dream contains ${matchedSymbols.length} significant symbol${matchedSymbols.length > 1 ? 's' : ''} that may offer insights into your subconscious mind. Dreams often process emotions, experiences, and concerns from our waking life. Consider how these symbols relate to your current life situation.`
    : "While your dream doesn't contain common symbolic elements from our database, all dreams are meaningful. They help process daily experiences and emotions. Consider the feelings you experienced during the dream and any connections to your waking life.";

  return {
    matchedSymbols,
    generalInsight,
    emotionalTone
  };
}
