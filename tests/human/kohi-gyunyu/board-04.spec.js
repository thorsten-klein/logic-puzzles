// Kohi Gyunyu, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kohi-gyunyu', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia29oaS1neXVueXUiLCJkIjp7Im4iOjcsImciOiIyMDAwMDAwMDAxMDMwMjMwMDMwMDEwMDAwMzAyMDAwMDAwMDEwMDIwMDIwMDAwMTAxIn19',
  steps: [
    // 1
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[0,1]] },
    // 2
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[1,1]] },
    // 3
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[2,1]] },
    // 4
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[6,1]] },
    // 5
    { hint: "Lines never cross.",
      set: [[3,2]] },
    // 6
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[5,1]] },
    // 7
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[12,1]] },
    // 8
    { hint: "Suppose A3–D3 is a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3–D3 must be a cross.",
      set: [[4,2]] },
    // 9
    { hint: "Suppose E4–E7 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4–E7 must be a line.",
      set: [[9,1]] },
    // 10
    { hint: "Lines never cross.",
      set: [[11,2]] },
    // 11
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[7,1]] },
    // 12
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[10,1]] },
    // 13
    { hint: "Suppose E4–G4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4–G4 must be a line.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
