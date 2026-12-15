// Creek, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('creek', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY3JlZWsiLCJkIjp7InIiOjYsImMiOjYsImciOiIuLi4uLjAuLjIuMC4uLi4xMS4uMTAwLjIzLjIuLi4uLjEuMC4uMS4uMS4wMS4xLi4xIn19',
  steps: [
    // 1
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[4,2],[5,2]] },
    // 2
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[2,2],[3,2],[8,2],[9,2]] },
    // 3
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[11,2],[17,2]] },
    // 4
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[12,2],[18,2]] },
    // 5
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[23,2],[29,2]] },
    // 6
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[16,1],[22,1]] },
    // 7
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[10,2]] },
    // 8
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[21,2],[27,2],[28,2]] },
    // 9
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[14,1],[15,1],[20,1]] },
    // 10
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[7,2],[13,2]] },
    // 11
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[6,1]] },
    // 12
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[19,2]] },
    // 13
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[30,2]] },
    // 14
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[31,1]] },
    // 15
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[25,2],[26,2],[32,2]] },
    // 16
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[33,1]] },
    // 17
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[35,1]] },
    // 18
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[34,2]] },
    // 19
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[24,2]] },
    // 20
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
