// Nurikabe, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurikabe', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVyaWthYmUiLCJkIjp7Im4iOjcsImciOiIwMDAwMDAwMjAwMDQwMzAwMDAwMDAwMTAxMDAwNTAwMDAwMDAwMDAwMDAwMDAwNTAxIn19',
  steps: [
    // 1
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[15,1],[29,1],[21,1],[23,1]] },
    // 2
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[17,1],[31,1],[25,1]] },
    // 3
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[41,1],[47,1]] },
    // 4
    { hint: "This island of 5 needs more cells, and this is its only way out.",
      set: [[35,2]] },
    // 5
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[14,1]] },
    // 6
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[40,1]] },
    // 7
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[12,1]] },
    // 8
    { hint: "No island can reach these cells. They must be sea.",
      set: [[1,1]] },
    // 9
    { hint: "Suppose F5 is a sea cell.\nThen G5 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nThen G4 is an island cell, since this white part has no number yet. It must grow through its only way out.\nNow a rule is broken.\nThat is not possible, so F5 must be an island cell.",
      set: [[33,2]] },
    // 10
    { hint: "Suppose E5 is a sea cell.\nNow a rule is broken.\nThat is not possible, so E5 must be an island cell.",
      set: [[32,2]] },
    // 11
    { hint: "Suppose E6 is a sea cell.\nThen D7 is an island cell, since this island of 5 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so E6 must be an island cell.",
      set: [[39,2]] },
    // 12
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[34,1]] },
    // 13
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[27,1]] },
    // 14
    { hint: "Suppose D2 is a sea cell.\nThen C2 and C3 are sea cells, since no island can reach these cells. They must be sea.\nThen B2 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nNow a rule is broken at C2, D2, C3 and D3: The sea may not fill a 2×2 block. The last cell must be island.\nThat is not possible, so D2 must be an island cell.",
      set: [[10,2]] },
    // 15
    { hint: "Suppose C5 is an island cell.\nThen C6 is an island cell, since this white part has no number yet. It must grow through its only way out.\nThen C3 and B6 are sea cells, since this part of the sea must connect to the rest, and this is its only way out.\nThen A7, B7 and C7 are island cells, since this island of 5 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so C5 must be a sea cell.",
      set: [[30,1]] },
    // 16
    { hint: "Suppose B6 is a sea cell.\nThen C6 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nThen A7, B7 and C7 are island cells, since this island of 5 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so B6 must be an island cell.",
      set: [[36,2]] },
    // 17
    { hint: "Suppose A7 is a sea cell.\nThen B7 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen C6 is an island cell, since this island of 5 needs more cells, and this is its only way out.\nThen C7 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen D6 is an island cell, since this island of 5 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so A7 must be an island cell.",
      set: [[42,2]] },
    // 18
    { hint: "No island can reach these cells. They must be sea.",
      set: [[44,1]] },
    // 19
    { hint: "Suppose D7 is an island cell.\nThen D6 and F4 are sea cells, since this island of 5 is complete. The cells around it are sea.\nThen C6 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nThen B7 is a sea cell, since this island of 5 is complete. The cells around it are sea.\nThen C3 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so D7 must be a sea cell.",
      set: [[45,1]] },
    // 20
    { hint: "Suppose C3 is an island cell.\nThen C2 is an island cell, since this white part has no number yet. It must grow through its only way out.\nThen C1, B2, D1, E1 and E3 are sea cells, since this island of 4 is complete. The cells around it are sea.\nThen A1 is an island cell, since this island of 2 needs more cells, and this is its only way out.\nThen F1 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a sea cell.",
      set: [[16,1]] },
    // 21
    { hint: "Suppose G1 is a sea cell.\nThen G3 and F3 are island cells, since this island of 3 needs more cells, and this is its only way out.\nThen F4 and E3 are sea cells, since this island of 3 is complete. The cells around it are sea.\nThen D6 is an island cell, since this island of 5 needs more cells, and this is its only way out.\nThen C6 is a sea cell, since this island of 5 is complete. The cells around it are sea.\nThen B7 is an island cell, since this island of 5 needs more cells, and this is its only way out.\nThen F1, E1 and D1 are sea cells, since this part of the sea must connect to the rest, and this is its only way out.\nThen C2 is an island cell, since this island of 4 needs more cells, and this is its only way out.\nThen C1 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen B2 is an island cell, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so G1 must be an island cell.",
      set: [[6,2]] },
    // 22
    { hint: "Suppose F3 is an island cell.\nThen F1 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen G3 is an island cell, since this island of 3 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so F3 must be a sea cell.",
      set: [[19,1]] },
    // 23
    { hint: "Suppose F1 is an island cell.\nThen E1 and G3 are sea cells, since this island of 3 is complete. The cells around it are sea.\nThen F4 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nThen D6 is a sea cell, since this island of 5 is complete. The cells around it are sea.\nThen C6 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nThen B7 is a sea cell, since this island of 5 is complete. The cells around it are sea.\nThen D1, C1 and E3 are sea cells, since this part of the sea must connect to the rest, and this is its only way out.\nThen C2 and B2 are island cells, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so F1 must be a sea cell.",
      set: [[5,1]] },
    // 24
    { hint: "This island of 3 needs more cells, and this is its only way out.",
      set: [[20,2]] },
    // 25
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[26,1]] },
    // 26
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[18,2]] },
    // 27
    { hint: "This island of 5 needs more cells, and this is its only way out.",
      set: [[38,2]] },
    // 28
    { hint: "This island of 5 is complete. The cells around it are sea.",
      set: [[37,1]] },
    // 29
    { hint: "This island of 5 needs more cells, and this is its only way out.",
      set: [[43,2]] },
    // 30
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[4,1]] },
    // 31
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[3,1]] },
    // 32
    { hint: "This island of 4 needs more cells, and this is its only way out.",
      set: [[9,2]] },
    // 33
    { hint: "This island of 4 is complete. The cells around it are sea.",
      set: [[2,1],[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
