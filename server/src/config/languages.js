// Client language name -> Judge0 language id.
// Keys must match the client's Language type (client/src/store/useLanguageStore.ts).
//
// To see which ids your Judge0 instance supports, call GET <JUDGE0_URL>/languages.
// Older ids that every Judge0 CE has, in case these are missing:
//   C++ (GCC 9.2.0) 54, Python (3.8.1) 71, JavaScript (Node.js 12.14.0) 63, Java (OpenJDK 13.0.1) 62
const LANGUAGE_IDS = {
  Cpp: 105, // C++ (GCC 14.1.0)
  Python: 100, // Python (3.12.5)
  JavaScript: 102, // JavaScript (Node.js 22.08.0)
  Java: 91, // Java (JDK 17.0.6)
};

module.exports = { LANGUAGE_IDS };
