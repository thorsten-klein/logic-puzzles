// Kuromasu, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuromasu', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia3Vyb21hc3UiLCJkIjp7Im4iOjgsImciOiIwMDAwMDUwMDYwNTAwMDA1MDAwMDAwMDAwMDAwMDAwMDAwNjAwNTA4MDAwMDAwMDAwNTYwNzAwMDA4MDAwMDQwIn19',
  steps: [
    // 1
    { hint: "Suppose B5 is a shaded cell.\nThen C8, D8, E8 and F8 are white cells, since this 8 can not see enough cells in the other directions. These cells must be white.\nNow the 4 at G8 sees too many cells. So B5 is a white cell.",
      set: [[33,2]] },
    // 2
    { hint: "Suppose C8 is a shaded cell.\nThen B6, B4, B3 and B2 are white cells, since this 8 can not see enough cells in the other directions. These cells must be white.\nNow the 5 at B7 sees too many cells. So C8 is a white cell.",
      set: [[58,2]] },
    // 3
    { hint: "Suppose D8 is a shaded cell.\nThen B6, B4 and B3 are white cells, since this 8 can not see enough cells in the other directions. These cells must be white.\nNow the 5 at B7 sees too many cells. So D8 is a white cell.",
      set: [[59,2]] },
    // 4
    { hint: "Suppose G7 is a shaded cell.\nThen F8 and E8 are white cells, since this 4 can not see enough cells in the other directions. These cells must be white.\nNow the 4 at G8 sees too many cells. So G7 is a white cell.",
      set: [[54,2]] },
    // 5
    { hint: "Suppose E8 is a shaded cell.\nThen B6 and B4 are white cells, since this 8 can not see enough cells in the other directions. These cells must be white.\nNow the 5 at B7 sees too many cells. So E8 is a white cell.",
      set: [[60,2]] },
    // 6
    { hint: "Suppose F8 is a white cell.\nNow the 4 at G8 sees too many cells. So F8 is a shaded cell.",
      set: [[61,1]] },
    // 7
    { hint: "Shaded cells may not touch by a side.",
      set: [[53,2]] },
    // 8
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[41,2]] },
    // 9
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[25,1]] },
    // 10
    { hint: "Shaded cells may not touch by a side.",
      set: [[17,2]] },
    // 11
    { hint: "Shaded cells may not touch by a side.",
      set: [[24,2]] },
    // 12
    { hint: "Shaded cells may not touch by a side.",
      set: [[26,2]] },
    // 13
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[48,1]] },
    // 14
    { hint: "Shaded cells may not touch by a side.",
      set: [[40,2]] },
    // 15
    { hint: "Shaded cells may not touch by a side.",
      set: [[56,2]] },
    // 16
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[51,1]] },
    // 17
    { hint: "Shaded cells may not touch by a side.",
      set: [[43,2]] },
    // 18
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[42,2]] },
    // 19
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[18,1]] },
    // 20
    { hint: "Shaded cells may not touch by a side.",
      set: [[19,2]] },
    // 21
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[11,2]] },
    // 22
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[32,1]] },
    // 23
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[9,2]] },
    // 24
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[35,1]] },
    // 25
    { hint: "Shaded cells may not touch by a side.",
      set: [[27,2]] },
    // 26
    { hint: "Shaded cells may not touch by a side.",
      set: [[36,2]] },
    // 27
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[31,2]] },
    // 28
    { hint: "This 7 can not see enough cells in the other directions. These cells must be white.",
      set: [[44,2]] },
    // 29
    { hint: "This 4 can not see enough cells in the other directions. These cells must be white.",
      set: [[46,2]] },
    // 30
    { hint: "Suppose A3 is a shaded cell.\nNow A1 and A4 can no longer connect. So A3 is a white cell.",
      set: [[16,2]] },
    // 31
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[0,1]] },
    // 32
    { hint: "Shaded cells may not touch by a side.",
      set: [[1,2]] },
    // 33
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[12,1]] },
    // 34
    { hint: "Shaded cells may not touch by a side.",
      set: [[4,2]] },
    // 35
    { hint: "Shaded cells may not touch by a side.",
      set: [[13,2]] },
    // 36
    { hint: "Shaded cells may not touch by a side.",
      set: [[20,2]] },
    // 37
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[2,2]] },
    // 38
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[23,2]] },
    // 39
    { hint: "Suppose D1 is a white cell.\nNow the 5 at F1 sees too many cells. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 40
    { hint: "Suppose G2 is a white cell.\nNow the 5 at H2 sees too many cells. So G2 is a shaded cell.",
      set: [[14,1]] },
    // 41
    { hint: "Shaded cells may not touch by a side.",
      set: [[6,2]] },
    // 42
    { hint: "Shaded cells may not touch by a side.",
      set: [[22,2]] },
    // 43
    { hint: "Suppose E4 is a white cell.\nNow the 7 at E7 sees too many cells. So E4 is a shaded cell.",
      set: [[28,1]] },
    // 44
    { hint: "Shaded cells may not touch by a side.",
      set: [[29,2]] },
    // 45
    { hint: "This 7 can not see enough cells in the other directions. These cells must be white.",
      set: [[55,2]] },
    // 46
    { hint: "Suppose F3 is a white cell.\nNow the 5 at F1 sees too many cells. So F3 is a shaded cell.",
      set: [[21,1]] },
    // 47
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[7,2]] },
    // 48
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[47,1]] },
    // 49
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[38,2]] },
    // 50
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[45,1]] },
    // 51
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[30,1]] },
    // 52
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
