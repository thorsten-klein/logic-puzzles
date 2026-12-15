// Arofuro, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arofuro', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJvZnVybyIsImQiOnsibiI6NSwiZyI6Ii4uMy4uLjIuLi4uLi4uLjRjLi4uLi4uLi4iLCJ2IjoiMDAwMDAwMDAwMDAwMDAyMDAwMTAwMDAzMCJ9fQ',
  steps: [
    // 1
    { hint: "Only ← fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[19,3]] },
    // 2
    { hint: "Only ↑ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[22,1]] },
    // 3
    { hint: "Only ↑ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[24,1]] },
    // 4
    { hint: "No simple step is left. This arrow is ↓.",
      set: [[0,2]] },
    // 5
    { hint: "Only → fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[5,4]] },
    // 6
    { hint: "No simple step is left. This arrow is →.",
      set: [[1,4]] },
    // 7
    { hint: "No simple step is left. This arrow is ←.",
      set: [[3,3]] },
    // 8
    { hint: "Only ↓ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[4,2]] },
    // 9
    { hint: "Only ← fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[9,3]] },
    // 10
    { hint: "No simple step is left. This arrow is ↑.",
      set: [[7,1]] },
    // 11
    { hint: "Only ↓ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[8,2]] },
    // 12
    { hint: "No simple step is left. This arrow is ↓.",
      set: [[10,2]] },
    // 13
    { hint: "No simple step is left. This arrow is ←.",
      set: [[11,3]] },
    // 14
    { hint: "No simple step is left. This arrow is ↓.",
      set: [[12,2]] },
    // 15
    { hint: "No simple step is left. This arrow is ←.",
      set: [[13,3]] },
    // 16
    { hint: "No simple step is left. This arrow is ←.",
      set: [[17,3]] },
    // 17
    { hint: "No simple step is left. This arrow is ↑.",
      set: [[20,1]] },
    // 18
    { hint: "No simple step is left. This arrow is ←.",
      set: [[21,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
