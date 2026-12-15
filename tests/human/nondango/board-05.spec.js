// Nondango, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nondango', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibm9uZGFuZ28iLCJkIjp7InIiOjcsImMiOjcsImciOiIwNDA0MDQwNDAxMDEwMzA0MDQwNDA0MDEwMTAzMGMwYzA0MDgwODA3MDMwYzBkMDIwMjAyMDcwMzBkMGQwZDBhMDIwYjBiMGQwZDBkMGEwNjA2MGIwNTAwMDAwMDA5MDYwNiIsIm8iOiIwMDEwMDAxMDAwMTExMTAwMDAxMTAxMDAwMTEwMTAwMDEwMTAwMTExMDExMDAxMTAwIn19',
  steps: [
    // 1
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[45,1]] },
    // 2
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[42,1]] },
    // 3
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[39,1]] },
    // 4
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[18,1]] },
    // 5
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[46,1]] },
    // 6
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[38,1]] },
    // 7
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[21,1]] },
    // 8
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[32,2]] },
    // 9
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[25,1]] },
    // 10
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[11,2]] },
    // 11
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[12,1]] },
    // 12
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[6,2]] },
    // 13
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[13,1]] },
    // 14
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[19,2]] },
    // 15
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[26,1]] },
    // 16
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[10,2]] },
    // 17
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[2,1]] },
    // 18
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[34,2]] },
    // 19
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[41,1]] },
    // 20
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[37,2]] },
    // 21
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
