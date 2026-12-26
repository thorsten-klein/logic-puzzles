// Nurikabe, board 06 (size 7, Special rule: no five sea cells in a row (2×2 sea is fine)), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurikabe', 6, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVyaWthYmUiLCJkIjp7Im4iOjcsImciOiIwMDAwMTAwMDMwMDAwMDAwMDAxMDAwMDIwMDAzMDAwMjAwMDIwMDAwMDAwMDAyMDAyIiwibCI6MX19',
  steps: [
    // 1
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[11,1],[3,1],[5,1]] },
    // 2
    { hint: "This island of 1 is complete. The cells around it are sea.",
      set: [[25,1],[17,1],[19,1]] },
    // 3
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[24,1]] },
    // 4
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[30,1]] },
    // 5
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[38,1]] },
    // 6
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[32,2]] },
    // 7
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[39,1],[33,1]] },
    // 8
    { hint: "No island can reach these cells. They must be sea.",
      set: [[6,1],[12,1],[21,1],[29,1],[37,1],[40,1],[43,1]] },
    // 9
    { hint: "Five sea cells in a row are not allowed. The last cell must be island.",
      set: [[26,2]] },
    // 10
    { hint: "Five sea cells in a row are not allowed. The last cell must be island.",
      set: [[36,2]] },
    // 11
    { hint: "Five sea cells in a row are not allowed. The last cell must be island.",
      set: [[41,2]] },
    // 12
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[28,1],[42,1]] },
    // 13
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[34,1],[47,1]] },
    // 14
    { hint: "This island of 3 needs more cells, and this is its only way out.",
      set: [[20,2]] },
    // 15
    { hint: "This island of 3 is complete. The cells around it are sea.",
      set: [[13,1]] },
    // 16
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[10,1]] },
    // 17
    { hint: "Five sea cells in a row are not allowed. The last cell must be island.",
      set: [[9,2]] },
    // 18
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[44,1]] },
    // 19
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[46,2]] },
    // 20
    { hint: "This cell touches two numbered islands. It must be sea to keep them apart.",
      set: [[16,1]] },
    // 21
    { hint: "This island of 2 needs more cells, and this is its only way out.",
      set: [[22,2]] },
    // 22
    { hint: "This island of 2 is complete. The cells around it are sea.",
      set: [[15,1]] },
    // 23
    { hint: "This part of the sea must connect to the rest, and this is its only way out.",
      set: [[14,1]] },
    // 24
    { hint: "No island can reach these cells. They must be sea.",
      set: [[0,1]] },
    // 25
    { hint: "Five sea cells in a row are not allowed. The last cell must be island.",
      set: [[7,2]] },
    // 26
    { hint: "This island of 3 is complete. The cells around it are sea.",
      set: [[1,1],[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
