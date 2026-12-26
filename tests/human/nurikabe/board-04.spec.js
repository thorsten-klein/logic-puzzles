// Nurikabe, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurikabe', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVyaWthYmUiLCJkIjp7Im4iOjcsImciOiIxMDAwMTAxMDAwMDAwMDAwMDUwMDAwMDAwMTAwMTAwMDAwMDAwMjAxMDUwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[7,1],[1,1]] },
    // 2
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[11,1],[3,1],[5,1]] },
    // 3
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[13,1]] },
    // 4
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[18,1],[32,1],[24,1],[26,1]] },
    // 5
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[21,1],[35,1],[29,1]] },
    // 6
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[46,1],[38,1],[40,1]] },
    // 7
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[12,1]] },
    // 8
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[19,2]] },
    // 9
    { hint: "This white part has no number yet. It must grow through its only way out.",
      set: [[20,2]] },
    // 10
    { hint: "This white part has no number yet. It must grow through its only way out.",
      set: [[27,2]] },
    // 11
    { hint: "This white part has no number yet. It must grow through its only way out.",
      set: [[34,2]] },
    // 12
    { hint: "This island of 5 is complete. The cells around it are sea.",
      set: [[33,1],[48,1]] },
    // 13
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[10,1]] },
    // 14
    { hint: "This island of 5 needs more cells, and this is its only way out.",
      set: [[16,2]] },
    // 15
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[47,1]] },
    // 16
    { hint: "No island can reach these cells. They must be sea.",
      set: [[31,1],[42,1],[43,1],[45,1]] },
    // 17
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[36,2]] },
    // 18
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[30,1],[44,1]] },
    // 19
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[23,2]] },
    // 20
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[22,1]] },
    // 21
    { hint: "Suppose B2 is an island cell.\nNow the sea can no longer connect. So B2 is a sea cell.",
      set: [[8,1]] },
    // 22
    { hint: "Suppose C1 is an island cell.\nThen C2 is an island cell, since this white part has no number yet. It must grow through its only way out.\nNow the sea can no longer connect. So C1 is a sea cell.",
      set: [[2,1]] },
    // 23
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[9,2]] },
    // 24
    { hint: "This island of 5 needs more cells, and this is its only way out.",
      set: [[15,2]] },
    // 25
    { hint: "This island of 5 is complete. The cells around it are sea.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
