// Nurikabe, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurikabe', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyaWthYmUiLCJkIjp7Im4iOjYsImciOiIxMDAwMjAwMDAwMDAwMDAwMDAwMDA0MDEzMDEwMDAwMDAwMDIifX0',
  steps: [
    // 1
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[6,1],[1,1]] },
    // 2
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[17,1],[29,1],[22,1]] },
    // 3
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[20,1],[32,1],[25,1],[27,1]] },
    // 4
    { hint: "This island of 4 needs more cells, and this is its only way out.",
      set: [[15,2]] },
    // 5
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[34,2]] },
    // 6
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[28,1],[33,1]] },
    // 7
    { hint: "No island can reach these cells. They must be sea.",
      set: [[2,1],[7,1],[11,1]] },
    // 8
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[8,2]] },
    // 9
    { hint: "Suppose D2 is an island cell.\nThen C3, D1, E2 and E3 are sea cells, since this island of 4 is complete. The cells around it are sea.\nNow a rule is broken at E2, F2, E3 and F3: The sea may not fill a 2×2 block. The last cell must be island. So D2 is a sea cell.",
      set: [[9,1]] },
    // 10
    { hint: "This white part has no number yet. It must grow through its only way out.",
      set: [[14,2]] },
    // 11
    { hint: "This island of 4 is complete. The cells around it are sea.",
      set: [[13,1],[16,1]] },
    // 12
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[12,2]] },
    // 13
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[10,2]] },
    // 14
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[3,1],[5,1]] },
    // 15
    { hint: "This white part has no number yet. It must grow through its only way out.",
      set: [[18,2]] },
    // 16
    { hint: "This island of 3 is complete. The cells around it are sea.",
      set: [[19,1],[30,1]] },
    // 17
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
