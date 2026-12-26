// Canal View, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('canal-view', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY2FuYWwtdmlldyIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjQuLi4uLi4uLi4uLi4uLjUuMy4zLi4uLi4uLi4uLi4uLi42Mi4uLi4uZC4uLjEyLjcuLi4uMzQuLi4uLi4uLi4uLi4uLi4uLi4wLi4uNS4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[8,1]] },
    // 2
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[26,1]] },
    // 3
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[16,1]] },
    // 4
    { hint: "This 2 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[44,1]] },
    // 5
    { hint: "This 13 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[32,1],[23,1]] },
    // 6
    { hint: "This 13 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[50,1]] },
    // 7
    { hint: "This 13 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[40,1],[39,1],[38,1]] },
    // 8
    { hint: "This 13 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[42,1]] },
    // 9
    { hint: "This 1 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[36,1]] },
    // 10
    { hint: "This 1 already sees enough shaded cells this way. The next cell must be white.",
      set: [[27,2]] },
    // 11
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[1,1],[2,1]] },
    // 12
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[55,1],[56,1]] },
    // 13
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[64,2]] },
    // 14
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[72,2]] },
    // 15
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[57,1]] },
    // 16
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[74,2]] },
    // 17
    { hint: "Suppose H1 is a white cell.\nNow B1 and I1 can no longer connect. So H1 is a shaded cell.",
      set: [[7,1]] },
    // 18
    { hint: "Suppose H3 is a white cell.\nNow B1 and I3 can no longer connect. So H3 is a shaded cell.",
      set: [[25,1]] },
    // 19
    { hint: "Suppose B5 is a white cell.\nNow B1 and A5 can no longer connect. So B5 is a shaded cell.",
      set: [[37,1]] },
    // 20
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[28,2]] },
    // 21
    { hint: "This 2 already sees enough shaded cells this way. The next cell must be white.",
      set: [[47,2]] },
    // 22
    { hint: "Suppose H5 is a white cell.\nNow B1 and I5 can no longer connect. So H5 is a shaded cell.",
      set: [[43,1]] },
    // 23
    { hint: "Suppose A8 is a shaded cell.\nNow B1 and A8 can no longer connect. So A8 is a white cell.",
      set: [[63,2]] },
    // 24
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[58,1]] },
    // 25
    { hint: "This 4 already sees enough shaded cells this way. The next cell must be white.",
      set: [[59,2]] },
    // 26
    { hint: "This 13 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[14,1],[5,1]] },
    // 27
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[76,1]] },
    // 28
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[78,1],[79,1]] },
    // 29
    { hint: "Suppose E2 is a white cell.\nThen G3 and G4 are shaded cells, since this 5 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow a rule is broken at F3, G3, F4 and G4: A 2×2 block may not be fully shaded. So E2 is a shaded cell.",
      set: [[13,1]] },
    // 30
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[4,2]] },
    // 31
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[22,2]] },
    // 32
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[9,1]] },
    // 33
    { hint: "Suppose B2 is a white cell.\nNow B1 and A2 can no longer connect. So B2 is a shaded cell.",
      set: [[10,1]] },
    // 34
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[11,2]] },
    // 35
    { hint: "Suppose D1 is a white cell.\nNow B1 and F1 can no longer connect. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 36
    { hint: "This 4 already sees enough shaded cells this way. The next cell must be white.",
      set: [[18,2]] },
    // 37
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[20,1]] },
    // 38
    { hint: "This 3 already sees enough shaded cells this way. The next cell must be white.",
      set: [[21,2]] },
    // 39
    { hint: "This 7 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[49,1]] },
    // 40
    { hint: "Suppose D2 is a white cell.\nNow B1 and F1 can no longer connect. So D2 is a shaded cell.",
      set: [[12,1]] },
    // 41
    { hint: "Suppose C4 is a white cell.\nNow B1 and C3 can no longer connect. So C4 is a shaded cell.",
      set: [[29,1]] },
    // 42
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[30,2]] },
    // 43
    { hint: "This 7 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[66,1]] },
    // 44
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[65,2]] },
    // 45
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[67,2]] },
    // 46
    { hint: "This 7 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[51,1]] },
    // 47
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[52,2]] },
    // 48
    { hint: "This 6 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[33,1]] },
    // 49
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[24,2]] },
    // 50
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[6,1]] },
    // 51
    { hint: "This 6 already sees enough shaded cells this way. The next cell must be white.",
      set: [[31,2]] },
    // 52
    { hint: "This 7 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[75,1]] },
    // 53
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[62,1],[71,1]] },
    // 54
    { hint: "This 3 already sees enough shaded cells this way. The next cell must be white.",
      set: [[80,2]] },
    // 55
    { hint: "This 5 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[68,1]] },
    // 56
    { hint: "Suppose G7 is a white cell.\nNow B1 and I7 can no longer connect. So G7 is a shaded cell.",
      set: [[60,1]] },
    // 57
    { hint: "Suppose G8 is a white cell.\nNow B1 and F8 can no longer connect. So G8 is a shaded cell.",
      set: [[69,1]] },
    // 58
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[70,2]] },
    // 59
    { hint: "Suppose H7 is a white cell.\nNow B1 and I7 can no longer connect. So H7 is a shaded cell.",
      set: [[61,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
