// Canal View, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('canal-view', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2FuYWwtdmlldyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjIuLjIuLi4uLi4uMy4uLi4zLi4uLi41LjMifX0',
  steps: [
    // 1
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[17,1]] },
    // 2
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[12,1]] },
    // 3
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[19,1],[14,1]] },
    // 4
    { hint: "Suppose C2 is a white cell.\nThen B5 and A5 are shaded cells, since this 5 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen D5 is a shaded cell, since this 5 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen E2 is a white cell, since this 3 already sees enough shaded cells this way. The next cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[7,1]] },
    // 5
    { hint: "Suppose A2 is a white cell.\nThen B1 and C1 are shaded cells, since this 2 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen B2 is a white cell, since a 2×2 block may not be fully shaded.\nThen D2 is a white cell, since this 2 already sees enough shaded cells this way. The next cell must be white.\nThen E1 is a white cell, since this 2 already sees enough shaded cells this way. The next cell must be white.\nThen D3 is a shaded cell, since this 3 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen D4 is a white cell, since a 2×2 block may not be fully shaded.\nThen A3 is a white cell, since this 3 already sees enough shaded cells this way. The next cell must be white.\nThen B5 is a shaded cell, since this 3 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen A4 is a shaded cell, since this 3 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen A5 is a white cell, since this 5 already sees enough shaded cells this way. The next cell must be white.\nThen D5 is a white cell, since this 5 already sees enough shaded cells this way. The next cell must be white.\nThen E2 is a shaded cell, since this 3 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[5,1]] },
    // 6
    { hint: "Suppose B2 is a white cell.\nThen D3 is a shaded cell, since this 3 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen D2 and D4 are white cells, since a 2×2 block may not be fully shaded.\nThen C1 is a shaded cell, since this 2 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen A3 is a white cell, since this 3 already sees enough shaded cells this way. The next cell must be white.\nThen B1 is a shaded cell, since this 2 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow a rule is broken.\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
    // 7
    { hint: "Suppose B1 is a shaded cell.\nThen C1 is a white cell, since a 2×2 block may not be fully shaded.\nThen A3 is a white cell, since this 2 already sees enough shaded cells this way. The next cell must be white.\nThen D2 is a shaded cell, since this 2 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen D3 is a white cell, since a 2×2 block may not be fully shaded.\nThen E1 is a shaded cell, since this 2 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen B5 is a shaded cell, since this 5 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 8
    { hint: "This 2 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[10,1]] },
    // 9
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[15,2]] },
    // 10
    { hint: "This 3 already sees enough shaded cells this way. The next cell must be white.",
      set: [[13,2]] },
    // 11
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[18,1]] },
    // 12
    { hint: "This 3 already sees enough shaded cells this way. The next cell must be white.",
      set: [[21,2]] },
    // 13
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[2,1]] },
    // 14
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[23,1]] },
    // 15
    { hint: "This 3 already sees enough shaded cells this way. The next cell must be white.",
      set: [[9,2]] },
    // 16
    { hint: "Suppose A5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[20,2]] },
    // 17
    { hint: "Suppose E1 is a shaded cell.\nThen D2 is a white cell, since this 2 already sees enough shaded cells this way. The next cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 18
    { hint: "This 2 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
