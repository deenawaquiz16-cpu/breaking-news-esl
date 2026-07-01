const BREAKING_NEWS_ENGLISH_RSS = 'https://breakingnewsenglish.com/bne.xml';
const FALLBACK_RSS_FEEDS = [
  {
    name: 'BBC World News',
    url: 'https://feeds.bbci.co.uk/news/world/rss.xml'
  },
  {
    name: 'NPR News',
    url: 'https://feeds.npr.org/1001/rss.xml'
  }
];
const APP_TIME_ZONE = 'Asia/Manila';

const TOPIC_KEYWORDS = [
  { topic: 'Environment', words: ['climate', 'ocean', 'forest', 'pollution', 'animal', 'wildlife', 'plastic', 'fossil', 'continent'] },
  { topic: 'Technology', words: ['technology', 'scientist', 'researcher', 'computer', 'ai', 'data', 'apple', 'ufo', 'space'] },
  { topic: 'Health', words: ['health', 'doctor', 'medicine', 'disease', 'study', 'sleep', 'food', 'risk'] },
  { topic: 'Community', words: ['city', 'public', 'school', 'student', 'community', 'people', 'freedom'] },
  { topic: 'Innovation', words: ['new', 'create', 'discover', 'record', 'spending', 'packaging'] }
];

const COMMON_WORDS = new Set([
  'about', 'after', 'again', 'also', 'another', 'because', 'been', 'before', 'being', 'between',
  'could', 'does', 'from', 'have', 'into', 'more', 'most', 'news', 'over', 'said',
  'says', 'such', 'than', 'that', 'their', 'them', 'there', 'these', 'they', 'this',
  'those', 'through', 'under', 'very', 'were', 'what', 'when', 'where', 'which', 'while',
  'with', 'would'
]);
const MIN_VOCABULARY_ITEMS = 7;

const STORYBOARD_IMAGE_POOLS = {
  Environment: [
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&w=900&q=80'
  ],
  Technology: [
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80'
  ],
  Health: [
    'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1505577058444-a3dab90d4253?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80'
  ],
  Community: [
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=900&q=80'
  ],
  Innovation: [
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1488998427799-e3362cec87c3?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80'
  ]
};

const DEFAULT_STORYBOARD_IMAGES = [
  'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80'
];

const VOCABULARY_BANK = {
  accident: { pos: 'noun', meaning: 'An unexpected event that causes damage or injury.' },
  affect: { pos: 'verb', meaning: 'To change or influence someone or something.' },
  agency: { pos: 'noun', meaning: 'An organization that provides a service or manages official work.' },
  agreement: { pos: 'noun', meaning: 'A decision or promise made by two or more people or groups.' },
  announce: { pos: 'verb', meaning: 'To tell people about something publicly.' },
  authority: { pos: 'noun', meaning: 'A person or organization with official power.' },
  benefit: { pos: 'noun', meaning: 'A helpful or good effect.' },
  challenge: { pos: 'noun', meaning: 'A difficult task or problem.' },
  citizen: { pos: 'noun', meaning: 'A person who legally belongs to a country.' },
  climate: { pos: 'noun', meaning: 'The usual weather conditions in a place over a long time.' },
  community: { pos: 'noun', meaning: 'A group of people who live in the same place or share something.' },
  concern: { pos: 'noun', meaning: 'A worry about something important.' },
  conflict: { pos: 'noun', meaning: 'A serious disagreement or fight.' },
  current: { pos: 'adjective', meaning: 'Happening now or belonging to the present time.' },
  decision: { pos: 'noun', meaning: 'A choice made after thinking about something.' },
  detail: { pos: 'noun', meaning: 'A small fact or piece of information.' },
  develop: { pos: 'verb', meaning: 'To grow, change, or make something more advanced.' },
  discuss: { pos: 'verb', meaning: 'To talk about something with other people.' },
  economy: { pos: 'noun', meaning: 'The system of money, jobs, business, and trade in a place.' },
  effect: { pos: 'noun', meaning: 'A change that happens because of another action or event.' },
  environment: { pos: 'noun', meaning: 'The natural world, including air, water, land, plants, and animals.' },
  evidence: { pos: 'noun', meaning: 'Facts or information that help show whether something is true.' },
  expert: { pos: 'noun', meaning: 'A person who knows a lot about a subject.' },
  explain: { pos: 'verb', meaning: 'To make an idea clear or easy to understand.' },
  global: { pos: 'adjective', meaning: 'Connected with the whole world.' },
  government: { pos: 'noun', meaning: 'The group of people who officially lead a country, state, or city.' },
  increase: { pos: 'verb', meaning: 'To become larger in number, amount, or level.' },
  issue: { pos: 'noun', meaning: 'An important topic or problem people are discussing.' },
  leader: { pos: 'noun', meaning: 'A person who guides or controls a group.' },
  local: { pos: 'adjective', meaning: 'From or happening in a nearby area.' },
  major: { pos: 'adjective', meaning: 'Very important, large, or serious.' },
  official: { pos: 'noun', meaning: 'A person with an important job in an organization or government.' },
  policy: { pos: 'noun', meaning: 'A plan or rule used by a government, school, or organization.' },
  project: { pos: 'noun', meaning: 'A planned piece of work with a goal.' },
  public: { pos: 'adjective', meaning: 'Connected with all people in a community, not just one person.' },
  recent: { pos: 'adjective', meaning: 'Happening or starting not long ago.' },
  report: { pos: 'noun', meaning: 'A spoken or written account that gives information.' },
  researcher: { pos: 'noun', meaning: 'A person who studies something carefully to discover new information.' },
  response: { pos: 'noun', meaning: 'Something said or done as a reaction to an event.' },
  result: { pos: 'noun', meaning: 'Something that happens because of an action or event.' },
  safety: { pos: 'noun', meaning: 'Protection from danger or harm.' },
  source: { pos: 'noun', meaning: 'The place, person, or document where information comes from.' },
  support: { pos: 'verb', meaning: 'To help someone or agree with an idea.' },
  system: { pos: 'noun', meaning: 'A group of connected parts that work together.' }
};

const POS_LABELS = new Set([
  'noun',
  'verb',
  'adjective',
  'adverb',
  'preposition',
  'conjunction',
  'pronoun',
  'interjection'
]);

function decodeHtml(value = '') {
  return value
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(value = '') {
  return decodeHtml(value.replace(/<[^>]+>/g, ' '));
}

function getTagValue(item, tagName) {
  const pattern = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  return stripTags(item.match(pattern)?.[1] || '');
}

function getAttributeValue(value = '', attributeName) {
  const pattern = new RegExp(`${attributeName}\\s*=\\s*["']([^"']+)["']`, 'i');
  return decodeHtml(value.match(pattern)?.[1] || '');
}

function isLikelyImageUrl(url = '') {
  return /^https?:\/\//i.test(url) &&
    !/\.(mp3|m4a|wav|ogg|aac)(?:[?#]|$)/i.test(url) &&
    (/\.(jpe?g|png|gif|webp|avif)(?:[?#]|$)/i.test(url) || !/\.[a-z0-9]{2,5}(?:[?#]|$)/i.test(url));
}

function getFeedImageUrl(item) {
  const mediaTag = item.match(/<(?:media:content|media:thumbnail)\b[^>]*>/i)?.[0] || '';
  const enclosureTag = item.match(/<enclosure\b[^>]*>/i)?.[0] || '';
  const description = item.match(/<description[^>]*>([\s\S]*?)<\/description>/i)?.[1] || '';
  const descriptionImageTag = description.match(/<img\b[^>]*>/i)?.[0] || '';
  const mediaUrl = getAttributeValue(mediaTag, 'url');
  const enclosureType = getAttributeValue(enclosureTag, 'type');
  const enclosureUrl = /^image\//i.test(enclosureType) ? getAttributeValue(enclosureTag, 'url') : '';
  const descriptionImageUrl = getAttributeValue(descriptionImageTag, 'src');

  return [mediaUrl, enclosureUrl, descriptionImageUrl].find(isLikelyImageUrl) || '';
}

function parseRssItems(xml) {
  return [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)]
    .map(match => {
      const item = match[1];
      return {
        title: getTagValue(item, 'title'),
        link: getTagValue(item, 'link'),
        description: getTagValue(item, 'description'),
        pubDate: getTagValue(item, 'pubDate'),
        imageUrl: getFeedImageUrl(item)
      };
    })
    .filter(item => item.title && item.link && item.description)
    .filter(item => /^https?:\/\//.test(item.link));
}

function inferTopic(title, description) {
  const haystack = `${title} ${description}`.toLowerCase();
  return TOPIC_KEYWORDS.find(({ words }) => words.some(word => haystack.includes(word)))?.topic || 'Community';
}

function inferPartOfSpeech(word = '') {
  const lower = word.toLowerCase();

  if (/(tion|sion|ment|ness|ity|ship|ance|ence|er|or|ist)$/.test(lower)) return 'noun';
  if (/(ate|ize|ise|ify|en)$/.test(lower)) return 'verb';
  if (/(ous|ful|less|able|ible|al|ive|ic|ish|ary)$/.test(lower)) return 'adjective';
  if (/ly$/.test(lower)) return 'adverb';

  return 'noun';
}

function makeMeaning(word, pos) {
  const lower = word.toLowerCase();

  if (pos === 'verb') return `To ${lower}, or to do this action in the story.`;
  if (pos === 'adjective') return `Describes something as ${lower} in the story.`;
  if (pos === 'adverb') return `Describes how something happens: ${lower}.`;
  if (pos === 'preposition') return `Shows position, direction, or relationship: ${lower}.`;

  return `A person, place, thing, or idea connected to ${lower}.`;
}

function getExampleSentence(text = '', word = '') {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`[^.!?]*\\b${escaped}\\b[^.!?]*[.!?]`, 'i');
  return text.match(pattern)?.[0]?.trim().replace(/\s+/g, ' ') || '';
}

function getVocabulary(title, description, lessonText = '') {
  const text = `${title} ${description} ${lessonText}`;
  const words = [...text.matchAll(/[A-Za-z][A-Za-z'-]{4,}/g)]
    .map(match => match[0].replace(/^'+|'+$/g, ''))
    .filter(word => !word.includes("'"))
    .filter(word => !COMMON_WORDS.has(word.toLowerCase()));

  const uniqueWords = [...new Map(words.map(word => [word.toLowerCase(), word])).values()];
  const selected = uniqueWords.slice(0, Math.max(8, MIN_VOCABULARY_ITEMS));
  const fallback = ['Report', 'Current', 'Source', 'Detail', 'Discuss', 'Explain', 'Recent', 'Global'];
  const finalWords = [...new Map(selected.concat(fallback).map(word => [word.toLowerCase(), word])).values()].slice(0, 8);

  return finalWords.map(word => {
    const lower = word.toLowerCase();
    const bankEntry = VOCABULARY_BANK[lower] || {};
    const pos = POS_LABELS.has(bankEntry.pos) ? bankEntry.pos : inferPartOfSpeech(word);

    return {
      word: word[0].toUpperCase() + word.slice(1),
      pos,
      meaning: bankEntry.meaning || makeMeaning(word, pos),
      exampleSentence: getExampleSentence(text, word)
    };
  });
}

function getLessonDateText(format = 'long') {
  return new Date().toLocaleDateString('en-US', {
    month: format === 'short' ? 'short' : 'long',
    day: 'numeric',
    ...(format === 'short' ? {} : { year: 'numeric' }),
    timeZone: APP_TIME_ZONE
  });
}

function makeSentences(title, description, sourceName) {
  const dateText = getLessonDateText();

  return [
    `This lesson is based on a current news story from ${sourceName}. The headline is "${title}."`,
    description.replace(/\s+$/g, ''),
    `This lesson was refreshed on ${dateText}. Students should look for the main event, the people or groups involved, and the reason this event matters.`,
    'News stories often connect to bigger systems. A single event can affect schools, families, governments, businesses, science, or the environment.',
    'After reading, students can compare this story with news in their own country. They should explain what changed, who was affected, and what may happen next.'
  ];
}

function makeVocabQuiz(vocabulary) {
  return vocabulary.slice(0, 4).map(item => {
    const escaped = item.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const example = item.exampleSentence || `The ${item.word.toLowerCase()} is important in this news story.`;
    const question = example.replace(new RegExp(`\\b${escaped}\\b`, 'i'), '__________');

    return {
      question: question.includes('__________')
        ? question
        : `Write the vocabulary word that means: ${item.meaning}`,
      answer: item.word.toLowerCase()
    };
  });
}

function getStoryboardImagePool(topic, seedText = '') {
  const pool = STORYBOARD_IMAGE_POOLS[topic] || DEFAULT_STORYBOARD_IMAGES;
  const seed = [...seedText].reduce((total, char) => total + char.charCodeAt(0), 0);
  const offset = seed % pool.length;

  return pool.map((_, index) => pool[(index + offset) % pool.length]);
}

function makeStoryboard(title, description, sourceName, topic, leadImageUrl = '') {
  const dateText = getLessonDateText('short');
  const imagePool = getStoryboardImagePool(topic, `${title} ${description}`);
  const images = [
    leadImageUrl || imagePool[0],
    imagePool[1],
    imagePool[2],
    imagePool[3]
  ];

  return [
    {
      title: 'Headline',
      caption: title,
      visual: sourceName,
      imageUrl: images[0],
      alt: `${title} news image`
    },
    {
      title: 'Main Event',
      caption: description,
      visual: 'Event',
      imageUrl: images[1],
      alt: `Main event image for ${title}`
    },
    {
      title: 'Context',
      caption: `This lesson was refreshed from ${sourceName} on ${dateText}.`,
      visual: 'Source',
      imageUrl: images[2],
      alt: `Context image for ${title}`
    },
    {
      title: 'Class Question',
      caption: 'Students decide why the event matters and what could happen next.',
      visual: 'Discuss',
      imageUrl: images[3],
      alt: `Discussion image for ${title}`
    }
  ];
}

function makeArticle(item, index, sourceName) {
  const topic = inferTopic(item.title, item.description);
  const sentences = makeSentences(item.title, item.description, sourceName);
  const lessonText = sentences.join(' ');
  const vocabulary = getVocabulary(item.title, item.description, lessonText);

  return {
    id: `daily-${index + 1}-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48)}`,
    topic,
    title: item.title,
    suggestedTimer: 180,
    level: 'Intermediate',
    sourceName,
    sourceUrl: item.link,
    publishedAt: item.pubDate,
    content: `${sentences[0]} ${sentences[1]}\n\n${sentences[2]}\n\n${sentences[3]} ${sentences[4]}`,
    storyboard: makeStoryboard(item.title, item.description, sourceName, topic, item.imageUrl),
    vocabulary,
    comprehensionContent: [
      {
        question: 'What is the main news event in this story?',
        answer: item.description
      },
      {
        question: 'What date is this lesson for?',
        answer: getLessonDateText()
      },
      {
        question: 'Why might this story be important for people to discuss?',
        answer: 'It connects a current event to people, choices, causes, effects, and possible future changes.'
      }
    ],
    vocabQuiz: makeVocabQuiz(vocabulary),
    vocabKey: vocabulary.slice(0, 4).map(item => item.word.toLowerCase()),
    shortResponse: `What is your opinion about "${item.title}"? Explain one reason.`
  };
}

async function fetchRss(url) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  const response = await fetch(url, {
    headers: {
      Accept: 'application/rss+xml, application/xml, text/xml',
      'User-Agent': 'News ESL lesson refresher'
    },
    signal: controller.signal
  }).finally(() => clearTimeout(timeoutId));

  if (!response.ok) {
    throw new Error(`Feed request failed: ${response.status}`);
  }

  return response.text();
}

async function getFeedArticles() {
  const sources = [
    { name: 'Breaking News English', url: BREAKING_NEWS_ENGLISH_RSS },
    ...FALLBACK_RSS_FEEDS
  ];

  for (const source of sources) {
    try {
      const xml = await fetchRss(source.url);
      const items = parseRssItems(xml).slice(0, 10);
      if (items.length > 0) {
        return {
          source: source.name,
          articles: items.map((item, index) => makeArticle(item, index, source.name))
        };
      }
    } catch (error) {
      console.error(`Could not load ${source.name}:`, error);
    }
  }

  return {
    source: 'Fallback',
    articles: []
  };
}

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store, max-age=0');
  response.setHeader('Content-Type', 'application/json; charset=utf-8');

  const result = await getFeedArticles();
  response.status(200).json({
    source: result.source,
    updatedAt: new Date().toISOString(),
    articles: result.articles
  });
}
