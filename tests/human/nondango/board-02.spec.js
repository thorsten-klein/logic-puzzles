// Nondango, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nondango', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibm9uZGFuZ28iLCJkIjp7InIiOjYsImMiOjYsImciOiIwNjA2MDgwODAzMDIwNjA2MDUwNTAwMDIwNjA3MDUwMTA0MDQwOTA5MDUwMTA0MDQwOTA5MDUwMTA0MDQwOTA5MDkwMTA0MDQiLCJvIjoiMDEwMTExMTExMTExMTExMTEwMTAwMTAxMTAxMTAwMTEwMDExIn19',
  steps: [
    // 1
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[10,1]] },
    // 2
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[4,1]] },
    // 3
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[13,1]] },
    // 4
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[3,1]] },
    // 5
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[5,2]] },
    // 6
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[11,1]] },
    // 7
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[8,2]] },
    // 8
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[16,2]] },
    // 9
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[9,2]] },
    // 10
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[7,1]] },
    // 11
    { hint: "This region already has its black circle.",
      set: [[1,2],[6,2],[12,2]] },
    // 12
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[15,1]] },
    // 13
    { hint: "This region already has its black circle.",
      set: [[21,2],[27,2]] },
    // 14
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[18,1]] },
    // 15
    { hint: "This region already has its black circle.",
      set: [[24,2],[30,2],[31,2]] },
    // 16
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[23,1]] },
    // 17
    { hint: "This region already has its black circle.",
      set: [[34,2],[35,2]] },
    // 18
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[14,2]] },
    // 19
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
