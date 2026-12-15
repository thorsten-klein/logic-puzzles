// SquarO, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('squaro', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMTIuMTAuMC4zLjEuMTAyMjAyMy4xLi4wLjIxLjMuMi4uMTIyMy4xMjIyMy4wLjEyMiJ9fQ',
  steps: [
    // 1
    { hint: "A 0 means all four corner dots are white.",
      set: [[4,2],[5,2],[12,2],[13,2]] },
    // 2
    { hint: "A 0 means all four corner dots are white.",
      set: [[6,2],[7,2],[14,2],[15,2]] },
    // 3
    { hint: "A 0 means all four corner dots are white.",
      set: [[22,2],[23,2]] },
    // 4
    { hint: "This 1 needs every open corner dot black.",
      set: [[21,1]] },
    // 5
    { hint: "A 0 means all four corner dots are white.",
      set: [[18,2],[19,2],[26,2],[27,2]] },
    // 6
    { hint: "This 3 needs every open corner dot black.",
      set: [[9,1],[10,1],[17,1]] },
    // 7
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[0,2],[1,2],[8,2]] },
    // 8
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[2,2]] },
    // 9
    { hint: "This 2 needs every open corner dot black.",
      set: [[25,1]] },
    // 10
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[16,2],[24,2]] },
    // 11
    { hint: "This 2 needs every open corner dot black.",
      set: [[20,1],[28,1]] },
    // 12
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[11,2]] },
    // 13
    { hint: "This 1 needs every open corner dot black.",
      set: [[3,1]] },
    // 14
    { hint: "This 3 already has 3 black dots. The other corners are white.",
      set: [[29,2]] },
    // 15
    { hint: "A 0 means all four corner dots are white.",
      set: [[34,2],[35,2]] },
    // 16
    { hint: "This 2 needs every open corner dot black.",
      set: [[42,1],[43,1]] },
    // 17
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[44,2],[51,2],[52,2]] },
    // 18
    { hint: "This 2 needs every open corner dot black.",
      set: [[45,1],[53,1]] },
    // 19
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[37,2],[38,2],[46,2]] },
    // 20
    { hint: "This 2 needs every open corner dot black.",
      set: [[36,1]] },
    // 21
    { hint: "This 1 needs every open corner dot black.",
      set: [[30,1]] },
    // 22
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[31,2]] },
    // 23
    { hint: "This 2 needs every open corner dot black.",
      set: [[39,1],[47,1]] },
    // 24
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[54,2]] },
    // 25
    { hint: "This 2 needs every open corner dot black.",
      set: [[55,1]] },
    // 26
    { hint: "A 0 means all four corner dots are white.",
      set: [[50,2],[58,2],[59,2]] },
    // 27
    { hint: "This 3 needs every open corner dot black.",
      set: [[41,1],[49,1]] },
    // 28
    { hint: "This 2 already has 2 black dots. The other corners are white.",
      set: [[40,2],[48,2]] },
    // 29
    { hint: "This 3 needs every open corner dot black.",
      set: [[32,1],[33,1]] },
    // 30
    { hint: "This 3 needs every open corner dot black.",
      set: [[56,1],[57,1]] },
    // 31
    { hint: "This 1 already has 1 black dot. The other corners are white.",
      set: [[60,2],[61,2]] },
    // 32
    { hint: "This 2 needs every open corner dot black.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
