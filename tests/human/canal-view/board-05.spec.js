// Canal View, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('canal-view', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiY2FuYWwtdmlldyIsImQiOnsiciI6MTAsImMiOjEwLCJnIjoiLi4uLi4uLjguLi4uLi4uLi4uLi4uLi5iLi4uLi4uMjMuLi44LjMzMy4uLi43Li4uLi4uNS4uLi4uNS4uLi4uLjYuLi4uLi4yLjIuLi4uLi4uLi4uNS4uLjguNC4wLi4uMy4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[6,1],[5,1],[4,1],[3,1]] },
    // 2
    { hint: "This 11 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[24,1],[25,1]] },
    // 3
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[45,1]] },
    // 4
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[27,1]] },
    // 5
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[52,1],[53,1]] },
    // 6
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[78,1],[68,1],[58,1]] },
    // 7
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[87,1],[86,1]] },
    // 8
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[80,1],[70,1],[60,1]] },
    // 9
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[82,2]] },
    // 10
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[85,1]] },
    // 11
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[91,2]] },
    // 12
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[50,1]] },
    // 13
    { hint: "This 4 already sees enough shaded cells this way. The next cell must be white.",
      set: [[40,2]] },
    // 14
    { hint: "This 2 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[20,1],[10,1]] },
    // 15
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[0,2]] },
    // 16
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[93,2]] },
    // 17
    { hint: "Suppose B7 is a white cell.\nNow D1 and A6 can no longer connect. So B7 is a shaded cell.",
      set: [[61,1]] },
    // 18
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[81,2]] },
    // 19
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[72,2]] },
    // 20
    { hint: "Suppose C7 is a white cell.\nNow D1 and A6 can no longer connect. So C7 is a shaded cell.",
      set: [[62,1]] },
    // 21
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[63,2]] },
    // 22
    { hint: "This 11 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[26,1]] },
    // 23
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[65,1],[66,1],[67,1]] },
    // 24
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[77,2]] },
    // 25
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[56,1]] },
    // 26
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[55,2]] },
    // 27
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[15,1]] },
    // 28
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[14,2]] },
    // 29
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[16,2]] },
    // 30
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[34,1],[33,1],[32,1]] },
    // 31
    { hint: "This 3 already sees enough shaded cells this way. The next cell must be white.",
      set: [[21,2]] },
    // 32
    { hint: "This 11 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[13,1]] },
    // 33
    { hint: "This 11 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[43,1]] },
    // 34
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[42,2]] },
    // 35
    { hint: "This 11 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[28,1]] },
    // 36
    { hint: "This 3 already sees enough shaded cells this way. The next cell must be white.",
      set: [[41,2]] },
    // 37
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[36,1]] },
    // 38
    { hint: "This 7 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[46,1],[47,1]] },
    // 39
    { hint: "This 3 already sees enough shaded cells this way. The next cell must be white.",
      set: [[17,2]] },
    // 40
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[2,1],[1,1]] },
    // 41
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[12,2]] },
    // 42
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[8,1],[9,1]] },
    // 43
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[54,1]] },
    // 44
    { hint: "This 7 already sees enough shaded cells this way. The next cell must be white.",
      set: [[48,2]] },
    // 45
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[18,1]] },
    // 46
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[19,2]] },
    // 47
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[49,1],[59,1]] },
    // 48
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[69,2]] },
    // 49
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[29,1]] },
    // 50
    { hint: "This 11 already sees enough shaded cells this way. The next cell must be white.",
      set: [[22,2]] },
    // 51
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[74,1]] },
    // 52
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[98,1]] },
    // 53
    { hint: "This 8 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[89,1]] },
    // 54
    { hint: "Suppose B2 is a white cell.\nNow B1 and A2 can no longer connect. So B2 is a shaded cell.",
      set: [[11,1]] },
    // 55
    { hint: "Suppose F8 is a white cell.\nNow B1 and E8 can no longer connect. So F8 is a shaded cell.",
      set: [[75,1]] },
    // 56
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[76,2]] },
    // 57
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[83,2]] },
    // 58
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[94,1]] },
    // 59
    { hint: "Suppose F10 is a white cell.\nNow B1 and E10 can no longer connect. So F10 is a shaded cell.",
      set: [[95,1]] },
    // 60
    { hint: "This 3 already sees enough shaded cells this way. The next cell must be white.",
      set: [[97,2]] },
    // 61
    { hint: "Suppose J8 is a white cell.\nNow B1 and J9 can no longer connect. So J8 is a shaded cell.",
      set: [[79,1]] },
    // 62
    { hint: "Suppose J10 is a white cell.\nNow B1 and I10 can no longer connect. So J10 is a shaded cell.",
      set: [[99,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
