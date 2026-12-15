// Tontonbeya, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6NiwiZyI6IjA4MDgwODA3MDQwNTA2MDYwNjA2MDQwNTA2MDYwMjAxMDEwMTAyMDIwMjAxMDEwMTAyMDAwMDAwMDEwMTAzMDMwMDAwMDEwMSIsInYiOiIwMDAxMTAwMDAwMDIwMDAxMDAwMDEwMDEwMDAwMDAwMDIwMDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. A circle goes here.",
      set: [[25,2]] },
    // 2
    { hint: "No simple step is left. A circle goes here.",
      set: [[26,2]] },
    // 3
    { hint: "No simple step is left. A circle goes here.",
      set: [[27,2]] },
    // 4
    { hint: "No simple step is left. A circle goes here.",
      set: [[33,2]] },
    // 5
    { hint: "No simple step is left. A square goes here.",
      set: [[14,1]] },
    // 6
    { hint: "No simple step is left. A square goes here.",
      set: [[18,1]] },
    // 7
    { hint: "No simple step is left. A square goes here.",
      set: [[19,1]] },
    // 8
    { hint: "No simple step is left. A square goes here.",
      set: [[24,1]] },
    // 9
    { hint: "No simple step is left. A circle goes here.",
      set: [[30,2]] },
    // 10
    { hint: "No simple step is left. A circle goes here.",
      set: [[31,2]] },
    // 11
    { hint: "No simple step is left. A square goes here.",
      set: [[16,1]] },
    // 12
    { hint: "No simple step is left. A square goes here.",
      set: [[17,1]] },
    // 13
    { hint: "No simple step is left. A square goes here.",
      set: [[21,1]] },
    // 14
    { hint: "No simple step is left. A square goes here.",
      set: [[22,1]] },
    // 15
    { hint: "No simple step is left. A square goes here.",
      set: [[28,1]] },
    // 16
    { hint: "No simple step is left. A square goes here.",
      set: [[29,1]] },
    // 17
    { hint: "No simple step is left. A square goes here.",
      set: [[34,1]] },
    // 18
    { hint: "No simple step is left. A square goes here.",
      set: [[35,1]] },
    // 19
    { hint: "No simple step is left. A triangle goes here.",
      set: [[6,3]] },
    // 20
    { hint: "No simple step is left. A triangle goes here.",
      set: [[7,3]] },
    // 21
    { hint: "No simple step is left. A triangle goes here.",
      set: [[8,3]] },
    // 22
    { hint: "No simple step is left. A triangle goes here.",
      set: [[9,3]] },
    // 23
    { hint: "No simple step is left. A triangle goes here.",
      set: [[12,3]] },
    // 24
    { hint: "No simple step is left. A triangle goes here.",
      set: [[13,3]] },
    // 25
    { hint: "No simple step is left. A circle goes here.",
      set: [[10,2]] },
    // 26
    { hint: "No simple step is left. A circle goes here.",
      set: [[5,2]] },
    // 27
    { hint: "No simple step is left. A triangle goes here.",
      set: [[0,3]] },
    // 28
    { hint: "No simple step is left. A triangle goes here.",
      set: [[1,3]] },
    // 29
    { hint: "No simple step is left. A triangle goes here.",
      set: [[2,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
