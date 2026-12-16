// Kohi Gyunyu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kohi-gyunyu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia29oaS1neXVueXUiLCJkIjp7Im4iOjUsImciOiIwMTAwMzEwMDMwMDAwMDIxMjAyMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[0,1]] },
    // 2
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[1,1]] },
    // 3
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[3,1]] },
    // 4
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[5,1]] },
    // 5
    { hint: "Suppose A2–D2 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–D2 must be a line.",
      set: [[2,1]] },
    // 6
    { hint: "Suppose D2–D4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2–D4 must be a line.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
