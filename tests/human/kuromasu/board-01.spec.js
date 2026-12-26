// Kuromasu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuromasu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia3Vyb21hc3UiLCJkIjp7Im4iOjUsImciOiIwMDAwNTAwMDAyMDUwMDAwMDAwNjA4MDAwIn19',
  steps: [
    // 1
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[14,1]] },
    // 2
    { hint: "Shaded cells may not touch by a side.",
      set: [[13,2]] },
    // 3
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[3,2],[2,2],[1,2]] },
    // 4
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[0,1]] },
    // 5
    { hint: "Shaded cells may not touch by a side.",
      set: [[5,2]] },
    // 6
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[8,1]] },
    // 7
    { hint: "Shaded cells may not touch by a side.",
      set: [[7,2]] },
    // 8
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[24,2]] },
    // 9
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[18,2],[17,2],[16,2],[15,2]] },
    // 10
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[6,2]] },
    // 11
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[10,1]] },
    // 12
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[12,1]] },
    // 13
    { hint: "This 8 can not see enough cells in the other directions. These cells must be white.",
      set: [[22,2],[23,2]] },
    // 14
    { hint: "This 8 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
