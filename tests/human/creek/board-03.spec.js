// Creek, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('creek', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY3JlZWsiLCJkIjp7InIiOjgsImMiOjgsImciOiIuLjAuLi4uMC4uLjEuLi4xLjEuMS4zMi4yLi4uLi4zLi4uLjEuMTAuLjEyLjExLjEuMzExLjAwLi4zLjMxLi4uMC4uNC4uMS4uLi4xLi4wLjEifX0',
  steps: [
    // 1
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[1,2],[2,2]] },
    // 2
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[6,2],[7,2]] },
    // 3
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[15,1]] },
    // 4
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[25,2],[26,2],[33,2],[34,2]] },
    // 5
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[18,1],[19,1],[27,1]] },
    // 6
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[39,2],[47,2]] },
    // 7
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[31,1]] },
    // 8
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[23,2]] },
    // 9
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[40,2],[48,2]] },
    // 10
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[32,1]] },
    // 11
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[24,2]] },
    // 12
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[49,2],[56,2],[57,2]] },
    // 13
    { hint: "This 4 needs every open cell around it shaded.",
      set: [[51,1],[52,1],[59,1],[60,1]] },
    // 14
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[58,2]] },
    // 15
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[61,2],[62,2]] },
    // 16
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[63,1]] },
    // 17
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[54,2],[55,2]] },
    // 18
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[22,2]] },
    // 19
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[5,2]] },
    // 20
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[21,1]] },
    // 21
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[35,1]] },
    // 22
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[43,1]] },
    // 23
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[41,2]] },
    // 24
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[42,1]] },
    // 25
    { hint: "This 3 already has 3 shaded cells around it.",
      set: [[50,2]] },
    // 26
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[44,1]] },
    // 27
    { hint: "This 3 already has 3 shaded cells around it.",
      set: [[36,2]] },
    // 28
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[37,2],[45,2]] },
    // 29
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[53,1]] },
    // 30
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[46,2]] },
    // 31
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[38,1]] },
    // 32
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[28,2]] },
    // 33
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[29,1]] },
    // 34
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[30,2]] },
    // 35
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[13,1]] },
    // 36
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[14,2]] },
    // 37
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[4,2]] },
    // 38
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[12,2]] },
    // 39
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[9,1]] },
    // 40
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[10,2]] },
    // 41
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[8,2],[16,2],[17,2]] },
    // 42
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
