// Nurikabe, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurikabe', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVyaWthYmUiLCJkIjp7Im4iOjcsImciOiIwNDA0MDAwMDAwMDAwMjAwMjAwMDAwMDAwMDAwMDEwMDUwMDAwMDIwMDAyMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[22,1],[36,1],[28,1],[30,1]] },
    // 2
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[2,1]] },
    // 3
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[9,1]] },
    // 4
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[31,1]] },
    // 5
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[39,1]] },
    // 6
    { hint: "No island can reach these cells. They must be sea.",
      set: [[21,1],[44,1]] },
    // 7
    { hint: "Suppose E7 is an island cell.\nThen F6 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so E7 must be a sea cell.",
      set: [[46,1]] },
    // 8
    { hint: "Suppose A1 is a sea cell.\nThen B2 is an island cell, since this island of 4 needs more cells, and this is its only way out.\nThen A2 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen B3 is an island cell, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so A1 must be an island cell.",
      set: [[0,2]] },
    // 9
    { hint: "Suppose A2 is a sea cell.\nThen B2 and B3 are island cells, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so A2 must be an island cell.",
      set: [[7,2]] },
    // 10
    { hint: "Suppose B2 is an island cell.\nThen A3 and B3 are sea cells, since this island of 4 is complete. The cells around it are sea.\nNow a rule is broken at A3, B3, A4 and B4: The sea may not fill a 2×2 block. The last cell must be island.\nThat is not possible, so B2 must be a sea cell.",
      set: [[8,1]] },
    // 11
    { hint: "This island of 4 needs more cells, and this is its only way out.",
      set: [[14,2]] },
    // 12
    { hint: "This island of 4 is complete. The cells around it are sea.",
      set: [[15,1]] },
    // 13
    { hint: "Suppose C4 is a sea cell.\nThen D4 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nThen D3 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so C4 must be an island cell.",
      set: [[23,2]] },
    // 14
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[17,1],[24,1]] },
    // 15
    { hint: "Suppose F6 is a sea cell.\nThen F7 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nThen G7, G6 and G5 are island cells, since this white part has no number yet. It must grow through its only way out.\nNow a rule is broken.\nThat is not possible, so F6 must be an island cell.",
      set: [[40,2]] },
    // 16
    { hint: "Suppose F5 is a sea cell.\nThen E4 is an island cell, since this island of 5 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so F5 must be an island cell.",
      set: [[33,2]] },
    // 17
    { hint: "Suppose F7 is an island cell.\nThen D7 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen C6 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nThen B7 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen A6 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nThen D2 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen E1 is an island cell, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so F7 must be a sea cell.",
      set: [[47,1]] },
    // 18
    { hint: "Suppose F2 is an island cell.\nThen F1, F3, E2, G1 and G3 are sea cells, since this island of 2 is complete. The cells around it are sea.\nThen E1 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen D2 is an island cell, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so F2 must be a sea cell.",
      set: [[12,1]] },
    // 19
    { hint: "Suppose G7 is an island cell.\nThen G6 is an island cell, since this white part has no number yet. It must grow through its only way out.\nThen E4, F4 and G5 are sea cells, since this island of 5 is complete. The cells around it are sea.\nThen E3 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nThen G4 and D7 are sea cells, since this part of the sea must connect to the rest, and this is its only way out.\nThen C6 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nThen B7 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen A6 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nThen D2 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen E1 is an island cell, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so G7 must be a sea cell.",
      set: [[48,1]] },
    // 20
    { hint: "Suppose G6 is an island cell.\nThen D7 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen C6 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nThen B7 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen A6 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nThen D2 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen E1 is an island cell, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so G6 must be a sea cell.",
      set: [[41,1]] },
    // 21
    { hint: "Suppose G5 is an island cell.\nThen D7 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen C6 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nThen B7 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen A6 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nThen D2 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen E1 is an island cell, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so G5 must be a sea cell.",
      set: [[34,1]] },
    // 22
    { hint: "Suppose G4 is an island cell.\nThen D7 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen C6 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nThen B7 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen A6 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nThen D2 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen E1 is an island cell, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so G4 must be a sea cell.",
      set: [[27,1]] },
    // 23
    { hint: "Suppose E4 is a sea cell.\nThen E3 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nThen F4 and F3 are island cells, since this island of 5 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so E4 must be an island cell.",
      set: [[25,2]] },
    // 24
    { hint: "No island can reach these cells. They must be sea.",
      set: [[19,1]] },
    // 25
    { hint: "Suppose E1 is a sea cell.\nThen D2, E2 and E3 are island cells, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so E1 must be an island cell.",
      set: [[4,2]] },
    // 26
    { hint: "Suppose F1 is an island cell.\nThen G1 is a sea cell, since this cell touches two numbered islands. It must be sea to keep them apart.\nThen G3 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so F1 must be a sea cell.",
      set: [[5,1]] },
    // 27
    { hint: "Suppose D2 is a sea cell.\nThen E2 and E3 are island cells, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so D2 must be an island cell.",
      set: [[10,2]] },
    // 28
    { hint: "This island of 4 needs more cells, and this is its only way out.",
      set: [[11,2]] },
    // 29
    { hint: "This island of 4 is complete. The cells around it are sea.",
      set: [[18,1]] },
    // 30
    { hint: "This island of 5 needs more cells, and this is its only way out.",
      set: [[26,2]] },
    // 31
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[35,1]] },
    // 32
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[43,2]] },
    // 33
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[37,1]] },
    // 34
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[45,2]] },
    // 35
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
