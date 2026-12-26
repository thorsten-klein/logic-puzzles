// Nurikabe, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurikabe', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVyaWthYmUiLCJkIjp7Im4iOjcsImciOiIwNjAwMDAyMDAxMDIwMDAwMDAwMDAwMDAwMjAwMDAwNDAwMDAwMDAwMTAxMDAwMjAwIn19',
  steps: [
    // 1
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[2,1],[16,1],[8,1],[10,1]] },
    // 2
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[33,1],[47,1],[39,1],[41,1]] },
    // 3
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[35,1],[43,1]] },
    // 4
    { hint: "This island of 6 needs more cells, and this is its only way out.",
      set: [[0,2]] },
    // 5
    { hint: "This island of 6 needs more cells, and this is its only way out.",
      set: [[7,2]] },
    // 6
    { hint: "This island of 6 needs more cells, and this is its only way out.",
      set: [[14,2]] },
    // 7
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[45,2]] },
    // 8
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[38,1],[44,1]] },
    // 9
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[3,1]] },
    // 10
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[15,1]] },
    // 11
    { hint: "This island of 6 needs more cells, and this is its only way out.",
      set: [[21,2]] },
    // 12
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[48,1]] },
    // 13
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[34,1]] },
    // 14
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[18,1]] },
    // 15
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[24,1]] },
    // 16
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[32,1]] },
    // 17
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[26,2]] },
    // 18
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[19,1],[27,1]] },
    // 19
    { hint: "This island of 4 needs more cells, and this is its only way out.",
      set: [[30,2]] },
    // 20
    { hint: "No island can reach these cells. They must be sea.",
      set: [[17,1],[20,1]] },
    // 21
    { hint: "The sea may not fill a 2×2 block. The last cell must be island.",
      set: [[23,2]] },
    // 22
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[22,1]] },
    // 23
    { hint: "This island of 6 needs more cells, and this is its only way out.",
      set: [[28,2]] },
    // 24
    { hint: "This island of 6 is complete. The cells around it are sea.",
      set: [[29,1]] },
    // 25
    { hint: "This island of 4 needs more cells, and this is its only way out.",
      set: [[37,2]] },
    // 26
    { hint: "This island of 4 is complete. The cells around it are sea.",
      set: [[36,1]] },
    // 27
    { hint: "Suppose F1 is an island cell.\nThen F2, E1 and G2 are sea cells, since this island of 2 is complete. The cells around it are sea.\nNow a rule is broken at F2, G2, F3 and G3: The sea may not fill a 2×2 block. The last cell must be island. So F1 is a sea cell.",
      set: [[5,1]] },
    // 28
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[13,2]] },
    // 29
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
