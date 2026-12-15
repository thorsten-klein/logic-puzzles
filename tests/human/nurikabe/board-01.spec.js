// Nurikabe, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurikabe', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVyaWthYmUiLCJkIjp7Im4iOjUsImciOiIwMDAzMDQwMDAwMDAwMDAwNTAwMDAwMDAxIn19',
  steps: [
    // 1
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[19,1],[23,1]] },
    // 2
    { hint: "Suppose B3 is an island cell.\nThen B2 and A3 are sea cells, since this cell touches two numbered islands. It must be sea to keep them apart.\nThen A1, B1 and C1 are island cells, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so B3 must be a sea cell.",
      set: [[11,1]] },
    // 3
    { hint: "Suppose D3 is a sea cell.\nThen E3 is a sea cell, since no island can reach these cells. They must be sea.\nThen D4 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nThen C4 is an island cell, since this white part has no number yet. It must grow through its only way out.\nThen C5, B5, A5 and A4 are sea cells, since this part of the sea must connect to the rest, and this is its only way out.\nThen C3 and C2 are island cells, since this island of 5 needs more cells, and this is its only way out.\nThen C1, B2 and D2 are sea cells, since this island of 5 is complete. The cells around it are sea.\nThen E2 is an island cell, since the sea may not fill a 2×2 block. The last cell must be island.\nThen E1 is an island cell, since this island of 3 needs more cells, and this is its only way out.\nThen B1 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so D3 must be an island cell.",
      set: [[13,2]] },
    // 4
    { hint: "Suppose A3 is an island cell.\nThen A4 is a sea cell, since this cell touches two numbered islands. It must be sea to keep them apart.\nThen A5 and B5 are sea cells, since this part of the sea must connect to the rest, and this is its only way out.\nThen C4 is an island cell, since this island of 5 needs more cells, and this is its only way out.\nThen C5 and D4 are sea cells, since this part of the sea must connect to the rest, and this is its only way out.\nThen C3 is an island cell, since this island of 5 needs more cells, and this is its only way out.\nThen B2 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen A1 and B1 are island cells, since this island of 4 needs more cells, and this is its only way out.\nThen C1 is a sea cell, since this island of 4 is complete. The cells around it are sea.\nThen C2 and D2 are sea cells, since this part of the sea must connect to the rest, and this is its only way out.\nThen E1 and E2 are island cells, since this island of 3 needs more cells, and this is its only way out.\nThen E3 is a sea cell, since this island of 3 is complete. The cells around it are sea.\nNow a rule is broken.\nThat is not possible, so A3 must be a sea cell.",
      set: [[10,1]] },
    // 5
    { hint: "Suppose B2 is a sea cell.\nThen A1, B1 and C1 are island cells, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so B2 must be an island cell.",
      set: [[6,2]] },
    // 6
    { hint: "Suppose A1 is a sea cell.\nThen B1 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen C2 is an island cell, since this island of 4 needs more cells, and this is its only way out.\nThen C1 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so A1 must be an island cell.",
      set: [[0,2]] },
    // 7
    { hint: "Suppose C1 is an island cell.\nThen B1 is a sea cell, since this cell touches two numbered islands. It must be sea to keep them apart.\nThen C2 is an island cell, since this island of 4 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so C1 must be a sea cell.",
      set: [[2,1]] },
    // 8
    { hint: "Suppose B1 is a sea cell.\nThen C2 is an island cell, since this island of 4 needs more cells, and this is its only way out.\nThen C3 and D2 are sea cells, since this island of 4 is complete. The cells around it are sea.\nThen E1 and E2 are island cells, since this island of 3 needs more cells, and this is its only way out.\nThen E3 is a sea cell, since this island of 3 is complete. The cells around it are sea.\nThen D4 and C4 are island cells, since this white part has no number yet. It must grow through its only way out.\nNow a rule is broken.\nThat is not possible, so B1 must be an island cell.",
      set: [[1,2]] },
    // 9
    { hint: "This island of 4 is complete. The cells around it are sea.",
      set: [[7,1]] },
    // 10
    { hint: "Suppose C3 is an island cell.\nThen D2 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen E1 and E2 are island cells, since this island of 3 needs more cells, and this is its only way out.\nThen E3 is a sea cell, since this island of 3 is complete. The cells around it are sea.\nNow a rule is broken.\nThat is not possible, so C3 must be a sea cell.",
      set: [[12,1]] },
    // 11
    { hint: "Suppose E3 is an island cell.\nThen D4 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so E3 must be a sea cell.",
      set: [[14,1]] },
    // 12
    { hint: "Suppose E2 is an island cell.\nThen D4 is a sea cell, since this part of the sea must connect to the rest, and this is its only way out.\nThen D2 is an island cell, since this white part has no number yet. It must grow through its only way out.\nNow a rule is broken.\nThat is not possible, so E2 must be a sea cell.",
      set: [[9,1]] },
    // 13
    { hint: "Suppose E1 is an island cell.\nThen D2 is an island cell, since this island of 3 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so E1 must be a sea cell.",
      set: [[4,1]] },
    // 14
    { hint: "This island of 3 needs more cells, and this is its only way out.",
      set: [[8,2]] },
    // 15
    { hint: "This island of 3 is complete. The cells around it are sea.",
      set: [[18,1]] },
    // 16
    { hint: "Suppose C4 is an island cell.\nThen A4, A5 and B5 are sea cells, since this part of the sea must connect to the rest, and this is its only way out.\nThen C5 is an island cell, since this island of 5 needs more cells, and this is its only way out.\nNow a rule is broken.\nThat is not possible, so C4 must be a sea cell.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
