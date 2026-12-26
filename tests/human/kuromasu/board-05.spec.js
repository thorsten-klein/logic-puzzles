// Kuromasu, board 05 (size 11), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuromasu', 5, {
  size: 11,
  id: 'eyJ2IjoxLCJnIjoia3Vyb21hc3UiLCJkIjp7Im4iOjExLCJnIjoiMDAwMDMwMDAwMDUwMDA4MDA4MDAwMDgwMDAwMDAwMDAwMDAwMDA0MDAwNDAwYjAwMDA2NzAwMDAwMDkwMDAwMDAwMDAwMGMwMDAwMDA5MDAwMDAwMGQwMDAwMDkwNTIwMDAwMDAwMDAwMDAwNTAwMDA1MDA0MDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[83,1]] },
    // 2
    { hint: "Shaded cells may not touch by a side.",
      set: [[72,2]] },
    // 3
    { hint: "Shaded cells may not touch by a side.",
      set: [[82,2]] },
    // 4
    { hint: "Shaded cells may not touch by a side.",
      set: [[84,2]] },
    // 5
    { hint: "This 13 can not see enough cells in the other directions. These cells must be white.",
      set: [[74,2],[63,2],[52,2],[41,2],[30,2],[19,2]] },
    // 6
    { hint: "This 13 can not see enough cells in the other directions. These cells must be white.",
      set: [[96,2],[107,2]] },
    // 7
    { hint: "This 13 can not see enough cells in the other directions. These cells must be white.",
      set: [[86,2]] },
    // 8
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[105,1]] },
    // 9
    { hint: "Shaded cells may not touch by a side.",
      set: [[104,2]] },
    // 10
    { hint: "Shaded cells may not touch by a side.",
      set: [[106,2]] },
    // 11
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[92,1]] },
    // 12
    { hint: "Shaded cells may not touch by a side.",
      set: [[81,2]] },
    // 13
    { hint: "Shaded cells may not touch by a side.",
      set: [[103,2]] },
    // 14
    { hint: "This 9 can not see enough cells in the other directions. These cells must be white.",
      set: [[80,2],[69,2]] },
    // 15
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[95,1]] },
    // 16
    { hint: "Suppose D10 is a white cell.\nNow the 5 at D11 sees too many cells. So D10 is a shaded cell.",
      set: [[102,1]] },
    // 17
    { hint: "Shaded cells may not touch by a side.",
      set: [[101,2]] },
    // 18
    { hint: "This 9 can not see enough cells in the other directions. These cells must be white.",
      set: [[47,2],[36,2]] },
    // 19
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[114,2]] },
    // 20
    { hint: "Suppose B6 is a shaded cell.\nThen C5, E5 and F5 are white cells, since this 11 can not see enough cells in the other directions. These cells must be white.\nNow the 6 at G5 sees too many cells. So B6 is a white cell.",
      set: [[56,2]] },
    // 21
    { hint: "Suppose B7 is a shaded cell.\nThen C5, E5 and F5 are white cells, since this 11 can not see enough cells in the other directions. These cells must be white.\nNow the 6 at G5 sees too many cells. So B7 is a white cell.",
      set: [[67,2]] },
    // 22
    { hint: "Suppose F7 is a shaded cell.\nThen E6, E5, E4, E3 and E2 are white cells, since this 12 can not see enough cells in the other directions. These cells must be white.\nNow the 3 at E1 sees too many cells. So F7 is a white cell.",
      set: [[71,2]] },
    // 23
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[60,1]] },
    // 24
    { hint: "Shaded cells may not touch by a side.",
      set: [[49,2]] },
    // 25
    { hint: "Shaded cells may not touch by a side.",
      set: [[59,2]] },
    // 26
    { hint: "Shaded cells may not touch by a side.",
      set: [[61,2]] },
    // 27
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[39,1]] },
    // 28
    { hint: "Shaded cells may not touch by a side.",
      set: [[28,2]] },
    // 29
    { hint: "Shaded cells may not touch by a side.",
      set: [[40,2]] },
    // 30
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[16,2]] },
    // 31
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[48,1]] },
    // 32
    { hint: "Shaded cells may not touch by a side.",
      set: [[37,2]] },
    // 33
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[27,1]] },
    // 34
    { hint: "Shaded cells may not touch by a side.",
      set: [[26,2]] },
    // 35
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[33,2]] },
    // 36
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[35,1]] },
    // 37
    { hint: "Shaded cells may not touch by a side.",
      set: [[24,2]] },
    // 38
    { hint: "Shaded cells may not touch by a side.",
      set: [[34,2]] },
    // 39
    { hint: "Shaded cells may not touch by a side.",
      set: [[46,2]] },
    // 40
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[78,2]] },
    // 41
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[53,1]] },
    // 42
    { hint: "Shaded cells may not touch by a side.",
      set: [[54,2]] },
    // 43
    { hint: "Shaded cells may not touch by a side.",
      set: [[64,2]] },
    // 44
    { hint: "This 12 can not see enough cells in the other directions. These cells must be white.",
      set: [[68,2]] },
    // 45
    { hint: "This 12 can not see enough cells in the other directions. These cells must be white.",
      set: [[73,2],[75,2]] },
    // 46
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[115,1]] },
    // 47
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[112,2],[111,2],[110,2]] },
    // 48
    { hint: "This 4 can not see enough cells in the other directions. These cells must be white.",
      set: [[117,2],[118,2],[119,2]] },
    // 49
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[120,1]] },
    // 50
    { hint: "Shaded cells may not touch by a side.",
      set: [[109,2]] },
    // 51
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[97,1]] },
    // 52
    { hint: "Shaded cells may not touch by a side.",
      set: [[98,2]] },
    // 53
    { hint: "Suppose E2 is a white cell.\nNow the 3 at E1 sees too many cells. So E2 is a shaded cell.",
      set: [[15,1]] },
    // 54
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[25,2]] },
    // 55
    { hint: "This 8 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[3,1]] },
    // 56
    { hint: "Shaded cells may not touch by a side.",
      set: [[2,2]] },
    // 57
    { hint: "This 3 can not see enough cells in the other directions. These cells must be white.",
      set: [[5,2],[6,2]] },
    // 58
    { hint: "This 3 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[7,1]] },
    // 59
    { hint: "Shaded cells may not touch by a side.",
      set: [[8,2]] },
    // 60
    { hint: "Shaded cells may not touch by a side.",
      set: [[18,2]] },
    // 61
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[21,2],[32,2]] },
    // 62
    { hint: "This 8 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[13,1]] },
    // 63
    { hint: "Shaded cells may not touch by a side.",
      set: [[12,2]] },
    // 64
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[20,2]] },
    // 65
    { hint: "This 9 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[57,1]] },
    // 66
    { hint: "This 13 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[87,1]] },
    // 67
    { hint: "Shaded cells may not touch by a side.",
      set: [[76,2]] },
    // 68
    { hint: "This 12 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[66,1]] },
    // 69
    { hint: "Shaded cells may not touch by a side.",
      set: [[55,2]] },
    // 70
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[23,2]] },
    // 71
    { hint: "This 9 can not see enough cells in the other directions. These cells must be white.",
      set: [[88,2],[99,2]] },
    // 72
    { hint: "This 9 can not see enough cells in the other directions. These cells must be white.",
      set: [[79,2]] },
    // 73
    { hint: "This 9 can not see enough cells in the other directions. These cells must be white.",
      set: [[90,2]] },
    // 74
    { hint: "This 9 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[89,1]] },
    // 75
    { hint: "Shaded cells may not touch by a side.",
      set: [[100,2]] },
    // 76
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[1,2]] },
    // 77
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[44,2]] },
    // 78
    { hint: "This 8 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[11,1]] },
    // 79
    { hint: "Shaded cells may not touch by a side.",
      set: [[0,2]] },
    // 80
    { hint: "Suppose J3 is a white cell.\nNow the 4 at J4 sees too many cells. So J3 is a shaded cell.",
      set: [[31,1]] },
    // 81
    { hint: "This 4 can not see enough cells in the other directions. These cells must be white.",
      set: [[43,2]] },
    // 82
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[65,1]] },
    // 83
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[9,1]] },
    // 84
    { hint: "Suppose H6 is a white cell.\nNow the 7 at H5 sees too many cells. So H6 is a shaded cell.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
