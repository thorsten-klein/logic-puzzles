// Arofuro, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arofuro', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJvZnVybyIsImQiOnsibiI6NCwiZyI6IjIuLi4uLi5jLi4uLi4uLi4iLCJ2IjoiMDAwMDAwMjAwMDAwMDMwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only → fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[8,4]] },
    // 2
    { hint: "Only ↑ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[12,1]] },
    // 3
    { hint: "No simple step is left. This arrow is ←.",
      set: [[1,3]] },
    // 4
    { hint: "Only → fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[2,4]] },
    // 5
    { hint: "Only ↓ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[3,2]] },
    // 6
    { hint: "No simple step is left. This arrow is ↑.",
      set: [[4,1]] },
    // 7
    { hint: "Only → fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[5,4]] },
    // 8
    { hint: "No simple step is left. This arrow is ↑.",
      set: [[9,1]] },
    // 9
    { hint: "No simple step is left. This arrow is →.",
      set: [[10,4]] },
    // 10
    { hint: "Only ↑ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[14,1]] },
    // 11
    { hint: "Only ← fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[15,3]] },
    // 12
    { hint: "No simple step is left. This arrow is ↑.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
