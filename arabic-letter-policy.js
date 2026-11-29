const ArabicLetterPolicy = (() => {
  const alifForms = Object.freeze(['ا', 'أ', 'إ', 'آ']);
  const alifLabels = Object.freeze({
    ا: 'الألف دون همزة',
    أ: 'ألف عليها همزة',
    إ: 'ألف تحتها همزة',
    آ: 'ألف عليها مدّة'
  });
  const hamzaCarrierLabels = Object.freeze({
    ؤ: 'همزة على واو',
    ئ: 'همزة على نبرة'
  });
  const familyText = alifForms.join('، ');
  const familySpeech = 'الألف دون همزة، وألف عليها همزة، وألف تحتها همزة، وألف عليها مدّة';
  const taForms = Object.freeze(['ت', 'ة']);
  const taFamilyText = taForms.join('، ');
  const taFamilySpeech = 'التاء المفتوحة، والتاء المربوطة';

  function normalize(text) {
    return text.normalize('NFC').replace(/[\u064B-\u0652]/g, '').normalize('NFC');
  }

  function matches(word, letter, mode, position) {
    if (mode !== 'exact' && mode !== 'family' && mode !== 'ta-family') {
      throw new RangeError(`Unknown letter matching mode: ${mode}`);
    }
    if (position !== 'start' && position !== 'contains') {
      throw new RangeError(`Unknown letter position: ${position}`);
    }

    let target = normalize(letter);
    if ([...target].length !== 1) {
      throw new RangeError('The target must be one written letter');
    }

    let candidate = normalize(word);
    if (mode === 'family') {
      if (!alifForms.includes(target)) {
        throw new RangeError('Alif family mode requires an alif form');
      }
      candidate = candidate.replace(/[أإآ]/g, 'ا');
      target = 'ا';
    } else if (mode === 'ta-family') {
      if (!taForms.includes(target)) {
        throw new RangeError('Ta family mode requires a ta form');
      }
      candidate = candidate.replace(/ة/g, 'ت');
      target = 'ت';
    }
    return position === 'start' ? candidate.startsWith(target) : candidate.includes(target);
  }

  function alifLabel(letter) {
    return alifLabels[letter.normalize('NFC')] || null;
  }

  function hamzaCarrierLabel(letter) {
    return hamzaCarrierLabels[normalize(letter)] || null;
  }

  function letterLabel(letter) {
    return alifLabel(normalize(letter)) || hamzaCarrierLabel(letter);
  }

  return Object.freeze({
    alifForms, familyText, familySpeech, taForms, taFamilyText, taFamilySpeech,
    normalize, matches, alifLabel, hamzaCarrierLabel, letterLabel
  });
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ArabicLetterPolicy;
}
