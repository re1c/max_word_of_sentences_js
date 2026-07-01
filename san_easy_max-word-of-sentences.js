/**
 * Direction:
 * Find maximum number of words from given sentences.
 *
 * Expected:
 * 23
 */
const sentences = [
  'Mauris ultricies sed sapien eget malesuada. Suspendisse et aliquet odio, id ultrices erat. Praesent vehicula erat nulla. Aliquam a lorem urna. Donec.',
  'Duis at tellus et ex bibendum pellentesque sed in nibh. Sed aliquet, diam id mollis facilisis, massa metus accumsan elit, at mattis magna.',
  'Sed non nibh quam. Pellentesque eget ultrices diam. Aliquam diam justo, consectetur ac dui lobortis, vestibulum bibendum lorem. Sed porta pulvinar.',
];

function result(sentences) {
  if (!Array.isArray(sentences) || sentences.length === 0) {
    return 0;
  }

  return sentences.reduce((maxCount, sentence) => {
    if (typeof(sentence) !== 'string') {
      return maxCount;
    }

    // Use \S+ regex to prevent incorrect counts of consecutive spaces, tabs, or newline
    const words = sentence.match(/\S+/g);
    const count = words ? words.length : 0;

    return Math.max(maxCount, count);
  }, 0);
}

console.log(result(sentences));
