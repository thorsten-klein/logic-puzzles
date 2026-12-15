// Kuromasu, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuromasu', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia3Vyb21hc3UiLCJkIjp7Im4iOjgsImciOiIwMDAwMDAwMDAwODA3MDAwMDAwMDAwMDkwMDAwMDA1MDYzMDgwMjAwMDkwMDAwMDAwMDAwMDAwMDAzMDAwMDQwIn19',
  steps: [
    // 1
    { hint: "This 9 can not see enough cells in the other directions. These cells must be white.",
      set: [[22,2]] },
    // 2
    { hint: "This 3 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[25,1]] },
    // 3
    { hint: "Shaded cells may not touch by a side.",
      set: [[17,2]] },
    // 4
    { hint: "Shaded cells may not touch by a side.",
      set: [[24,2]] },
    // 5
    { hint: "Shaded cells may not touch by a side.",
      set: [[26,2]] },
    // 6
    { hint: "This 3 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[49,1]] },
    // 7
    { hint: "Shaded cells may not touch by a side.",
      set: [[48,2]] },
    // 8
    { hint: "Shaded cells may not touch by a side.",
      set: [[50,2]] },
    // 9
    { hint: "This 3 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[34,1]] },
    // 10
    { hint: "Shaded cells may not touch by a side.",
      set: [[42,2]] },
    // 11
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[11,2]] },
    // 12
    { hint: "This 9 can not see enough cells in the other directions. These cells must be white.",
      set: [[40,2]] },
    // 13
    { hint: "This 9 can not see enough cells in the other directions. These cells must be white.",
      set: [[43,2],[44,2],[45,2],[46,2],[47,2]] },
    // 14
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[29,1]] },
    // 15
    { hint: "Shaded cells may not touch by a side.",
      set: [[21,2]] },
    // 16
    { hint: "Shaded cells may not touch by a side.",
      set: [[28,2]] },
    // 17
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[53,1]] },
    // 18
    { hint: "Shaded cells may not touch by a side.",
      set: [[52,2]] },
    // 19
    { hint: "Shaded cells may not touch by a side.",
      set: [[54,2]] },
    // 20
    { hint: "Shaded cells may not touch by a side.",
      set: [[61,2]] },
    // 21
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[36,1]] },
    // 22
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[27,2],[19,2],[3,2]] },
    // 23
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[51,2],[59,2]] },
    // 24
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[38,1]] },
    // 25
    { hint: "Shaded cells may not touch by a side.",
      set: [[39,2]] },
    // 26
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[14,2],[6,2]] },
    // 27
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[31,2]] },
    // 28
    { hint: "This 3 can not see enough cells in the other directions. These cells must be white.",
      set: [[58,2]] },
    // 29
    { hint: "This 3 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[56,1]] },
    // 30
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[16,2]] },
    // 31
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[8,1]] },
    // 32
    { hint: "Shaded cells may not touch by a side.",
      set: [[0,2]] },
    // 33
    { hint: "Shaded cells may not touch by a side.",
      set: [[9,2]] },
    // 34
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[13,2]] },
    // 35
    { hint: "This 3 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[60,1]] },
    // 36
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[63,1]] },
    // 37
    { hint: "Shaded cells may not touch by a side.",
      set: [[55,2]] },
    // 38
    { hint: "Suppose E3 is a white cell.\nNow a rule is broken.\nThat is not possible, so E3 must be a shaded cell.",
      set: [[20,1]] },
    // 39
    { hint: "This 9 can not see enough cells in the other directions. These cells must be white.",
      set: [[15,2],[7,2]] },
    // 40
    { hint: "This 7 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[4,1]] },
    // 41
    { hint: "Shaded cells may not touch by a side.",
      set: [[5,2]] },
    // 42
    { hint: "Suppose C3 is a white cell.\nNow a rule is broken.\nThat is not possible, so C3 must be a shaded cell.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
