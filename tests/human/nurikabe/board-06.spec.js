// Nurikabe, board 06 (size 7, Special rule: no five sea cells in a row (2×2 sea is fine)), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurikabe', 6, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVyaWthYmUiLCJkIjp7Im4iOjcsImciOiIwMDEwMDAwMDAwMzAwMDIwMDAwMDAwMDEwMDAyMjAwMDAyMDAwMTAwMDAwMDAzMDAwIiwibCI6MX19',
  steps: [
    // 1
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[9,1],[1,1],[3,1]] },
    // 2
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[16,1],[30,1],[22,1],[24,1]] },
    // 3
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[44,1],[36,1],[38,1]] },
    // 4
    { hint: "This island of 3 needs more cells, and this is its only way out.",
      set: [[46,2]] },
    // 5
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[4,1]] },
    // 6
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[43,1]] },
    // 7
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[21,1]] },
    // 8
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[26,1]] },
    // 9
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[34,1]] },
    // 10
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[20,2]] },
    // 11
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[13,1],[19,1]] },
    // 12
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[41,1]] },
    // 13
    { hint: "No island can reach these cells. They must be sea.",
      set: [[0,1],[5,1],[6,1],[8,1],[25,1],[31,1],[42,1],[48,1]] },
    // 14
    { hint: "Suppose E5 is a sea cell.\nThen F6 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nThen F7 and E6 are sea cells, since this island of 2 is complete. The cells around it are sea.\nNow a rule is broken.\nThat is not possible, so E5 must be an island cell.",
      set: [[32,2]] },
    // 15
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[39,1],[40,1]] },
    // 16
    { hint: "This island of 3 needs more cells, and this is its only way out.",
      set: [[47,2]] },
    // 17
    { hint: "Suppose A2 is an island cell.\n(2 steps before)\nThen A6 is a sea cell, since this island of 2 is complete. The cells around it are sea.\nThen D3 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen E3 is an island cell, since five sea cells in a row are not allowed. The last cell must be island.\nThen E2 is an island cell, since this island of 3 needs more cells, and this is its only way out.\nThen F2 is a sea cell, since this island of 3 is complete. The cells around it are sea.\nNow a rule is broken.\nThat is not possible, so A2 must be a sea cell.",
      set: [[7,1]] },
    // 18
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[15,2]] },
    // 19
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[17,1]] },
    // 20
    { hint: "This island of 3 needs more cells, and this is its only way out.",
      set: [[11,2]] },
    // 21
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[12,1]] },
    // 22
    { hint: "This island of 3 needs more cells, and this is its only way out.",
      set: [[18,2]] },
    // 23
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
