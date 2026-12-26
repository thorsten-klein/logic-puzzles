// Nurikabe, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurikabe', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibnVyaWthYmUiLCJkIjp7Im4iOjgsImciOiIxMDEwMDAwMTAwMDAwMDAwMDEwMDUwMDEwMDAxMDAwMDIwMTAzMDAxMDAwMDAwMDAzMDAwMjAxMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[8,1],[1,1]] },
    // 2
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[10,1],[3,1]] },
    // 3
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[15,1],[6,1]] },
    // 4
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[9,1],[25,1],[16,1],[18,1]] },
    // 5
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[31,1],[22,1]] },
    // 6
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[19,1],[35,1],[26,1],[28,1]] },
    // 7
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[11,2]] },
    // 8
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[42,1],[33,1]] },
    // 9
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[47,1],[38,1]] },
    // 10
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[46,1],[62,1],[53,1],[55,1]] },
    // 11
    { hint: "This white part has no number yet. It must grow through its only way out.",
      set: [[12,2]] },
    // 12
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[4,1]] },
    // 13
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[5,1]] },
    // 14
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[14,1]] },
    // 15
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[13,2]] },
    // 16
    { hint: "This island of 5 needs more cells, and this is its only way out.",
      set: [[21,2]] },
    // 17
    { hint: "This island of 5 is complete. The cells around it are sea.",
      set: [[29,1]] },
    // 18
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[30,1]] },
    // 19
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[37,2]] },
    // 20
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[43,1]] },
    // 21
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[40,1]] },
    // 22
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[24,2]] },
    // 23
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[41,1]] },
    // 24
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[44,1]] },
    // 25
    { hint: "This island of 3 needs more cells, and this is its only way out.",
      set: [[45,2]] },
    // 26
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[63,1]] },
    // 27
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[61,1]] },
    // 28
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[60,1]] },
    // 29
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[51,2]] },
    // 30
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[59,1],[50,1]] },
    // 31
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[49,2]] },
    // 32
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[58,1]] },
    // 33
    { hint: "Suppose A8 is a sea cell.\nThen B8 is an island cell, since this island of 3 needs more cells, and this is its only way out.\nNow the sea at B1 is cut off from the rest. So A8 is an island cell.",
      set: [[56,2]] },
    // 34
    { hint: "This island of 3 is complete. The cells around it are sea.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
