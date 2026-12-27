(() => {
  'use strict';

  const accents = {
    es: 'ñáéíóúü',
    fr: 'éèêàçùâîôûëïüœæÿ',
    it: 'àèéìòù',
  };

  // Keep accents and word boundaries in Latin scripts. In particular, si
  // and sí are different words. Punctuation is optional in a short exercise.
  const clean = text => String(text ?? '').normalize('NFC').toLowerCase()
    .replace(/\p{P}/gu, '').trim().replace(/\s+/gu, ' ');
  const compact = text => clean(text).replace(/ /g, '');

  const longVowels = {
    ā: 'a(?:a)?', ī: 'i(?:i)?', ū: 'u(?:u)?', ē: 'e[ei]?', ō: 'o[ou]?',
  };
  const kanaInput = {
    'を': 'o', 'ヲ': 'o', 'ん': 'nn', 'ン': 'nn', 'ぢ': 'di', 'づ': 'du',
    'こんにちは': 'konnichiha', 'こんばんは': 'konbanha',
  };

  function japanese(native, guide, answer) {
    // Also accept common romaji keyboard spellings. Expand only the long
    // vowels in the model answer, so a short vowel stays short.
    const hepburn = answer.replace(/sy([auo])/g, 'sh$1').replace(/[tc]y([auo])/g, 'ch$1')
      .replace(/[jz]y([auo])/g, 'j$1').replace(/si/g, 'shi').replace(/ti/g, 'chi')
      .replace(/tu/g, 'tsu').replace(/(^|[^sc])hu/g, '$1fu').replace(/zi/g, 'ji');
    if (hepburn === kanaInput[native]) return true;
    // The lesson explicitly contrasts "aunt" with "grandmother".
    if (native === 'おばあさん') return hepburn === 'obaasan' || hepburn === 'obāsan';
    const expected = compact(guide);
    if (!/^[a-zāīūēō]+$/.test(expected)) return false;
    const pattern = expected.replace(/[āīūēō]/g, mark => '(?:' + mark + '|' + longVowels[mark] + ')');
    return new RegExp('^' + pattern + '$').test(hepburn);
  }

  const toneMarks = ['','\u0304','\u0301','\u030c','\u0300',''];
  const withoutTones = text => text.normalize('NFD')
    .replace(/[\u0304\u0301\u030c\u0300]/g, '').normalize('NFC');

  function markSyllable(match, syllable, number) {
    // In numbered pinyin, a and e take priority, then the o of ou.
    // Otherwise the last vowel receives the mark (liu2 → liú).
    let position = syllable.search(/[ae]|ou/);
    if (position < 0) position = syllable.search(/[iouü](?!.*[aeiouü])/);
    if (position < 0) return match;
    return syllable.slice(0, position + 1) + toneMarks[number] + syllable.slice(position + 1);
  }

  function mandarin(guide, answer) {
    const expected = compact(guide);
    // Retain word breaks until numbered syllables have been marked. An
    // unnumbered, neutral suffix in the last word must not steal the tone.
    const input = answer.replace(/u:|v/g, 'ü');
    if (/[0-9]/.test(input)) {
      return compact(input.replace(/([a-zü]+)([0-5])/g, markSyllable)) === expected;
    }
    const pinyin = compact(input);
    if (pinyin === expected) return true;
    // The introductory mā / má / mǎ / mà / ma cards differ by tone alone.
    // Elsewhere allow an unmarked IME reading but reject an explicit wrong tone.
    const plain = withoutTones(expected);
    return plain !== 'ma' && pinyin === plain;
  }

  function check(code, item, answer) {
    const [native, , guide] = item;
    const typed = String(answer ?? '').normalize('NFC').toLowerCase();
    if (!/\p{L}/u.test(typed)) return 'incorrect';
    if (code !== 'ja' && code !== 'ko' && code !== 'zh') {
      return clean(typed) === clean(native) ? 'correct' : 'incorrect';
    }
    if (compact(typed) === compact(native)) return 'correct';
    if (!guide) return 'incorrect';
    const input = typed.normalize('NFKC');
    if (code === 'zh') return mandarin(guide, input) ? 'reading' : 'incorrect';
    const reading = compact(input);
    if (reading === compact(guide)) return 'reading';
    if (code === 'ja' && japanese(native, guide, reading)) return 'reading';
    if (code === 'ko' && guide.split('/').some(part => compact(part) === reading)) return 'reading';
    return 'incorrect';
  }

  window.typing = {
    check,
    keys(code) { return Array.from(accents[code] || ''); },
  };
})();
