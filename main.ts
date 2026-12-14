// Fastest Top-10 Word Frequency Sprint.
//
// Reads the only file in /input (<id>.in), counts lowercase a-z words
// separated by whitespace (space / tab / LF / CR), and writes the ten
// most frequent words to /output/<id>.out as "<word> <count>", count
// descending, ties in ascending lexicographic (byte) order.
//
// Plain JavaScript in a .ts file: Node 22 runs it as-is. Standard
// library only. A Map is used for counting, so words like
// "constructor" count correctly, and counts are plain JS numbers, so
// counts above 65535 are fine. Words may be thousands of letters long;
// nothing is truncated and no hash-only keying is used.

const fs = require('fs');
const path = require('path');

function solve(buf) {
  // Decode once as latin1 (input is ASCII) and slice words out of the
  // string: slicing is O(1) in V8 and much cheaper than materialising
  // every word from the buffer.
  const s = buf.toString('latin1');
  const counts = new Map();
  const n = s.length;
  let start = -1;
  for (let i = 0; i <= n; i++) {
    const c = i < n ? s.charCodeAt(i) : 32; // sentinel whitespace at the end
    if (c >= 97 && c <= 122) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      const word = s.slice(start, i);
      counts.set(word, (counts.get(word) || 0) + 1);
      start = -1;
    }
  }
  // Select the top 10 in one pass over the distinct words instead of
  // sorting them all. `top` stays ordered count-desc / word-asc, so
  // its last element is the one to beat; ties at the 10th place are
  // settled by the word comparison, never by arrival order.
  const top = [];
  for (const [word, count] of counts) {
    if (top.length === 10) {
      const worst = top[9];
      if (count < worst[1] || (count === worst[1] && word > worst[0])) continue;
    }
    let i = top.length;
    while (i > 0 && (top[i - 1][1] < count ||
           (top[i - 1][1] === count && top[i - 1][0] > word))) i--;
    top.splice(i, 0, [word, count]);
    if (top.length > 10) top.pop();
  }
  let out = '';
  for (let i = 0; i < top.length; i++) {
    out += top[i][0] + ' ' + top[i][1] + '\n';
  }
  return out;
}

function main() {
  const names = fs.readdirSync('/input').filter((f) => f.endsWith('.in'));
  const name = names.length ? names[0] : fs.readdirSync('/input')[0];
  const buf = fs.readFileSync(path.join('/input', name));
  const outName = name.endsWith('.in') ? name.slice(0, -3) + '.out' : name + '.out';
  fs.mkdirSync('/output', { recursive: true });
  fs.writeFileSync(path.join('/output', outName), solve(buf));
}

main();
