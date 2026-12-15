// Nondango, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nondango', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibm9uZGFuZ28iLCJkIjp7InIiOjYsImMiOjYsImciOiIwMDAwMDAwNzA3MDkwMzAzMDcwNzA3MDkwMzAzMDUwNTA4MDgwMjAxMDEwNTA4MDgwMjAxMDYwNjA2MDYwMjAyMDQwNDA0MDQiLCJvIjoiMTExMTAwMTExMTAxMDExMTAwMTAwMTEwMTExMDEwMTAwMDExIn19',
  steps: [
    // 1
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[25,1]] },
    // 2
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[22,1]] },
    // 3
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[11,1]] },
    // 4
    { hint: "Suppose C2 is a black circle.\nThen D1 and D2 are white circles, since this region already has its black circle.\nThen D3 is a black circle, since three white circles in a row are not allowed. This one is black.\nNow a rule is broken at C2, D3 and E4: Three black circles in a row are not allowed. This one is white.\nThat is not possible, so C2 must be a white circle.",
      set: [[8,2]] },
    // 5
    { hint: "Suppose B3 is a black circle.\nThen A2 and B2 are white circles, since this region already has its black circle.\nNow a rule is broken at A2, B2 and C2: Three black circles in a row are not allowed. This one is white.\nThat is not possible, so B3 must be a white circle.",
      set: [[13,2]] },
    // 6
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[3,1]] },
    // 7
    { hint: "This region already has its black circle.",
      set: [[9,2]] },
    // 8
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[7,1]] },
    // 9
    { hint: "This region already has its black circle.",
      set: [[6,2]] },
    // 10
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[18,1]] },
    // 11
    { hint: "This region already has its black circle.",
      set: [[24,2],[30,2]] },
    // 12
    { hint: "Suppose C1 is a white circle.\nThen C3 is a black circle, since three white circles in a row are not allowed. This one is black.\nThen D4 is a white circle, since three black circles in a row are not allowed. This one is white.\nThen D3 is a black circle, since three white circles in a row are not allowed. This one is black.\nNow a rule is broken at C3, D3 and D4: This region already has its black circle.\nThat is not possible, so C1 must be a black circle.",
      set: [[2,1]] },
    // 13
    { hint: "This region already has its black circle.",
      set: [[0,2],[1,2]] },
    // 14
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[15,1]] },
    // 15
    { hint: "This region already has its black circle.",
      set: [[14,2],[21,2]] },
    // 16
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[28,1]] },
    // 17
    { hint: "This region already has its black circle.",
      set: [[26,2]] },
    // 18
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[34,2]] },
    // 19
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
