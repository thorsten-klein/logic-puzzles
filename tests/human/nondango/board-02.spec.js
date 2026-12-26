// Nondango, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nondango', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibm9uZGFuZ28iLCJkIjp7InIiOjYsImMiOjYsImciOiIwNjA2MDcwNzAxMDEwMjAyMDEwMTAxMDEwMjAwMDEwODA5MDQwMDAwMDAwODAzMDQwMDAwMDAwODA1MDQwMDAwMDAwMDA1MDQiLCJvIjoiMTAxMTExMTExMDAwMDExMTExMDAwMTExMTAwMTExMTAxMTExIn19',
  steps: [
    // 1
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[22,1]] },
    // 2
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[0,1]] },
    // 3
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[16,1]] },
    // 4
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[28,2]] },
    // 5
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[34,1]] },
    // 6
    { hint: "Suppose F3 is a black circle.\nThen F4, F5 and F6 are white circles, since this region already has its black circle.\nNow a rule is broken at F4, F5 and F6: Three white circles in a row are not allowed. This one is black. So F3 is a white circle.",
      set: [[17,2]] },
    // 7
    { hint: "Suppose F6 is a black circle.\nThen F4 and F5 are white circles, since this region already has its black circle.\nNow a rule is broken at F3, F4 and F5: Three white circles in a row are not allowed. This one is black. So F6 is a white circle.",
      set: [[35,2]] },
    // 8
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[21,1]] },
    // 9
    { hint: "This region already has its black circle.",
      set: [[15,2],[27,2]] },
    // 10
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[23,2]] },
    // 11
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[29,1]] },
    // 12
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[33,1]] },
    // 13
    { hint: "This region already has its black circle.",
      set: [[13,2],[24,2],[30,2],[32,2]] },
    // 14
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[14,1]] },
    // 15
    { hint: "This region already has its black circle.",
      set: [[4,2],[5,2],[8,2]] },
    // 16
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[7,2]] },
    // 17
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[6,1]] },
    // 18
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
