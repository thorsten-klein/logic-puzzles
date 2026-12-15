// Arofuro, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arofuro', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJvZnVybyIsImQiOnsibiI6NSwiZyI6Ii4uLi4yLi4uLi4uLi4uLi4uLi4uLjMuMGciLCJ2IjoiMDAwMDAxMDAzMDAwMDAwMDIwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only → fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[0,4]] },
    // 2
    { hint: "Only ↓ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[1,2]] },
    // 3
    { hint: "No simple step is left. This arrow is ←.",
      set: [[2,3]] },
    // 4
    { hint: "No simple step is left. This arrow is →.",
      set: [[3,4]] },
    // 5
    { hint: "No simple step is left. This arrow is →.",
      set: [[6,4]] },
    // 6
    { hint: "No simple step is left. This arrow is ↓.",
      set: [[7,2]] },
    // 7
    { hint: "No simple step is left. This arrow is ↑.",
      set: [[9,1]] },
    // 8
    { hint: "No simple step is left. This arrow is →.",
      set: [[10,4]] },
    // 9
    { hint: "Only ↑ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[11,1]] },
    // 10
    { hint: "Only ↑ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[15,1]] },
    // 11
    { hint: "Only → fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[20,4]] },
    // 12
    { hint: "No simple step is left. This arrow is →.",
      set: [[12,4]] },
    // 13
    { hint: "No simple step is left. This arrow is ↓.",
      set: [[13,2]] },
    // 14
    { hint: "Only ← fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[14,3]] },
    // 15
    { hint: "No simple step is left. This arrow is ↑.",
      set: [[17,1]] },
    // 16
    { hint: "No simple step is left. This arrow is →.",
      set: [[18,4]] },
    // 17
    { hint: "No simple step is left. This arrow is ↓.",
      set: [[19,2]] },
    // 18
    { hint: "No simple step is left. This arrow is ←.",
      set: [[22,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
