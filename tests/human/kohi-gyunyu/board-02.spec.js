// Kohi Gyunyu, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kohi-gyunyu', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia29oaS1neXVueXUiLCJkIjp7Im4iOjYsImciOiIyMDMwMTIwMDAwMDAwMDIwMDAzMTAwMDMwMDAwMDAxMDAwMDAifX0',
  steps: [
    // 1
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[2,1]] },
    // 2
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[4,1]] },
    // 3
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[3,1]] },
    // 4
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[6,1]] },
    // 5
    { hint: "Suppose A1–A4 is a cross.\nThen A1–C1 is a line, since a white or black circle must join a group with a grey circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–A4 must be a line.",
      set: [[1,1]] },
    // 6
    { hint: "Suppose A1–C1 is a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1–C1 must be a cross.",
      set: [[0,2]] },
    // 7
    { hint: "Suppose B4–F4 is a cross.\nThen A4–B4 is a line, since a white or black circle must join a group with a grey circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4–F4 must be a line.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
