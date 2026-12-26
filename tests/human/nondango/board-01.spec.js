// Nondango, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nondango', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibm9uZGFuZ28iLCJkIjp7InIiOjUsImMiOjUsImciOiIwNTAwMDAwMjA0MDUwNTAwMDMwMzA2MDYwNjA2MDYwNjA2MDYwNjA2MDEwMTAxMDEwMSIsIm8iOiIxMDExMTAxMTExMTAwMDExMTAwMDExMTExIn19',
  steps: [
    // 1
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[3,1]] },
    // 2
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[4,1]] },
    // 3
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[2,2]] },
    // 4
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[7,1]] },
    // 5
    { hint: "Suppose A5 is a black circle.\nThen B5, C5, D5 and E5 are white circles, since this region already has its black circle.\nNow a rule is broken at B5, C5 and D5: Three white circles in a row are not allowed. This one is black. So A5 is a white circle.",
      set: [[20,2]] },
    // 6
    { hint: "Suppose E3 is a black circle.\nThen A3, A4 and B4 are white circles, since this region already has its black circle.\nNow a rule is broken at A3, A4 and A5: Three white circles in a row are not allowed. This one is black. So E3 is a white circle.",
      set: [[14,2]] },
    // 7
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[8,1]] },
    // 8
    { hint: "This region already has its black circle.",
      set: [[9,2]] },
    // 9
    { hint: "Three black circles in a row are not allowed. This one is white.",
      set: [[6,2]] },
    // 10
    { hint: "This region needs one black circle, and only this circle is left.",
      set: [[0,1]] },
    // 11
    { hint: "Three white circles in a row are not allowed. This one is black.",
      set: [[10,1]] },
    // 12
    { hint: "This region already has its black circle.",
      set: [[15,2],[16,2]] },
    // 13
    { hint: "Suppose B5 is a black circle.\nThen C5, D5 and E5 are white circles, since this region already has its black circle.\nNow a rule is broken at C5, D5 and E5: Three white circles in a row are not allowed. This one is black. So B5 is a white circle.",
      set: [[21,2]] },
    // 14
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
