// Canal View, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('canal-view', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY2FuYWwtdmlldyIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii42Li4uLi4uLi4uLi4uOC4wLi4uLi4uLi40Li4uNTA3Li4uLi4uLi4uLi4uLjEuLi4uLi4zLi4uLi4uLi4uLi4yLi4uMTMuLjQuLi4uLi4uOCJ9fQ',
  steps: [
    // 1
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[23,1]] },
    // 2
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[13,1]] },
    // 3
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[7,2]] },
    // 4
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[15,2]] },
    // 5
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[32,1]] },
    // 6
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[12,1]] },
    // 7
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[17,2]] },
    // 8
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[24,1]] },
    // 9
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[33,2]] },
    // 10
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[21,2]] },
    // 11
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[39,2]] },
    // 12
    { hint: "This 7 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[22,1]] },
    // 13
    { hint: "This 7 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[40,1],[49,1],[58,1]] },
    // 14
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[73,1],[74,1]] },
    // 15
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[71,1]] },
    // 16
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[79,1],[78,1]] },
    // 17
    { hint: "Suppose I1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I1 must be a white cell.",
      set: [[8,2]] },
    // 18
    { hint: "Suppose A8 is a shaded cell.\nThen B7 is a white cell, since this 2 already sees enough shaded cells this way. The next cell must be white.\nThen C8 is a white cell, since this 2 already sees enough shaded cells this way. The next cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a white cell.",
      set: [[63,2]] },
    // 19
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[75,1],[76,1]] },
    // 20
    { hint: "This 4 already sees enough shaded cells this way. The next cell must be white.",
      set: [[77,2]] },
    // 21
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[62,1],[53,1],[44,1],[35,1],[26,1]] },
    // 22
    { hint: "This 4 already sees enough shaded cells this way. The next cell must be white.",
      set: [[34,2]] },
    // 23
    { hint: "Suppose E8 is a shaded cell.\nThen D8 is a white cell, since a 2×2 block may not be fully shaded.\nNow a rule is broken.\nThat is not possible, so E8 must be a white cell.",
      set: [[67,2]] },
    // 24
    { hint: "This 7 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[4,1]] },
    // 25
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[3,2]] },
    // 26
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[10,1],[19,1],[28,1],[37,1]] },
    // 27
    { hint: "This 1 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[59,1]] },
    // 28
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[50,2]] },
    // 29
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[11,1]] },
    // 30
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[20,2]] },
    // 31
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[38,1],[47,1],[56,1]] },
    // 32
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[46,2]] },
    // 33
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[0,1]] },
    // 34
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[2,1]] },
    // 35
    { hint: "Suppose C8 is a shaded cell.\nThen D8 is a white cell, since a 2×2 block may not be fully shaded.\nNow a rule is broken.\nThat is not possible, so C8 must be a white cell.",
      set: [[65,2]] },
    // 36
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[27,1]] },
    // 37
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[18,2]] },
    // 38
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[36,2]] },
    // 39
    { hint: "This 1 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[54,1]] },
    // 40
    { hint: "This 2 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[55,1]] },
    // 41
    { hint: "Suppose D7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a shaded cell.",
      set: [[57,1]] },
    // 42
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[48,2]] },
    // 43
    { hint: "Suppose D8 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a shaded cell.",
      set: [[66,1]] },
    // 44
    { hint: "Suppose A2 is a white cell.\nThen F1 is a shaded cell, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen F5 is a shaded cell, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[9,1]] },
    // 45
    { hint: "Suppose G6 is a white cell.\nThen H7 is a shaded cell, since this 3 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen H8 is a white cell, since a 2×2 block may not be fully shaded.\nThen H5 is a shaded cell, since this 3 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow a rule is broken.\nThat is not possible, so G6 must be a shaded cell.",
      set: [[51,1]] },
    // 46
    { hint: "Suppose G7 is a shaded cell.\nThen G5 is a white cell, since this 3 already sees enough shaded cells this way. The next cell must be white.\nThen H8 is a white cell, since this 3 already sees enough shaded cells this way. The next cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a white cell.",
      set: [[60,2]] },
    // 47
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[70,1]] },
    // 48
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[61,2]] },
    // 49
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[43,1]] },
    // 50
    { hint: "Suppose G5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a shaded cell.",
      set: [[42,1]] },
    // 51
    { hint: "Suppose F1 is a shaded cell.\nThen F5 is a white cell, since this 8 already sees enough shaded cells this way. The next cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 52
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
