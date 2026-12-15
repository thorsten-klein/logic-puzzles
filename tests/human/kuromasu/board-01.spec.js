// Kuromasu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuromasu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia3Vyb21hc3UiLCJkIjp7Im4iOjUsImciOiIyMDAwNTA2NjAwMDAwMDAwMDAwMDAzMDAwIn19',
  steps: [
    // 1
    { hint: "Suppose E2 is a shaded cell.\nThen D2 and E3 are white cells, since shaded cells may not touch by a side.\nThen D1, C1 and B1 are white cells, since this 5 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so E2 must be a white cell.",
      set: [[9,2]] },
    // 2
    { hint: "Suppose E3 is a shaded cell.\nThen D3 and E4 are white cells, since shaded cells may not touch by a side.\nThen D1, C1 and B1 are white cells, since this 5 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so E3 must be a white cell.",
      set: [[14,2]] },
    // 3
    { hint: "Suppose D2 is a shaded cell.\nThen D1 and D3 are white cells, since shaded cells may not touch by a side.\nThen B3 and B4 are white cells, since this 6 can not see enough cells in the other directions. These cells must be white.\nThen C3 and C4 are white cells, since this 6 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so D2 must be a white cell.",
      set: [[8,2]] },
    // 4
    { hint: "Suppose B3 is a shaded cell.\nThen A3, C3 and B4 are white cells, since shaded cells may not touch by a side.\nThen B1 is a white cell, since this 6 can not see enough cells in the other directions. These cells must be white.\nThen A2 is a shaded cell, since this 2 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen C1 is a shaded cell, since this 2 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen D1 is a white cell, since shaded cells may not touch by a side.\nThen E4 is a white cell, since this 5 can not see enough cells in the other directions. These cells must be white.\nThen E5 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen D5 is a white cell, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so B3 must be a white cell.",
      set: [[11,2]] },
    // 5
    { hint: "Suppose B4 is a white cell.\nNow a rule is broken.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
    // 6
    { hint: "Shaded cells may not touch by a side.",
      set: [[15,2]] },
    // 7
    { hint: "Shaded cells may not touch by a side.",
      set: [[17,2]] },
    // 8
    { hint: "This 3 can not see enough cells in the other directions. These cells must be white.",
      set: [[22,2]] },
    // 9
    { hint: "Suppose C3 is a white cell.\nNow a rule is broken.\nThat is not possible, so C3 must be a shaded cell.",
      set: [[12,1]] },
    // 10
    { hint: "Shaded cells may not touch by a side.",
      set: [[13,2]] },
    // 11
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[2,2]] },
    // 12
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[5,2]] },
    // 13
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[10,1]] },
    // 14
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[1,1]] },
    // 15
    { hint: "Suppose E5 is a shaded cell.\nThen E4 and D5 are white cells, since shaded cells may not touch by a side.\nThen D1 is a white cell, since this 5 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so E5 must be a white cell.",
      set: [[24,2]] },
    // 16
    { hint: "Suppose D5 is a white cell.\nNow a rule is broken.\nThat is not possible, so D5 must be a shaded cell.",
      set: [[23,1]] },
    // 17
    { hint: "Shaded cells may not touch by a side.",
      set: [[18,2]] },
    // 18
    { hint: "This 3 can not see enough cells in the other directions. These cells must be white.",
      set: [[20,2]] },
    // 19
    { hint: "Suppose D1 is a white cell.\nThen E4 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
