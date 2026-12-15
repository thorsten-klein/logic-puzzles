// Creek, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('creek', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY3JlZWsiLCJkIjp7InIiOjksImMiOjksImciOiIuLi4uLi4yLi4uMi4zMjEyLi4uMS4uLjAwLjEyLi4uMC4wLjEwMi4uMC4yMi4uLi4uLjEuLi4uNDIuMC4uLi4yLi4uMS4uMC4uMzIwLi4uLi4xLjEuLjIxLi4uMC4uLi4xLi4xIn19',
  steps: [
    // 1
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[5,1],[6,1]] },
    // 2
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[0,1],[9,1]] },
    // 3
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[11,2],[12,2],[20,2],[21,2]] },
    // 4
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[1,1],[2,1],[10,1]] },
    // 5
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[3,1]] },
    // 6
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[4,2],[13,2]] },
    // 7
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[14,1]] },
    // 8
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[22,2]] },
    // 9
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[15,2],[23,2],[24,2]] },
    // 10
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[16,1],[25,1]] },
    // 11
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[18,2],[19,2],[27,2],[28,2]] },
    // 12
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[29,2],[30,2]] },
    // 13
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[32,2],[33,2]] },
    // 14
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[31,1]] },
    // 15
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[34,1]] },
    // 16
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[36,2]] },
    // 17
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[37,1],[38,1]] },
    // 18
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[39,1]] },
    // 19
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[45,1]] },
    // 20
    { hint: "This 4 needs every open cell around it shaded.",
      set: [[40,1],[41,1],[49,1],[50,1]] },
    // 21
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[42,2],[51,2]] },
    // 22
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[43,2],[44,2],[52,2],[53,2]] },
    // 23
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[54,2],[63,2]] },
    // 24
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[58,2],[59,2],[67,2],[68,2]] },
    // 25
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[57,1],[66,1]] },
    // 26
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[65,2],[74,2],[75,2]] },
    // 27
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[56,1]] },
    // 28
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[47,2],[48,2]] },
    // 29
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[72,2],[73,2]] },
    // 30
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[64,1]] },
    // 31
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[80,1]] },
    // 32
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[46,2]] },
    // 33
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[55,2]] },
    // 34
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[76,2]] },
    // 35
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[8,1]] },
    // 36
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[17,2]] },
    // 37
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[7,1]] },
    // 38
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[26,2]] },
    // 39
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[35,2]] },
    // 40
    { hint: "A white cell here leads to a dead end, so it needs a shaded cell.",
      set: [[77,1]] },
    // 41
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[78,2]] },
    // 42
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[69,1]] },
    // 43
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[70,2],[79,2]] },
    // 44
    { hint: "A shaded cell here leads to a dead end, so this cell is a white cell.",
      set: [[60,2]] },
    // 45
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[61,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
