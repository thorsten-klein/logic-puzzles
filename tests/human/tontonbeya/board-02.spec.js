// Tontonbeya, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6NSwiZyI6IjAwMDMwMzAzMDIwMzAzMDMwMzAyMDMwNDA0MDQwNDA0MDQwMTA1MDQwMTAxMDEwNTA1IiwidiI6IjAzMDAwMDIwMDAwMDAwMDAwMDAxMDMwMDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. A circle goes here.",
      set: [[0,2]] },
    // 2
    { hint: "No simple step is left. A triangle goes here.",
      set: [[2,3]] },
    // 3
    { hint: "No simple step is left. A triangle goes here.",
      set: [[3,3]] },
    // 4
    { hint: "No simple step is left. A circle goes here.",
      set: [[5,2]] },
    // 5
    { hint: "No simple step is left. A circle goes here.",
      set: [[7,2]] },
    // 6
    { hint: "No simple step is left. A triangle goes here.",
      set: [[8,3]] },
    // 7
    { hint: "No simple step is left. A circle goes here.",
      set: [[10,2]] },
    // 8
    { hint: "No simple step is left. A triangle goes here.",
      set: [[4,3]] },
    // 9
    { hint: "No simple step is left. A square goes here.",
      set: [[9,1]] },
    // 10
    { hint: "No simple step is left. A square goes here.",
      set: [[11,1]] },
    // 11
    { hint: "No simple step is left. A square goes here.",
      set: [[12,1]] },
    // 12
    { hint: "No simple step is left. A square goes here.",
      set: [[13,1]] },
    // 13
    { hint: "No simple step is left. A square goes here.",
      set: [[14,1]] },
    // 14
    { hint: "No simple step is left. A square goes here.",
      set: [[15,1]] },
    // 15
    { hint: "No simple step is left. A square goes here.",
      set: [[16,1]] },
    // 16
    { hint: "No simple step is left. A triangle goes here.",
      set: [[17,3]] },
    // 17
    { hint: "No simple step is left. A triangle goes here.",
      set: [[20,3]] },
    // 18
    { hint: "No simple step is left. A triangle goes here.",
      set: [[22,3]] },
    // 19
    { hint: "No simple step is left. A triangle goes here.",
      set: [[18,3]] },
    // 20
    { hint: "No simple step is left. A triangle goes here.",
      set: [[23,3]] },
    // 21
    { hint: "No simple step is left. A triangle goes here.",
      set: [[24,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
