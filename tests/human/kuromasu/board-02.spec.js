// Kuromasu, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuromasu', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia3Vyb21hc3UiLCJkIjp7Im4iOjcsImciOiIwNTAwMDAwMDAwNTUwMDAwMDAwMDAwMDAwMDA1MDAwMDAwMDgwMGEwMDAwNjQwMDQwIn19',
  steps: [
    // 1
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[36,2]] },
    // 2
    { hint: "This 10 can not see enough cells in the other directions. These cells must be white.",
      set: [[31,2],[24,2]] },
    // 3
    { hint: "Suppose D3 is a white cell.\nNow the 5 at D2 sees too many cells. So D3 is a shaded cell.",
      set: [[17,1]] },
    // 4
    { hint: "Shaded cells may not touch by a side.",
      set: [[16,2]] },
    // 5
    { hint: "Shaded cells may not touch by a side.",
      set: [[18,2]] },
    // 6
    { hint: "This 10 can not see enough cells in the other directions. These cells must be white.",
      set: [[45,2]] },
    // 7
    { hint: "This 10 can not see enough cells in the other directions. These cells must be white.",
      set: [[37,2]] },
    // 8
    { hint: "This 10 can not see enough cells in the other directions. These cells must be white.",
      set: [[39,2],[40,2],[41,2]] },
    // 9
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[30,1]] },
    // 10
    { hint: "Shaded cells may not touch by a side.",
      set: [[23,2]] },
    // 11
    { hint: "Shaded cells may not touch by a side.",
      set: [[29,2]] },
    // 12
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[42,1]] },
    // 13
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[28,2]] },
    // 14
    { hint: "This 8 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[21,1]] },
    // 15
    { hint: "Shaded cells may not touch by a side.",
      set: [[14,2]] },
    // 16
    { hint: "Shaded cells may not touch by a side.",
      set: [[22,2]] },
    // 17
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[15,1]] },
    // 18
    { hint: "Shaded cells may not touch by a side.",
      set: [[8,2]] },
    // 19
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[2,2],[3,2]] },
    // 20
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[46,1]] },
    // 21
    { hint: "This 4 can not see enough cells in the other directions. These cells must be white.",
      set: [[33,2]] },
    // 22
    { hint: "Suppose A2 is a shaded cell.\nNow A1 and A3 can no longer connect. So A2 is a white cell.",
      set: [[7,2]] },
    // 23
    { hint: "Suppose C2 is a white cell.\nNow the 5 at D2 sees too many cells. So C2 is a shaded cell.",
      set: [[9,1]] },
    // 24
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[12,2],[13,2]] },
    // 25
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[4,1]] },
    // 26
    { hint: "Shaded cells may not touch by a side.",
      set: [[5,2]] },
    // 27
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[0,2]] },
    // 28
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[25,1]] },
    // 29
    { hint: "Shaded cells may not touch by a side.",
      set: [[26,2]] },
    // 30
    { hint: "Shaded cells may not touch by a side.",
      set: [[32,2]] },
    // 31
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[19,1]] },
    // 32
    { hint: "Shaded cells may not touch by a side.",
      set: [[20,2]] },
    // 33
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[48,1]] },
    // 34
    { hint: "Suppose G5 is a white cell.\nNow the 5 at G4 sees too many cells. So G5 is a shaded cell.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
