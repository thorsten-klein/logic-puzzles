// Canal View, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('canal-view', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY2FuYWwtdmlldyIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4uNC4uLi4uLi4uLjkuLi4yLjYuLi4uLi4uLi4uLi42Li4uLi4uLjEyLi4uNi4uLi4uLi4uLi42My4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[3,1]] },
    // 2
    { hint: "This 9 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[20,1]] },
    // 3
    { hint: "This 9 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[11,1],[10,1]] },
    // 4
    { hint: "This 9 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[13,1]] },
    // 5
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[30,1],[29,1],[28,1]] },
    // 6
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[21,2]] },
    // 7
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[26,1],[34,1]] },
    // 8
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[54,1],[53,1],[52,1],[51,1]] },
    // 9
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[57,1],[58,1]] },
    // 10
    { hint: "Suppose C7 is a shaded cell.\nThen B7 and D8 are white cells, since a 2×2 block may not be fully shaded.\nThen A7 is a shaded cell, since this 3 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a white cell.",
      set: [[50,2]] },
    // 11
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[19,1]] },
    // 12
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[27,2]] },
    // 13
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[23,1],[15,1],[7,1]] },
    // 14
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[47,1]] },
    // 15
    { hint: "This 1 already sees enough shaded cells this way. The next cell must be white.",
      set: [[38,2]] },
    // 16
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[63,1]] },
    // 17
    { hint: "Suppose G6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a shaded cell.",
      set: [[46,1]] },
    // 18
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[45,2]] },
    // 19
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[36,1]] },
    // 20
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[37,2]] },
    // 21
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[43,1]] },
    // 22
    { hint: "Suppose G8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G8 must be a shaded cell.",
      set: [[62,1]] },
    // 23
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[61,2]] },
    // 24
    { hint: "Suppose B3 is a white cell.\nThen C6 is a shaded cell, since this 6 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen D5 is a white cell, since a 2×2 block may not be fully shaded.\nThen E8 is a white cell, since this 6 already sees enough shaded cells this way. The next cell must be white.\nThen B6 is a white cell, since this 6 already sees enough shaded cells this way. The next cell must be white.\nThen A5 is a shaded cell, since this 2 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[17,1]] },
    // 25
    { hint: "This 6 already sees enough shaded cells this way. The next cell must be white.",
      set: [[42,2]] },
    // 26
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[60,1]] },
    // 27
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[59,2]] },
    // 28
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[48,1]] },
    // 29
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[33,1]] },
    // 30
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[25,2]] },
    // 31
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[35,1]] },
    // 32
    { hint: "Suppose B7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a shaded cell.",
      set: [[49,1]] },
    // 33
    { hint: "Suppose B2 is a white cell.\nThen E1 is a shaded cell, since this 9 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen G2 is a shaded cell, since this 9 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen G1 and G3 are white cells, since a 2×2 block may not be fully shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[9,1]] },
    // 34
    { hint: "Suppose A5 is a shaded cell.\nThen A4 is a white cell, since this 2 already sees enough shaded cells this way. The next cell must be white.\nThen A2 is a shaded cell, since this 2 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen A1 is a white cell, since this 2 already sees enough shaded cells this way. The next cell must be white.\nThen E1 is a shaded cell, since this 4 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen G2 is a white cell, since this 9 already sees enough shaded cells this way. The next cell must be white.\nThen B6 is a white cell, since this 2 already sees enough shaded cells this way. The next cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[32,2]] },
    // 35
    { hint: "This 2 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[41,1]] },
    // 36
    { hint: "Suppose E1 is a white cell.\nThen B1 and A1 are shaded cells, since this 4 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen A2 is a white cell, since a 2×2 block may not be fully shaded.\nThen G2 is a shaded cell, since this 9 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen G1 and G3 are white cells, since a 2×2 block may not be fully shaded.\nThen A4 is a shaded cell, since this 2 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 37
    { hint: "Suppose G2 is a shaded cell.\nThen G1 and G3 are white cells, since a 2×2 block may not be fully shaded.\nNow a rule is broken.\nThat is not possible, so G2 must be a white cell.",
      set: [[14,2]] },
    // 38
    { hint: "This 9 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[8,1]] },
    // 39
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[0,2]] },
    // 40
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[24,2]] },
    // 41
    { hint: "Suppose B1 is a shaded cell.\nThen F1 is a white cell, since this 4 already sees enough shaded cells this way. The next cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 42
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[5,1]] },
    // 43
    { hint: "This 4 already sees enough shaded cells this way. The next cell must be white.",
      set: [[6,2]] },
    // 44
    { hint: "Suppose G3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a shaded cell.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
