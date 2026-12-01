class Node {
  constructor(char, freq, left = null, right = null) {
    this.char = char;
    this.freq = freq;
    this.left = left;
    this.right = right;
  }
}

class HuffmanCoding {
  static getFrequencies(text) {
    const freqMap = new Map();
    for (const char of text) {
      freqMap.set(char, (freqMap.get(char) || 0) + 1);
    }
    return freqMap;
  }

  static buildTree(freqMap) {
    const nodes = [];
    for (const [char, freq] of freqMap.entries()) {
      nodes.push(new Node(char, freq));
    }

    if (nodes.length === 1) {
      return new Node(null, nodes[0].freq, nodes[0], null);
    }

    while (nodes.length > 1) {
      nodes.sort((a, b) => a.freq - b.freq);

      const left = nodes.shift();
      const right = nodes.shift();

      const parent = new Node(null, left.freq + right.freq, left, right);
      nodes.push(parent);
    }

    return nodes[0];
  }

  static generateCodes(node, prefix = "", codeMap = {}) {
    if (!node) return codeMap;

    if (node.char !== null) {
      codeMap[node.char] = prefix || "0";
      return codeMap;
    }

    this.generateCodes(node.left, prefix + "0", codeMap);
    this.generateCodes(node.right, prefix + "1", codeMap);
    return codeMap;
  }

  static encode(text) {
    if (!text) return { encoded: "", tree: null, codes: {} };
    const freqMap = this.getFrequencies(text);
    const tree = this.buildTree(freqMap);
    const codes = this.generateCodes(tree);

    let encoded = "";
    for (const char of text) {
      encoded += codes[char];
    }

    return { encoded, tree, codes, freqMap };
  }

  static decode(encodedBits, tree) {
    if (!encodedBits || !tree) return "";
    let decoded = "";
    let current = tree;

    for (const bit of encodedBits) {
      current = bit === "0" ? current.left : current.right;

      if (current.char !== null) {
        decoded += current.char;
        current = tree;
      }
    }
    return decoded;
  }
}

const phrase = "абабагаламага";
const { encoded, tree, codes, freqMap } = HuffmanCoding.encode(phrase);
const decoded = HuffmanCoding.decode(encoded, tree);

const alphabetSize = freqMap.size;
const bitsPerCharUniform = alphabetSize > 1 ? Math.ceil(Math.log2(alphabetSize)) : 1;
const uniformTotalBits = phrase.length * bitsPerCharUniform;
const huffmanTotalBits = encoded.length;
const compressionRatio = ((1 - huffmanTotalBits / uniformTotalBits) * 100).toFixed(2);

console.log(`Вихідний текст: "${phrase}" (довжина: ${phrase.length} симв.)`);
console.log(`Потужність алфавіту: ${alphabetSize} унікальних символів\n`);

console.log("Таблиця кодів Хаффмана:");
console.table(
  Array.from(freqMap.entries()).map(([char, freq]) => ({
    Символ: char,
    Частота: freq,
    Вага: (freq / phrase.length).toFixed(2),
    Код: codes[char],
  }))
);

console.log(`Закодований рядок: ${encoded}`);
console.log(`Декодований рядок: ${decoded}\n`);

console.log("--- Порівняння ефективності ---");
console.log(`Рівномірний код (${bitsPerCharUniform} біт/символ): ${uniformTotalBits} біт`);
console.log(`Код Хаффмана: ${huffmanTotalBits} біт`);
console.log(`Економія пам'яті: ${compressionRatio}%`);