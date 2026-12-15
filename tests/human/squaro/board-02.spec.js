// SquarO, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('squaro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMzMzLjQzNC4uMS4yLjIwLi4xMS4uLjAxMS4wLi4yMzIwMC40In19',
  steps: [
    // 1
    { hint: "This 4 needs every open corner dot black.",
      set: [[4,1],[5,1],[11,1],[12,1]] },
    // 2
    { hint: "This 4 needs every open corner dot black.",
      set: [[7,1],[8,1],[14,1],[15,1]] },
    // 3
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[10,2],[17,2],[18,2]] },
    // 4
    { hint: "This 3 needs every open corner dot black.",
      set: [[2,1],[3,1],[9,1]] },
    // 5
    { hint: "This 3 already has 3 black dots. The other corners are white.",
      set: [[1,2]] },
    // 6
    { hint: "This 3 needs every open corner dot black.",
      set: [[0,1]] },
    // 7
    { hint: "A 0 means all four corner dots are white.",
      set: [[16,2],[23,2],[24,2]] },
    // 8
    { hint: "This 2 needs every open corner dot black.",
      set: [[22,1]] },
    // 9
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[21,2],[28,2],[29,2]] },
    // 10
    { hint: "A 0 means all four corner dots are white.",
      set: [[25,2],[26,2],[32,2],[33,2]] },
    // 11
    { hint: "A 0 means all four corner dots are white.",
      set: [[30,2],[31,2],[37,2],[38,2]] },
    // 12
    { hint: "A 0 means all four corner dots are white.",
      set: [[44,2],[45,2]] },
    // 13
    { hint: "This 2 needs every open corner dot black.",
      set: [[36,1],[43,1]] },
    // 14
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[35,2]] },
    // 15
    { hint: "This 3 needs every open corner dot black.",
      set: [[42,1]] },
    // 16
    { hint: "A 0 means all four corner dots are white.",
      set: [[39,2],[46,2]] },
    // 17
    { hint: "This 4 needs every open corner dot black.",
      set: [[40,1],[41,1],[47,1],[48,1]] },
    // 18
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[34,2]] },
    // 19
    { hint: "This 1 needs every open corner dot black.",
      set: [[27,1]] },
    // 20
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[19,2],[20,2]] },
    // 21
    { hint: "This 2 needs every open corner dot black.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
