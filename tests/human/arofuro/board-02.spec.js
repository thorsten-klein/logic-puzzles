// Arofuro, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arofuro', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJvZnVybyIsImQiOnsibiI6NCwiZyI6Ii4uMy4uYi4uLi4uLi4uLi4iLCJ2IjoiMDAwMDAwMDAxNDAwMDAzMCJ9fQ',
  steps: [
    // 1
    { hint: "Only ↓ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[0,2]] },
    // 2
    { hint: "Only → fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[4,4]] },
    // 3
    { hint: "Only ← fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[11,3]] },
    // 4
    { hint: "Only → fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[12,4]] },
    // 5
    { hint: "Only ↑ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[13,1]] },
    // 6
    { hint: "Only ↑ fits here: equal arrows may not touch, and arrows may not leave the grid or run in a loop.",
      set: [[15,1]] },
    // 7
    { hint: "No simple step is left. This arrow is →.",
      set: [[1,4]] },
    // 8
    { hint: "No simple step is left. This arrow is ←.",
      set: [[3,3]] },
    // 9
    { hint: "No simple step is left. This arrow is ←.",
      set: [[6,3]] },
    // 10
    { hint: "No simple step is left. This arrow is ↑.",
      set: [[7,1]] },
    // 11
    { hint: "No simple step is left. This arrow is ↑.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
