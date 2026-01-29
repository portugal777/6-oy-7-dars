// 1.
function upperCaseKeys(obj: object): object {
  return Object.keys(obj).reduce((acc: any, key) => {
    acc[key.toUpperCase()] = (obj as any)[key];
    return acc;
  }, {});
}

// 2.
function fizzBuzz(n: number): string[] {
  const res: string[] = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) res.push("FizzBuzz");
    else if (i % 3 === 0) res.push("Fizz");
    else if (i % 5 === 0) res.push("Buzz");
    else res.push(i.toString());
  }
  return res;
}

// 3.
function getPermutations(str: string): string[] {
  if (str.length <= 1) return [str];
  const result: string[] = [];
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    const rest = str.slice(0, i) + str.slice(i + 1);
    for (const perm of getPermutations(rest)) {
      result.push(char + perm);
    }
  }
  return result;
}

// 4.
function jsonDiff(obj1: any, obj2: any): object {
  const diff: any = {};
  const keys = new Set([...Object.keys(obj1), ...Object.keys(obj2)]);

  keys.forEach(key => {
    if (!(key in obj1)) diff[key] = { added: obj2[key] };
    else if (!(key in obj2)) diff[key] = { removed: obj1[key] };
    else if (obj1[key] !== obj2[key])
      diff[key] = { from: obj1[key], to: obj2[key] };
  });

  return diff;
}

// 5.
function sortIPs(ips: string[]): string[] {
  return ips.sort((a, b) => {
    const pa = a.split(".").map(Number);
    const pb = b.split(".").map(Number);
    for (let i = 0; i < 4; i++) {
      if (pa[i] !== pb[i]) return pa[i] - pb[i];
    }
    return 0;
  });
}

// 6.
function compressString(str: string): string {
  let res = "";
  let count = 1;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) count++;
    else {
      res += str[i] + count;
      count = 1;
    }
  }
  return res;
}

// 7.
function isValidSudoku(board: number[][]): boolean {
  const seen = new Set<string>();

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const val = board[r][c];
      if (val === 0) continue;

      const row = `r${r}-${val}`;
      const col = `c${c}-${val}`;
      const box = `b${Math.floor(r / 3)}${Math.floor(c / 3)}-${val}`;

      if (seen.has(row) || seen.has(col) || seen.has(box)) return false;

      seen.add(row);
      seen.add(col);
      seen.add(box);
    }
  }
  return true;
}

// 8.
function groupAnagrams(words: string[]): string[][] {
  const map = new Map<string, string[]>();

  for (const word of words) {
    const key = word.split("").sort().join("");
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(word);
  }

  return Array.from(map.values());
}
