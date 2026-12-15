// Nurikabe, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurikabe', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibnVyaWthYmUiLCJkIjp7Im4iOjgsImciOiIwMjAwMTAwMDAwMDAwMDEwMDUwMDEwMDIwMDAwMDUwMDAwMDAwMDAwMDIwMDAwMDAwMDAxMDAxMDAwMDAxMDAwIn19',
  steps: [
    // 1
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[12,1],[3,1],[5,1]] },
    // 2
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[6,1],[22,1],[13,1],[15,1]] },
    // 3
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[28,1],[19,1],[21,1]] },
    // 4
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[43,1],[59,1],[50,1],[52,1]] },
    // 5
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[46,1],[62,1],[53,1],[55,1]] },
    // 6
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[61,1]] },
    // 7
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[31,2]] },
    // 8
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[39,1],[30,1]] },
    // 9
    { hint: "This island of 5 needs more cells, and this is its only way out.",
      set: [[37,2]] },
    // 10
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[7,1]] },
    // 11
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[58,1]] },
    // 12
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[9,1]] },
    // 13
    { hint: "No island can reach these cells. They must be sea.",
      set: [[47,1],[48,1],[56,1],[57,1],[63,1]] },
    // 14
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[38,2]] },
    // 15
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[49,2]] },
    // 16
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[33,1],[40,1],[42,1]] },
    // 17
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[11,1]] },
    // 18
    { hint: "Suppose C3 is a sea cell.\nThen C2 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nThen C1 is an island cell, since this white part has no number yet. It must grow through its only way out.\nNow a rule is broken.\nThat is not possible, so C3 must be an island cell.",
      set: [[18,2]] },
    // 19
    { hint: "Suppose E5 is a sea cell.\nThen F6 and E6 are island cells, since this island of 5 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so E5 must be an island cell.",
      set: [[36,2]] },
    // 20
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[27,1]] },
    // 21
    { hint: "Suppose C5 is a sea cell.\nThen D5 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nThen F6 and E6 are sea cells, since this island of 5 is complete. The cells around it are sea.\nNow a rule is broken at E6, F6, E7 and F7: The sea may not fill a 2×2 block. The last cell must be island.\nThat is not possible, so C5 must be an island cell.",
      set: [[34,2]] },
    // 22
    { hint: "Suppose D5 is an island cell.\nNow a rule is broken.\nThat is not possible, so D5 must be a sea cell.",
      set: [[35,1]] },
    // 23
    { hint: "This white part has no number yet. It must grow through its only way out.",
      set: [[26,2]] },
    // 24
    { hint: "No island can reach these cells. They must be sea.",
      set: [[8,1],[24,1],[32,1]] },
    // 25
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[25,2]] },
    // 26
    { hint: "This island of 5 is complete. The cells around it are sea.",
      set: [[16,1],[10,1]] },
    // 27
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[2,2]] },
    // 28
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[0,1]] },
    // 29
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
