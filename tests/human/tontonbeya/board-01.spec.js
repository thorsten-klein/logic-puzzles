// Tontonbeya, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6NCwiZyI6IjAwMDEwMTAxMDAwMzAzMDMwMDAyMDIwMzAwMDIwMjAyIiwidiI6IjMwMDAwMDAwMjAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. A triangle goes here.",
      set: [[4,3]] },
    // 2
    { hint: "No simple step is left. A circle goes here.",
      set: [[12,2]] },
    // 3
    { hint: "No simple step is left. A square goes here.",
      set: [[1,1]] },
    // 4
    { hint: "No simple step is left. A square goes here.",
      set: [[2,1]] },
    // 5
    { hint: "No simple step is left. A square goes here.",
      set: [[3,1]] },
    // 6
    { hint: "No simple step is left. A triangle goes here.",
      set: [[5,3]] },
    // 7
    { hint: "No simple step is left. A triangle goes here.",
      set: [[6,3]] },
    // 8
    { hint: "No simple step is left. A square goes here.",
      set: [[7,1]] },
    // 9
    { hint: "No simple step is left. A square goes here.",
      set: [[11,1]] },
    // 10
    { hint: "No simple step is left. A circle goes here.",
      set: [[9,2]] },
    // 11
    { hint: "No simple step is left. A circle goes here.",
      set: [[10,2]] },
    // 12
    { hint: "No simple step is left. A circle goes here.",
      set: [[13,2]] },
    // 13
    { hint: "No simple step is left. A circle goes here.",
      set: [[14,2]] },
    // 14
    { hint: "No simple step is left. A circle goes here.",
      set: [[15,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
