// SquarO, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('squaro', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJvIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMjIzMzEwLjIxLjMzMzMzMiJ9fQ',
  steps: [
    // 1
    { hint: "A 0 means all four corner dots are white.",
      set: [[6,2],[7,2],[11,2],[12,2]] },
    // 2
    { hint: "This 2 needs every open corner dot black.",
      set: [[1,1],[2,1]] },
    // 3
    { hint: "This 3 needs every open corner dot black.",
      set: [[3,1],[8,1]] },
    // 4
    { hint: "This 3 needs every open corner dot black.",
      set: [[13,1],[17,1],[18,1]] },
    // 5
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[9,2],[14,2]] },
    // 6
    { hint: "This 3 needs every open corner dot black.",
      set: [[4,1]] },
    // 7
    { hint: "This 3 needs every open corner dot black.",
      set: [[19,1]] },
    // 8
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[23,2],[24,2]] },
    // 9
    { hint: "This 3 needs every open corner dot black.",
      set: [[22,1]] },
    // 10
    { hint: "A black dot here leads to a dead end, so this cell is a white dot.",
      set: [[10,2]] },
    // 11
    { hint: "This 1 needs every open corner dot black.",
      set: [[5,1]] },
    // 12
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[0,2]] },
    // 13
    { hint: "A white dot here leads to a dead end, so it needs a black dot.",
      set: [[15,1]] },
    // 14
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[16,2]] },
    // 15
    { hint: "This 3 needs every open corner dot black.",
      set: [[20,1],[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
