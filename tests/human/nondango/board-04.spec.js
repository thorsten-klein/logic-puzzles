// Nondango, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nondango', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibm9uZGFuZ28iLCJkIjp7InIiOjcsImMiOjcsImciOiIwMjA4MDQwNDAzMDMwYjBjMDgwODAzMDMwMzBhMGMwODA4MDkwOTAzMGEwYzA4MDgwODAwMDAwMTBjMGQwNTA1MDAwMDAwMGMwNjA2MDYwNjAwMDAwYzA2MDYwNzA3MDAwMCIsIm8iOiIxMTAxMTAxMTAxMTEwMTAxMTEwMTEwMTEwMTExMDExMTEwMTExMDEwMTAwMTEwMTExIn19',
  steps: [
    // 1
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[27,1]] },
    // 2
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[0,1]] },
    // 3
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[3,1]] },
    // 4
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[46,1]] },
    // 5
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[17,1]] },
    // 6
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[6,1]] },
    // 7
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[29,1]] },
    // 8
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[10,2]] },
    // 9
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[23,2]] },
    // 10
    { hint: "Suppose B3 is a black circle.\nThen B1, C2, C3 and B4 are white circles, since this region already has its black circle.\nThen E1 and E2 are black circles, since three white circles in a row are not allowed. This one is black.\nNow a rule is broken at C2, C3 and C4: Three black circles in a row are not allowed. This one is white.\nThat is not possible, so B3 must be a white circle.",
      set: [[15,2]] },
    // 11
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[7,1]] },
    // 12
    { hint: "This region already has its black circle.",
      set: [[35,2]] },
    // 13
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[31,1]] },
    // 14
    { hint: "This region already has its black circle.",
      set: [[30,2]] },
    // 15
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[16,1]] },
    // 16
    { hint: "This region already has its black circle.",
      set: [[1,2],[9,2],[22,2]] },
    // 17
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[11,1]] },
    // 18
    { hint: "This region already has its black circle.",
      set: [[4,2],[19,2]] },
    // 19
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[38,1]] },
    // 20
    { hint: "This region already has its black circle.",
      set: [[36,2],[43,2],[44,2]] },
    // 21
    { hint: "Suppose E4 is a black circle.\nThen F4, E5, G5, F6, F7 and G7 are white circles, since this region already has its black circle.\nThen G3 is a black circle, since three white circles in a row are not allowed. This one is black.\nNow a rule is broken at E5, F6 and G7: Three black circles in a row are not allowed. This one is white.\nThat is not possible, so E4 must be a white circle.",
      set: [[25,2]] },
    // 22
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[13,1]] },
    // 23
    { hint: "This region already has its black circle.",
      set: [[20,2]] },
    // 24
    { hint: "Suppose F4 is a black circle.\nThen E5, G5, F6, F7 and G7 are white circles, since this region already has its black circle.\nNow a rule is broken at E5, F6 and G7: Three black circles in a row are not allowed. This one is white.\nThat is not possible, so F4 must be a white circle.",
      set: [[26,2]] },
    // 25
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
