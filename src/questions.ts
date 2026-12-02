type Option = { id: string; text: string };
export type Question = { id: number; question: string; answers: Option[] };

export const questions: Question[] = [
  {
    id: 1,
    question: "When faced with a challenge, you usually:",
    answers: [
      { id: "A", text: "Rely on faith that things will work out." },
      {
        id: "B",
        text: "Throw yourself into finding a solution with enthusiasm.",
      },
      { id: "C", text: "Try to keep things calm and uncomplicated." },
      {
        id: "D",
        text: "Think about how others are affected and support them.",
      },
      {
        id: "E",
        text: "Reflect quietly and accept that you might still have more to learn.",
      },
    ],
  },
  {
    id: 2,
    question: "Your friends would describe you as:",
    answers: [
      { id: "A", text: "Dependable and calm." },
      { id: "B", text: "Energetic and driven." },
      { id: "C", text: "Peaceful and down-to-earth." },
      { id: "D", text: "Caring and empathetic." },
      { id: "E", text: "Modest and grounded." },
    ],
  },
  {
    id: 3,
    question: "When someone disagrees with you, you:",
    answers: [
      { id: "A", text: "Listen and trust that understanding will come." },
      { id: "B", text: "Stand up passionately for your view." },
      { id: "C", text: "Avoid unnecessary conflict." },
      { id: "D", text: "Try to see their perspective and show kindness." },
      { id: "E", text: "Admit when you might be wrong and learn from it." },
    ],
  },
  {
    id: 4,
    question: "You feel happiest when:",
    answers: [
      { id: "A", text: "You’ve supported others and seen good come from it." },
      { id: "B", text: "You’re working toward a goal that excites you." },
      { id: "C", text: "Life feels balanced and peaceful." },
      { id: "D", text: "You’ve made someone’s day a little brighter." },
      { id: "E", text: "You’ve grown through humility or service." },
    ],
  },
  {
    id: 5,
    question: "Your ideal way to spend a free afternoon:",
    answers: [
      { id: "A", text: "Praying, reflecting, or journaling." },
      { id: "B", text: "Volunteering for a project or team event." },
      { id: "C", text: "Reading, walking, or enjoying quiet simplicity." },
      { id: "D", text: "Helping a friend or family member in need." },
      { id: "E", text: "Listening to others’ stories and learning from them." },
    ],
  },
  {
    id: 6,
    question: "When plans fall apart, you:",
    answers: [
      { id: "A", text: "Trust that there’s a reason and stay calm." },
      { id: "B", text: "Quickly brainstorm a new plan." },
      { id: "C", text: "Go with the flow — no need to stress." },
      { id: "D", text: "Comfort those who are upset." },
      { id: "E", text: "Reflect on what went wrong without blaming others." },
    ],
  },
  {
    id: 7,
    question: "You’re most inspired by:",
    answers: [
      { id: "A", text: "People who live with deep faith." },
      { id: "B", text: "Leaders with passion and purpose." },
      { id: "C", text: "Those who live simply and authentically." },
      { id: "D", text: "Individuals who care for the forgotten." },
      { id: "E", text: "People who quietly serve without seeking attention." },
    ],
  },
  {
    id: 8,
    question: "A good day feels like:",
    answers: [
      { id: "A", text: "I felt connected and at peace." },
      { id: "B", text: "I gave my all and made progress." },
      { id: "C", text: "I appreciated the small joys." },
      { id: "D", text: "I made a difference for someone." },
      { id: "E", text: "I learned or grew in self-awareness." },
    ],
  },
  {
    id: 9,
    question: "When working in a group, you:",
    answers: [
      { id: "A", text: "Encourage unity and trust everyone’s strengths." },
      { id: "B", text: "Motivate others and lead by energy." },
      { id: "C", text: "Keep things organized and simple." },
      { id: "D", text: "Make sure everyone feels heard and valued." },
      { id: "E", text: "Support quietly from behind the scenes." },
    ],
  },
  {
    id: 10,
    question: "If a friend is struggling, you:",
    answers: [
      { id: "A", text: "Remind them to have faith and stay hopeful." },
      { id: "B", text: "Help them find practical ways to fix the problem." },
      { id: "C", text: "Simplify things so they feel less overwhelmed." },
      { id: "D", text: "Listen deeply and show empathy." },
      { id: "E", text: "Offer support humbly without taking credit." },
    ],
  },
  {
    id: 11,
    question: "You’d rather:",
    answers: [
      { id: "A", text: "Pray and trust in God’s plan." },
      { id: "B", text: "Take bold action toward your dreams." },
      { id: "C", text: "Keep life stress-free and focused on essentials." },
      { id: "D", text: "Be there for others who need you." },
      { id: "E", text: "Serve quietly without recognition." },
    ],
  },
  {
    id: 12,
    question: "When someone compliments you, you:",
    answers: [
      { id: "A", text: "Thank them but give credit to God or others." },
      { id: "B", text: "Smile — it feels good to be recognized!" },
      { id: "C", text: "Feel awkward and change the subject." },
      { id: "D", text: "Appreciate their kindness and return a compliment." },
      { id: "E", text: "Accept it humbly and move on." },
    ],
  },
  {
    id: 13,
    question: "You think the world needs more:",
    answers: [
      { id: "A", text: "Faith and confidence in God." },
      { id: "B", text: "Passionate people with purpose." },
      { id: "C", text: "Contentment and less chaos." },
      { id: "D", text: "Kindness and empathy." },
      { id: "E", text: "Humble service and gratitude." },
    ],
  },
  {
    id: 14,
    question: "When starting something new, you:",
    answers: [
      { id: "A", text: "Pray and trust the process." },
      { id: "B", text: "Dive in with enthusiasm." },
      { id: "C", text: "Keep it simple and clear." },
      { id: "D", text: "Think about how it might help others." },
      { id: "E", text: "Approach it with humility and openness." },
    ],
  },
  {
    id: 15,
    question: "In stressful times, you:",
    answers: [
      { id: "A", text: "Stay calm and rely on trust." },
      { id: "B", text: "Channel energy into problem-solving." },
      { id: "C", text: "Focus on the basics and simplify." },
      { id: "D", text: "Support others emotionally." },
      { id: "E", text: "Quietly persevere and stay humble." },
    ],
  },
  {
    id: 16,
    question: "A quote that speaks to you most:",
    answers: [
      { id: "A", text: "Let go and let God." },
      { id: "B", text: "Set the world on fire." },
      { id: "C", text: "Less is more." },
      { id: "D", text: "Love one another." },
      { id: "E", text: "Blessed are the meek." },
    ],
  },
  {
    id: 17,
    question: "When helping others, your main motivation is:",
    answers: [
      { id: "A", text: "Faith that service builds trust in God’s plan." },
      { id: "B", text: "Passion for doing what’s right." },
      { id: "C", text: "Desire to make life easier and simpler." },
      { id: "D", text: "Genuine care for their feelings and needs." },
      { id: "E", text: "Love of serving quietly and humbly." },
    ],
  },
  {
    id: 18,
    question: "People often come to you for:",
    answers: [
      { id: "A", text: "Reassurance and calm." },
      { id: "B", text: "Energy and inspiration." },
      { id: "C", text: "Practical advice." },
      { id: "D", text: "A listening ear." },
      { id: "E", text: "Honest, grounded wisdom." },
    ],
  },
  {
    id: 19,
    question: "You feel closest to God when:",
    answers: [
      { id: "A", text: "You pray and trust deeply." },
      { id: "B", text: "You’re living your passion for service or justice." },
      { id: "C", text: "You slow down and notice the beauty of life." },
      { id: "D", text: "You care for someone in need." },
      { id: "E", text: "You admit your weakness and let God guide you." },
    ],
  },
  {
    id: 20,
    question: "A word that best describes your approach to life:",
    answers: [
      { id: "A", text: "Faithful" },
      { id: "B", text: "Passionate" },
      { id: "C", text: "Peaceful" },
      { id: "D", text: "Compassionate" },
      { id: "E", text: "Humble" },
    ],
  },
];
