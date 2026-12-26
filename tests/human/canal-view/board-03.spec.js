// Canal View, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('canal-view', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY2FuYWwtdmlldyIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4yLi4uLi40Li4uLi4yLjQuMy4uLi4uLi4uLi40Li4uLjQuLi4uLi4uMzMuLi4uLi4uLi4uYS4uLi4uLjMuMy4ifX0',
  steps: [
    // 1
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[6,1],[5,1],[4,1],[3,1]] },
    // 2
    { hint: "This 4 already sees enough shaded cells this way. The next cell must be white.",
      set: [[2,2]] },
    // 3
    { hint: "This 2 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[9,1]] },
    // 4
    { hint: "This 2 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[0,1]] },
    // 5
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[23,1],[31,1],[39,1]] },
    // 6
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[34,1],[35,1]] },
    // 7
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[49,1],[57,1]] },
    // 8
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[40,1]] },
    // 9
    { hint: "This 10 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[45,1],[37,1]] },
    // 10
    { hint: "This 10 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[52,1],[51,1],[50,1]] },
    // 11
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[58,2]] },
    // 12
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[54,1]] },
    // 13
    { hint: "Suppose A2 is a white cell.\nNow A1 and D1 can no longer connect. So A2 is a shaded cell.",
      set: [[8,1]] },
    // 14
    { hint: "Suppose F8 is a shaded cell.\nNow A1 and F8 can no longer connect. So F8 is a white cell.",
      set: [[61,2]] },
    // 15
    { hint: "This 10 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[29,1]] },
    // 16
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[44,1]] },
    // 17
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[36,2]] },
    // 18
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[43,2]] },
    // 19
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[25,1]] },
    // 20
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[32,1]] },
    // 21
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[26,1]] },
    // 22
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[27,2]] },
    // 23
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[20,1]] },
    // 24
    { hint: "This 3 already sees enough shaded cells this way. The next cell must be white.",
      set: [[18,2]] },
    // 25
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[16,1]] },
    // 26
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[59,1]] },
    // 27
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[46,1]] },
    // 28
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[38,2]] },
    // 29
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[63,1]] },
    // 30
    { hint: "Suppose A4 is a white cell.\nNow A1 and B4 can no longer connect. So A4 is a shaded cell.",
      set: [[24,1]] },
    // 31
    { hint: "Suppose H7 is a white cell.\nNow A1 and H8 can no longer connect. So H7 is a shaded cell.",
      set: [[55,1]] },
    // 32
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[47,2]] },
    // 33
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[14,1]] },
    // 34
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[21,2]] },
    // 35
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[12,2]] },
    // 36
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[30,1]] },
    // 37
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[22,2]] },
    // 38
    { hint: "This 10 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[48,1]] },
    // 39
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[56,2]] },
    // 40
    { hint: "Suppose C2 is a white cell.\nNow A1 and D1 can no longer connect. So C2 is a shaded cell.",
      set: [[10,1]] },
    // 41
    { hint: "Suppose D2 is a white cell.\nNow A1 and D1 can no longer connect. So D2 is a shaded cell.",
      set: [[11,1]] },
    // 42
    { hint: "Suppose D3 is a white cell.\nNow A1 and E3 can no longer connect. So D3 is a shaded cell.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
