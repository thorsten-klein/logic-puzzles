// Nurikabe, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurikabe', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVyaWthYmUiLCJkIjp7Im4iOjUsImciOiIxMDMwMDAwMDAwMTAwMDEwMDIwMDEwMDAwIn19',
  steps: [
    // 1
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[5,1],[1,1]] },
    // 2
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[15,1],[11,1]] },
    // 3
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[9,1],[19,1],[13,1]] },
    // 4
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[21,1]] },
    // 5
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[6,1]] },
    // 6
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[16,1]] },
    // 7
    { hint: "No island can reach these cells. They must be sea.",
      set: [[23,1],[24,1]] },
    // 8
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[18,2]] },
    // 9
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[12,1],[22,1]] },
    // 10
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[7,2]] },
    // 11
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[8,1]] },
    // 12
    { hint: "This island of 3 needs more cells, and this is its only way out.",
      set: [[3,2]] },
    // 13
    { hint: "This island of 3 is complete. The cells around it are sea.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
