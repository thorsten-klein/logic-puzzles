// Nondango, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nondango', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibm9uZGFuZ28iLCJkIjp7InIiOjUsImMiOjUsImciOiIwNDA2MDYwNjA2MDQwMjAyMDYwNjAzMDMwMjAyMDYwMzAzMDIwMjA1MDEwMTAxMDEwMCIsIm8iOiIxMTExMDAwMDEwMDExMTExMTEwMTAxMTAxIn19',
  steps: [
    // 1
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[24,1]] },
    // 2
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[0,1]] },
    // 3
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[19,1]] },
    // 4
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[14,2]] },
    // 5
    { hint: "Suppose B1 is a black circle.\nThen C1, D1 and D2 are white circles, since this region already has its black circle.\nNow a rule is broken at C1, D2 and E3: Three black circles in a row are not allowed. This one is white.\nThat is not possible, so B1 must be a white circle.",
      set: [[1,2]] },
    // 6
    { hint: "Suppose D1 is a black circle.\nThen C1 and D2 are white circles, since this region already has its black circle.\nNow a rule is broken at C1, D2 and E3: Three black circles in a row are not allowed. This one is white.\nThat is not possible, so D1 must be a white circle.",
      set: [[3,2]] },
    // 7
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[2,1]] },
    // 8
    { hint: "This region already has its black circle.",
      set: [[8,2]] },
    // 9
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[13,1]] },
    // 10
    { hint: "This region already has its black circle.",
      set: [[12,2],[17,2]] },
    // 11
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[16,1]] },
    // 12
    { hint: "This region already has its black circle.",
      set: [[11,2],[15,2]] },
    // 13
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
