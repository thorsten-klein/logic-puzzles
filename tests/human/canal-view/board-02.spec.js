// Canal View, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('canal-view', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2FuYWwtdmlldyIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4wLi4yLi4uLi4uLjAuLi4uMC4uLi4uLi4uNi40Li4uNC4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[7,2]] },
    // 2
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[0,2]] },
    // 3
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[2,2]] },
    // 4
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[6,2]] },
    // 5
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[18,2]] },
    // 6
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[13,2]] },
    // 7
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[11,2]] },
    // 8
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[23,2]] },
    // 9
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[16,2]] },
    // 10
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[20,1],[14,1],[8,1]] },
    // 11
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[25,1],[24,1]] },
    // 12
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[27,1]] },
    // 13
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[22,1]] },
    // 14
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[34,1]] },
    // 15
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[29,1]] },
    // 16
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[31,1]] },
    // 17
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[30,2]] },
    // 18
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[33,1],[35,1]] },
    // 19
    { hint: "Suppose F1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 20
    { hint: "This 2 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[10,1]] },
    // 21
    { hint: "This 2 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[3,1]] },
    // 22
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
    // 23
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[15,2]] },
    // 24
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 25
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
