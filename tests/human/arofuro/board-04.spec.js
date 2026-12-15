// Arofuro, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arofuro', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJvZnVybyIsImQiOnsibiI6NSwiZyI6Ii4uLi4uLi4uOS5hLjAuLi4uLi4uLi4uLjIiLCJ2IjoiMDAwMzAwMDAwMDAwMDAwMDAwMDAwNDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only ↓ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[2,2]] },
    // 2
    { hint: "Only ↓ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[4,2]] },
    // 3
    { hint: "Only ← fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[9,3]] },
    // 4
    { hint: "Only → fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[15,4]] },
    // 5
    { hint: "Only ↑ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[20,1]] },
    // 6
    { hint: "Only ↑ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[22,1]] },
    // 7
    { hint: "No simple step is left. This arrow is ↓.",
      set: [[0,2]] },
    // 8
    { hint: "Only → fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[5,4]] },
    // 9
    { hint: "No simple step is left. This arrow is →.",
      set: [[1,4]] },
    // 10
    { hint: "No simple step is left. This arrow is ↓.",
      set: [[6,2]] },
    // 11
    { hint: "No simple step is left. This arrow is →.",
      set: [[7,4]] },
    // 12
    { hint: "No simple step is left. This arrow is ←.",
      set: [[11,3]] },
    // 13
    { hint: "No simple step is left. This arrow is →.",
      set: [[13,4]] },
    // 14
    { hint: "No simple step is left. This arrow is ↑.",
      set: [[14,1]] },
    // 15
    { hint: "No simple step is left. This arrow is ↑.",
      set: [[16,1]] },
    // 16
    { hint: "No simple step is left. This arrow is ←.",
      set: [[17,3]] },
    // 17
    { hint: "No simple step is left. This arrow is ↑.",
      set: [[18,1]] },
    // 18
    { hint: "No simple step is left. This arrow is ↓.",
      set: [[19,2]] },
    // 19
    { hint: "No simple step is left. This arrow is →.",
      set: [[23,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
