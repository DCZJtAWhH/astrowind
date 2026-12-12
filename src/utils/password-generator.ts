export const PASSWORD_GROUPS = [
  { id: 'digits', label: '数字', example: '0–9', characters: '0123456789' },
  { id: 'lowercase', label: '小写字母', example: 'a–z', characters: 'abcdefghijklmnopqrstuvwxyz' },
  { id: 'uppercase', label: '大写字母', example: 'A–Z', characters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' },
  { id: 'symbols', label: '符号', example: '!@#', characters: '!@#$%^&*()-_=+[]{}:;,.?/~' },
];

export const PASSWORD_COUNT = 10;
export const MAX_PASSWORD_LENGTH = 256;
export const MAX_CUSTOM_CHARACTERS = 94;

export interface PasswordSettings {
  groups: string[];
  minLength: string;
  maxLength: string;
  required: string;
  excluded: string;
}

export const DEFAULT_PASSWORD_SETTINGS: PasswordSettings = {
  groups: PASSWORD_GROUPS.map(({ id }) => id),
  minLength: '20',
  maxLength: '20',
  required: '',
  excluded: '',
};

function createRandomIndex() {
  const values = new Uint32Array(128);
  let position = values.length;

  return (size: number) => {
    // Drop the incomplete last bucket so every index has the same probability.
    const limit = Math.floor(2 ** 32 / size) * size;
    let value: number;
    do {
      if (position === values.length) {
        crypto.getRandomValues(values);
        position = 0;
      }
      value = values[position++];
    } while (value >= limit);

    return value % size;
  };
}

export function generatePasswords(settings: PasswordSettings): { passwords: string[] } | { error: string } {
  const min = Number(settings.minLength);
  const max = Number(settings.maxLength);
  if (!Number.isInteger(min) || !Number.isInteger(max) || min < 1 || max > MAX_PASSWORD_LENGTH || min > max) {
    return { error: '请输入 1–256 之间的整数，且最长长度应大于或等于最短长度。' };
  }

  if (/[^!-~]/.test(settings.required) || /[^!-~]/.test(settings.excluded)) {
    return { error: '必含字符和排除字符仅支持可见的英文字母、数字和半角符号。' };
  }

  const required = [...new Set(settings.required)];
  const excluded = new Set(settings.excluded);
  if (required.some((character) => excluded.has(character))) {
    return { error: '同一个字符不能同时设为必含和排除。' };
  }

  if (required.length > min) {
    return { error: '最短长度不能小于必含字符的数量。' };
  }

  const pool = new Set(required);
  for (const group of PASSWORD_GROUPS) {
    if (settings.groups.includes(group.id)) {
      for (const character of group.characters) {
        if (!excluded.has(character)) pool.add(character);
      }
    }
  }

  const characters = [...pool];
  if (characters.length < 2) {
    return { error: '至少需要两个可用字符。请增加字符组或调整必含和排除规则。' };
  }
  if (!globalThis.crypto?.getRandomValues) {
    return { error: '当前浏览器无法提供加密随机数。请换用支持 Web Crypto 的浏览器。' };
  }

  const randomIndex = createRandomIndex();
  const passwords = Array.from({ length: PASSWORD_COUNT }, () => {
    const length = min + randomIndex(max - min + 1);
    const password = [...required];
    while (password.length < length) {
      password.push(characters[randomIndex(characters.length)]);
    }

    for (let index = password.length - 1; index > 0; index--) {
      const swapIndex = randomIndex(index + 1);
      [password[index], password[swapIndex]] = [password[swapIndex], password[index]];
    }

    return password.join('');
  });

  return { passwords };
}
