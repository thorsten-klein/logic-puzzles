// Kuromasu, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuromasu', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia3Vyb21hc3UiLCJkIjp7Im4iOjcsImciOiIzMDAwMDA0MGIwMDAwMDAwMDcwMDAwMDAwMDAwMDAwMDAwMDIwNzBiMDAwMDAwMDUwIn19',
  steps: [
    // 1
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[15,2],[22,2],[29,2]] },
    // 2
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[9,2],[10,2],[11,2]] },
    // 3
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[32,2],[25,2],[18,2]] },
    // 4
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[38,2]] },
    // 5
    { hint: "Suppose B6 is a white cell.\nNow a rule is broken.\nThat is not possible, so B6 must be a shaded cell.",
      set: [[36,1]] },
    // 6
    { hint: "Shaded cells may not touch by a side.",
      set: [[43,2]] },
    // 7
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[1,2]] },
    // 8
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[7,2]] },
    // 9
    { hint: "This 3 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[14,1]] },
    // 10
    { hint: "Shaded cells may not touch by a side.",
      set: [[21,2]] },
    // 11
    { hint: "This 3 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[2,1]] },
    // 12
    { hint: "Shaded cells may not touch by a side.",
      set: [[3,2]] },
    // 13
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[12,2],[13,2]] },
    // 14
    { hint: "This 7 can not see enough cells in the other directions. These cells must be white.",
      set: [[30,2]] },
    // 15
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[4,2]] },
    // 16
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[46,2]] },
    // 17
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[40,2],[41,2]] },
    // 18
    { hint: "Suppose F1 is a white cell.\nNow a rule is broken.\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 19
    { hint: "This 4 can not see enough cells in the other directions. These cells must be white.",
      set: [[20,2],[27,2]] },
    // 20
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[34,1]] },
    // 21
    { hint: "Shaded cells may not touch by a side.",
      set: [[33,2]] },
    // 22
    { hint: "Suppose A5 is a white cell.\nNow a rule is broken.\nThat is not possible, so A5 must be a shaded cell.",
      set: [[28,1]] },
    // 23
    { hint: "This 2 can not see enough cells in the other directions. These cells must be white.",
      set: [[42,2]] },
    // 24
    { hint: "Suppose D4 is a shaded cell.\nThen C4 and D5 are white cells, since shaded cells may not touch by a side.\nThen C3 is a white cell, since this 7 can not see enough cells in the other directions. These cells must be white.\nThen F3 is a white cell, since this 7 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so D4 must be a white cell.",
      set: [[24,2]] },
    // 25
    { hint: "Suppose D5 is a white cell.\nThen D7 is a shaded cell, since this 7 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen C7 is a white cell, since shaded cells may not touch by a side.\nThen C3 is a shaded cell, since this 7 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen C4 is a white cell, since shaded cells may not touch by a side.\nThen F3 is a shaded cell, since this 7 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen F4 is a white cell, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so D5 must be a shaded cell.",
      set: [[31,1]] },
    // 26
    { hint: "Suppose C3 is a shaded cell.\nThen C4 is a white cell, since shaded cells may not touch by a side.\nThen F3 is a white cell, since this 7 can not see enough cells in the other directions. These cells must be white.\nThen C7 is a shaded cell, since this 7 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen D7 is a white cell, since shaded cells may not touch by a side.\nThen F4 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen G7 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[16,2]] },
    // 27
    { hint: "This 7 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[19,1]] },
    // 28
    { hint: "Shaded cells may not touch by a side.",
      set: [[26,2]] },
    // 29
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[45,1]] },
    // 30
    { hint: "Shaded cells may not touch by a side.",
      set: [[44,2]] },
    // 31
    { hint: "This 7 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[23,1]] },
    // 32
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
