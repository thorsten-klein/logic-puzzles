// Canal View, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('canal-view', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiY2FuYWwtdmlldyIsImQiOnsiciI6MTAsImMiOjEwLCJnIjoiLi4uLi4uLjkuLi4uLi4uLjYuLi4uMzguLi4uLi4uLi4uLi4uNS4uLi4uLjguLi4uLi4uLi4uLjcxLi4uLi40Li4uLi41LjUuLi40Li4uLjkuLi4uLi4uZC4xLi4yMTIuMi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[15,1]] },
    // 2
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[23,1],[24,1],[25,1]] },
    // 3
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[14,2]] },
    // 4
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[6,1]] },
    // 5
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[26,1]] },
    // 6
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[17,1],[18,1],[19,1]] },
    // 7
    { hint: "This 9 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[69,1],[59,1],[49,1],[39,1],[29,1]] },
    // 8
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[28,2]] },
    // 9
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[32,1]] },
    // 10
    { hint: "This 9 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[78,1],[77,1]] },
    // 11
    { hint: "This 13 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[67,1],[57,1],[47,1]] },
    // 12
    { hint: "This 1 already sees enough shaded cells this way. The next cell must be white.",
      set: [[46,2]] },
    // 13
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[35,1]] },
    // 14
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[34,2]] },
    // 15
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[37,1],[38,1]] },
    // 16
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[48,2]] },
    // 17
    { hint: "This 1 already sees enough shaded cells this way. The next cell must be white.",
      set: [[66,2]] },
    // 18
    { hint: "This 1 already sees enough shaded cells this way. The next cell must be white.",
      set: [[58,2]] },
    // 19
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[88,1],[98,1]] },
    // 20
    { hint: "This 13 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[86,1],[85,1],[84,1],[83,1]] },
    // 21
    { hint: "This 1 already sees enough shaded cells this way. The next cell must be white.",
      set: [[99,2]] },
    // 22
    { hint: "This 1 already sees enough shaded cells this way. The next cell must be white.",
      set: [[73,2]] },
    // 23
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[33,1]] },
    // 24
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[60,1]] },
    // 25
    { hint: "This 2 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[95,1]] },
    // 26
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[76,2]] },
    // 27
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[64,1],[54,1]] },
    // 28
    { hint: "This 9 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[9,1]] },
    // 29
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[8,2]] },
    // 30
    { hint: "This 9 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[27,1]] },
    // 31
    { hint: "This 9 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[5,1]] },
    // 32
    { hint: "This 9 already sees enough shaded cells this way. The next cell must be white.",
      set: [[4,2]] },
    // 33
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[97,2]] },
    // 34
    { hint: "This 13 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[82,1]] },
    // 35
    { hint: "This 13 already sees enough shaded cells this way. The next cell must be white.",
      set: [[81,2]] },
    // 36
    { hint: "Suppose A9 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A9 must be a white cell.",
      set: [[80,2]] },
    // 37
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[50,1],[40,1]] },
    // 38
    { hint: "Suppose A10 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A10 must be a white cell.",
      set: [[90,2]] },
    // 39
    { hint: "Suppose C8 is a white cell.\nThen A4 is a shaded cell, since this 5 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen B10 is a shaded cell, since this 2 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C8 must be a shaded cell.",
      set: [[72,1]] },
    // 40
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[91,2]] },
    // 41
    { hint: "Suppose C2 is a white cell.\nThen C5 and C6 are shaded cells, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow a rule is broken.\nThat is not possible, so C2 must be a shaded cell.",
      set: [[12,1]] },
    // 42
    { hint: "Suppose C1 is a shaded cell.\nThen C5 is a white cell, since this 8 already sees enough shaded cells this way. The next cell must be white.\nThen D2 and D1 are shaded cells, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow a rule is broken at C1, D1, C2 and D2: A 2×2 block may not be fully shaded.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 43
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[42,1]] },
    // 44
    { hint: "This 8 already sees enough shaded cells this way. The next cell must be white.",
      set: [[52,2]] },
    // 45
    { hint: "This 7 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[45,1]] },
    // 46
    { hint: "Suppose B2 is a white cell.\nThen B4 and B5 are shaded cells, since this 3 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen A4 is a white cell, since a 2×2 block may not be fully shaded.\nNow a rule is broken at B4, C4, B5 and C5: A 2×2 block may not be fully shaded.\nThat is not possible, so B2 must be a shaded cell.",
      set: [[11,1]] },
    // 47
    { hint: "Suppose B6 is a shaded cell.\nThen B5 and B7 are white cells, since a 2×2 block may not be fully shaded.\nThen D2 is a shaded cell, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen D6 is a shaded cell, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen D7 is a white cell, since a 2×2 block may not be fully shaded.\nThen D1 is a shaded cell, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen E5 is a shaded cell, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen F7 is a white cell, since this 7 already sees enough shaded cells this way. The next cell must be white.\nNow a rule is broken.\nThat is not possible, so B6 must be a white cell.",
      set: [[51,2]] },
    // 48
    { hint: "Suppose D7 is a shaded cell.\nThen D6 is a white cell, since a 2×2 block may not be fully shaded.\nThen D2 is a shaded cell, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen B5 is a shaded cell, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen B4 is a white cell, since a 2×2 block may not be fully shaded.\nThen B1 is a shaded cell, since this 3 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen A3 is a shaded cell, since this 3 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen E5 is a shaded cell, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen D1 is a white cell, since this 8 already sees enough shaded cells this way. The next cell must be white.\nThen F7 is a shaded cell, since this 7 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen F8 is a white cell, since this 7 already sees enough shaded cells this way. The next cell must be white.\nNow a rule is broken.\nThat is not possible, so D7 must be a white cell.",
      set: [[63,2]] },
    // 49
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[61,1]] },
    // 50
    { hint: "Suppose E5 is a white cell.\nThen D2 and D1 are shaded cells, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen D6 is a shaded cell, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen B5 is a shaded cell, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen B4 is a white cell, since a 2×2 block may not be fully shaded.\nThen B1 is a shaded cell, since this 3 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen A3 is a shaded cell, since this 3 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen F7 is a white cell, since this 7 already sees enough shaded cells this way. The next cell must be white.\nThen F8 is a shaded cell, since this 4 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[44,1]] },
    // 51
    { hint: "This 4 already sees enough shaded cells this way. The next cell must be white.",
      set: [[75,2]] },
    // 52
    { hint: "Suppose B8 is a white cell.\nThen A4 and A3 are shaded cells, since this 5 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen A2 is a white cell, since this 5 already sees enough shaded cells this way. The next cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B8 must be a shaded cell.",
      set: [[71,1]] },
    // 53
    { hint: "This 5 already sees enough shaded cells this way. The next cell must be white.",
      set: [[30,2]] },
    // 54
    { hint: "Suppose B5 is a white cell.\nThen D2 and D1 are shaded cells, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen D6 is a shaded cell, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen F7 is a white cell, since this 7 already sees enough shaded cells this way. The next cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[41,1]] },
    // 55
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[31,2]] },
    // 56
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[1,1]] },
    // 57
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[20,1]] },
    // 58
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[10,1]] },
    // 59
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[0,2]] },
    // 60
    { hint: "Suppose D2 is a white cell.\nThen D6 is a shaded cell, since this 8 can not see enough shaded cells in the other directions. These cells must be shaded.\nThen F7 is a white cell, since this 7 already sees enough shaded cells this way. The next cell must be white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[13,1]] },
    // 61
    { hint: "This 8 already sees enough shaded cells this way. The next cell must be white.",
      set: [[3,2]] },
    // 62
    { hint: "This 8 already sees enough shaded cells this way. The next cell must be white.",
      set: [[53,2]] },
    // 63
    { hint: "This 7 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[65,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
