const fs = require("fs");
const path = require("path");

const MAX_TRANSLATIONS = 3;
const CONCURRENCY = 10;
const PROGRESS_STEP = 100;

function readCommonWords() {
  const filePath = path.join(__dirname, "..", "src", "data", "commonWords.ts");
  const source = fs.readFileSync(filePath, "utf8");
  return Array.from(source.matchAll(/'([^']+)'/g)).map((m) => m[1]);
}

function cleanText(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function getExamples(record, word) {
  const meanings = Array.isArray(record?.MEANINGS) ? record.MEANINGS : [];
  const examples = [];

  for (const meaning of meanings) {
    const list = Array.isArray(meaning?.[3]) ? meaning[3] : [];
    for (const example of list) {
      const text = cleanText(example);
      if (text && !examples.includes(text)) {
        examples.push(text);
      }
      if (examples.length >= 2) break;
    }
    if (examples.length >= 2) break;
  }

  return {
    example1: examples[0] || `${word} is used in everyday English.`,
    example2: examples[1] || `Try using "${word}" in your next sentence.`,
  };
}

function mapPos(pos) {
  const normalized = String(pos || "").toLowerCase();
  if (normalized === "noun") return "сущ.";
  if (normalized === "verb") return "глаг.";
  if (normalized === "adjective") return "прил.";
  return null;
}

function parseTranslationResponse(data) {
  const byPos = Array.isArray(data?.[1]) ? data[1] : [];
  const items = [];
  const seen = new Set();

  for (const entry of byPos) {
    const posRu = mapPos(entry?.[0]);
    if (!posRu) continue;

    const terms = Array.isArray(entry?.[1]) ? entry[1] : [];
    for (const term of terms) {
      const ru = cleanText(term);
      if (!ru) continue;
      const key = `${posRu}|${ru}`;
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({ posRu, ru });
      if (items.length >= MAX_TRANSLATIONS) return items;
    }
  }

  if (items.length === 0) {
    const fallback = cleanText(data?.[0]?.[0]?.[0]);
    if (fallback) {
      items.push({ posRu: "сущ.", ru: fallback });
    }
  }

  return items;
}

function formatTranslation(items) {
  if (!items.length) return "сущ.: перевод отсутствует";

  const grouped = new Map();
  for (const item of items) {
    if (!grouped.has(item.posRu)) grouped.set(item.posRu, []);
    grouped.get(item.posRu).push(item.ru);
  }

  return Array.from(grouped.entries())
    .map(([pos, values]) => `${pos}: ${values.join(", ")}`)
    .join("; ");
}

async function fetchJson(url) {
  const response = await fetch(url, { method: "GET" });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

async function getWordTranslation(word) {
  const q = encodeURIComponent(word);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ru&dt=t&dt=bd&q=${q}`;

  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      const data = await fetchJson(url);
      const parsed = parseTranslationResponse(data);
      const text = formatTranslation(parsed);
      if (text) return text;
      throw new Error("Empty translation");
    } catch (error) {
      if (attempt === 4) throw error;
      await new Promise((resolve) => setTimeout(resolve, 350 * attempt));
    }
  }

  return "сущ.: перевод отсутствует";
}

async function runWorkers(words, onItem) {
  let index = 0;
  const workers = Array.from({ length: CONCURRENCY }, async () => {
    while (true) {
      const current = index;
      index += 1;
      if (current >= words.length) return;
      await onItem(words[current], current);
    }
  });
  await Promise.all(workers);
}

async function main() {
  const words = readCommonWords();
  const simpleDictPath = path.join(__dirname, "..", "src", "data", "simpleDictionary.json");
  const simpleDictionary = JSON.parse(fs.readFileSync(simpleDictPath, "utf8"));

  const cachePath = path.join(__dirname, "..", "src", "data", "translationCache.json");
  const cache = fs.existsSync(cachePath)
    ? JSON.parse(fs.readFileSync(cachePath, "utf8"))
    : {};

  const output = new Array(words.length);
  let done = 0;

  await runWorkers(words, async (word, idx) => {
    const record = simpleDictionary[word.toUpperCase()];
    const { example1, example2 } = getExamples(record, word);

    let translation = cache[word];
    if (!translation) {
      translation = await getWordTranslation(word);
      cache[word] = translation;
    }

    output[idx] = {
      term: word,
      translation,
      example1,
      example2,
    };

    done += 1;
    if (done % PROGRESS_STEP === 0 || done === words.length) {
      console.log(`processed ${done}/${words.length}`);
    }
  });

  fs.writeFileSync(cachePath, JSON.stringify(cache, null, 2), "utf8");

  const outPath = path.join(__dirname, "..", "src", "data", "commonDictionary.ts");
  const outSource = `export const COMMON_DICTIONARY = ${JSON.stringify(output, null, 2)} as const;\n`;
  fs.writeFileSync(outPath, outSource, "utf8");

  console.log(`done: ${output.length} entries`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
