// ============================================
// Widget Quotes — Quote Database
// ============================================

const CATEGORIES = [
  { id: 'all',          name: 'All',           icon: '\u2728', color: '#7c3aed' },
  { id: 'motivation',   name: 'Motivation',     icon: '\uD83D\uDD25', color: '#ef4444' },
  { id: 'wisdom',       name: 'Wisdom',         icon: '\uD83E\uDDD8', color: '#8b5cf6' },
  { id: 'success',      name: 'Success',        icon: '\uD83C\uDFC6', color: '#f59e0b' },
  { id: 'love',         name: 'Love',           icon: '\u2764\uFE0F',  color: '#ec4899' },
  { id: 'life',         name: 'Life',           icon: '\uD83C\uDF3F', color: '#10b981' },
  { id: 'courage',      name: 'Courage',        icon: '\uD83E\uDD81', color: '#f97316' },
  { id: 'creativity',   name: 'Creativity',     icon: '\uD83C\uDFA8', color: '#06b6d4' },
  { id: 'mindfulness',  name: 'Mindfulness',    icon: '\uD83C\uDF19', color: '#6366f1' },
];

const QUOTES = [
  // — Motivation —
  { id: 1,  text: "The only way to do great work is to love what you do.",                                              author: "Steve Jobs",             category: "motivation" },
  { id: 2,  text: "It does not matter how slowly you go as long as you do not stop.",                                   author: "Confucius",              category: "motivation" },
  { id: 3,  text: "Believe you can and you're halfway there.",                                                          author: "Theodore Roosevelt",     category: "motivation" },
  { id: 4,  text: "The future belongs to those who believe in the beauty of their dreams.",                             author: "Eleanor Roosevelt",      category: "motivation" },
  { id: 5,  text: "Don't watch the clock; do what it does. Keep going.",                                                author: "Sam Levenson",           category: "motivation" },
  { id: 6,  text: "Everything you've ever wanted is on the other side of fear.",                                        author: "George Addair",          category: "motivation" },
  { id: 7,  text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",             author: "Winston Churchill",      category: "motivation" },
  { id: 8,  text: "The secret of getting ahead is getting started.",                                                    author: "Mark Twain",             category: "motivation" },
  { id: 9,  text: "You are never too old to set another goal or to dream a new dream.",                                author: "C.S. Lewis",             category: "motivation" },
  { id: 10, text: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar",            category: "motivation" },

  // — Wisdom —
  { id: 11, text: "The only true wisdom is in knowing you know nothing.",                                               author: "Socrates",               category: "wisdom" },
  { id: 12, text: "In the middle of difficulty lies opportunity.",                                                      author: "Albert Einstein",        category: "wisdom" },
  { id: 13, text: "The unexamined life is not worth living.",                                                           author: "Socrates",               category: "wisdom" },
  { id: 14, text: "Knowing yourself is the beginning of all wisdom.",                                                  author: "Aristotle",              category: "wisdom" },
  { id: 15, text: "Turn your wounds into wisdom.",                                                                      author: "Oprah Winfrey",          category: "wisdom" },
  { id: 16, text: "The mind is everything. What you think you become.",                                                 author: "Buddha",                 category: "wisdom" },
  { id: 17, text: "We do not remember days, we remember moments.",                                                     author: "Cesare Pavese",          category: "wisdom" },
  { id: 18, text: "It is the mark of an educated mind to entertain a thought without accepting it.",                    author: "Aristotle",              category: "wisdom" },
  { id: 19, text: "The journey of a thousand miles begins with one step.",                                              author: "Lao Tzu",                category: "wisdom" },
  { id: 20, text: "He who has a why to live can bear almost any how.",                                                  author: "Friedrich Nietzsche",    category: "wisdom" },

  // — Success —
  { id: 21, text: "Success usually comes to those who are too busy to be looking for it.",                              author: "Henry David Thoreau",    category: "success" },
  { id: 22, text: "Don't be afraid to give up the good to go for the great.",                                          author: "John D. Rockefeller",    category: "success" },
  { id: 23, text: "I find that the harder I work, the more luck I seem to have.",                                      author: "Thomas Jefferson",       category: "success" },
  { id: 24, text: "The way to get started is to quit talking and begin doing.",                                         author: "Walt Disney",            category: "success" },
  { id: 25, text: "If you really look closely, most overnight successes took a long time.",                             author: "Steve Jobs",             category: "success" },
  { id: 26, text: "Success is walking from failure to failure with no loss of enthusiasm.",                             author: "Winston Churchill",      category: "success" },
  { id: 27, text: "Opportunities don't happen. You create them.",                                                       author: "Chris Grosser",          category: "success" },
  { id: 28, text: "It is better to fail in originality than to succeed in imitation.",                                  author: "Herman Melville",        category: "success" },
  { id: 29, text: "The road to success and the road to failure are almost exactly the same.",                           author: "Colin R. Davis",         category: "success" },
  { id: 30, text: "I never dreamed about success, I worked for it.",                                                   author: "Estee Lauder",           category: "success" },

  // — Love —
  { id: 31, text: "The best thing to hold onto in life is each other.",                                                 author: "Audrey Hepburn",         category: "love" },
  { id: 32, text: "Where there is love there is life.",                                                                 author: "Mahatma Gandhi",         category: "love" },
  { id: 33, text: "Love is composed of a single soul inhabiting two bodies.",                                           author: "Aristotle",              category: "love" },
  { id: 34, text: "The greatest thing you'll ever learn is just to love and be loved in return.",                       author: "Eden Ahbez",             category: "love" },
  { id: 35, text: "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.",   author: "Lao Tzu",                category: "love" },
  { id: 36, text: "Love all, trust a few, do wrong to none.",                                                          author: "William Shakespeare",    category: "love" },
  { id: 37, text: "We accept the love we think we deserve.",                                                            author: "Stephen Chbosky",        category: "love" },
  { id: 38, text: "You yourself, as much as anybody in the entire universe, deserve your love and affection.",          author: "Buddha",                 category: "love" },
  { id: 39, text: "Love is not about possession. Love is about appreciation.",                                          author: "Osho",                   category: "love" },
  { id: 40, text: "To love and be loved is to feel the sun from both sides.",                                           author: "David Viscott",          category: "love" },

  // — Life —
  { id: 41, text: "Life is what happens when you're busy making other plans.",                                          author: "John Lennon",            category: "life" },
  { id: 42, text: "In three words I can sum up everything I've learned about life: it goes on.",                        author: "Robert Frost",           category: "life" },
  { id: 43, text: "Life is really simple, but we insist on making it complicated.",                                     author: "Confucius",              category: "life" },
  { id: 44, text: "The purpose of our lives is to be happy.",                                                           author: "Dalai Lama",             category: "life" },
  { id: 45, text: "Life is either a daring adventure or nothing at all.",                                               author: "Helen Keller",           category: "life" },
  { id: 46, text: "Get busy living or get busy dying.",                                                                 author: "Stephen King",           category: "life" },
  { id: 47, text: "You only live once, but if you do it right, once is enough.",                                        author: "Mae West",               category: "life" },
  { id: 48, text: "Life is a journey, not a destination.",                                                              author: "Ralph Waldo Emerson",    category: "life" },
  { id: 49, text: "The biggest adventure you can take is to live the life of your dreams.",                             author: "Oprah Winfrey",          category: "life" },
  { id: 50, text: "Life shrinks or expands in proportion to one's courage.",                                            author: "Anais Nin",              category: "life" },

  // — Courage —
  { id: 51, text: "Courage is not the absence of fear, but the triumph over it.",                                       author: "Nelson Mandela",         category: "courage" },
  { id: 52, text: "You gain strength, courage, and confidence by every experience in which you really stop to look fear in the face.", author: "Eleanor Roosevelt", category: "courage" },
  { id: 53, text: "It takes courage to grow up and become who you really are.",                                         author: "E.E. Cummings",          category: "courage" },
  { id: 54, text: "Have the courage to follow your heart and intuition.",                                               author: "Steve Jobs",             category: "courage" },
  { id: 55, text: "Courage is resistance to fear, mastery of fear — not absence of fear.",                              author: "Mark Twain",             category: "courage" },
  { id: 56, text: "The brave man is not he who does not feel afraid, but he who conquers that fear.",                   author: "Nelson Mandela",         category: "courage" },
  { id: 57, text: "Fortune favors the bold.",                                                                           author: "Virgil",                 category: "courage" },
  { id: 58, text: "Without courage, wisdom bears no fruit.",                                                            author: "Baltasar Gracian",       category: "courage" },
  { id: 59, text: "A ship in harbor is safe, but that is not what ships are built for.",                                author: "John A. Shedd",          category: "courage" },
  { id: 60, text: "Do one thing every day that scares you.",                                                            author: "Eleanor Roosevelt",      category: "courage" },

  // — Creativity —
  { id: 61, text: "Creativity is intelligence having fun.",                                                             author: "Albert Einstein",        category: "creativity" },
  { id: 62, text: "The chief enemy of creativity is good sense.",                                                       author: "Pablo Picasso",          category: "creativity" },
  { id: 63, text: "Creativity takes courage.",                                                                          author: "Henri Matisse",          category: "creativity" },
  { id: 64, text: "Every child is an artist. The problem is how to remain an artist once we grow up.",                  author: "Pablo Picasso",          category: "creativity" },
  { id: 65, text: "You can't use up creativity. The more you use, the more you have.",                                 author: "Maya Angelou",           category: "creativity" },
  { id: 66, text: "Imagination is the beginning of creation.",                                                          author: "George Bernard Shaw",    category: "creativity" },
  { id: 67, text: "The desire to create is one of the deepest yearnings of the human soul.",                           author: "Dieter F. Uchtdorf",     category: "creativity" },
  { id: 68, text: "To live a creative life, we must lose our fear of being wrong.",                                    author: "Joseph Chilton Pearce",  category: "creativity" },
  { id: 69, text: "Art is not what you see, but what you make others see.",                                             author: "Edgar Degas",            category: "creativity" },
  { id: 70, text: "The creative adult is the child who survived.",                                                      author: "Ursula K. Le Guin",      category: "creativity" },

  // — Mindfulness —
  { id: 71, text: "Be where you are, not where you think you should be.",                                              author: "Unknown",                category: "mindfulness" },
  { id: 72, text: "The present moment is filled with joy and happiness. If you are attentive, you will see it.",       author: "Thich Nhat Hanh",        category: "mindfulness" },
  { id: 73, text: "Almost everything will work again if you unplug it for a few minutes, including you.",              author: "Anne Lamott",            category: "mindfulness" },
  { id: 74, text: "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.",               author: "Thich Nhat Hanh",        category: "mindfulness" },
  { id: 75, text: "The quieter you become, the more you can hear.",                                                    author: "Ram Dass",               category: "mindfulness" },
  { id: 76, text: "Peace comes from within. Do not seek it without.",                                                  author: "Buddha",                 category: "mindfulness" },
  { id: 77, text: "Mindfulness is a way of befriending ourselves and our experience.",                                 author: "Jon Kabat-Zinn",         category: "mindfulness" },
  { id: 78, text: "In today's rush, we all think too much, seek too much, want too much — and forget about the joy of just being.", author: "Eckhart Tolle", category: "mindfulness" },
  { id: 79, text: "Smile, breathe, and go slowly.",                                                                    author: "Thich Nhat Hanh",        category: "mindfulness" },
  { id: 80, text: "The best way to capture moments is to pay attention. This is how we cultivate mindfulness.",        author: "Jon Kabat-Zinn",         category: "mindfulness" },
];

// Gradient rotation for cards
const CARD_COLORS = ['purple', 'warm', 'cool', 'nature', 'sunset'];
const FEATURED_GRADIENTS = [
  'linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)',
  'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
  'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)',
  'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
  'linear-gradient(135deg, #f97316 0%, #ec4899 100%)',
  'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
  'linear-gradient(135deg, #059669 0%, #0891b2 100%)',
  'linear-gradient(135deg, #dc2626 0%, #9333ea 100%)',
];
