// Kohi Gyunyu, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kohi-gyunyu', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia29oaS1neXVueXUiLCJkIjp7Im4iOjgsImciOiIwMDAwMDAwMDAxMDAwMzAyMDAxMDMwMDAwMTAwMDAwMDAwMDAyMDAwMjAzMDAwMTIwMjAwMDMwMTAyMDAzMDEwIn19',
  steps: [
    // 1
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[1,1]] },
    // 2
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[9,1]] },
    // 3
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[4,1]] },
    // 4
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[14,1]] },
    // 5
    { hint: "Lines never cross.",
      set: [[11,2]] },
    // 6
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[10,1]] },
    // 7
    { hint: "Lines never cross.",
      set: [[3,2]] },
    // 8
    { hint: "Lines never cross.",
      set: [[8,2]] },
    // 9
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[7,1]] },
    // 10
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[16,1]] },
    // 11
    { hint: "Suppose B2–F2 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–F2 must be a line.",
      set: [[0,1]] },
    // 12
    { hint: "Suppose F2–H2 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2–H2 must be a line.",
      set: [[2,1]] },
    // 13
    { hint: "Suppose C3–E3 is a cross.\nThen C3–C6 is a line, since a white or black circle must join a group with a grey circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3–E3 must be a line.",
      set: [[5,1]] },
    // 14
    { hint: "Suppose C3–C6 is a line.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3–C6 must be a cross.",
      set: [[6,2]] },
    // 15
    { hint: "Suppose B7–F7 is a cross.\nThen B7–B8 is a line, since a white or black circle must join a group with a grey circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7–F7 must be a line.",
      set: [[12,1]] },
    // 16
    { hint: "Suppose B8–E8 is a cross.\nThen B7–B8 is a line, since a white or black circle must join a group with a grey circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B8–E8 must be a line.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
