// Kohi Gyunyu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kohi-gyunyu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia29oaS1neXVueXUiLCJkIjp7Im4iOjcsImciOiIwMDAxMDAxMDExMDAzMDIwMDAwMDAwMzAyMDAzMjAwMTAyMDAwMDAwMDAzMDAxMjAyIn19',
  steps: [
    // 1
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[0,1]] },
    // 2
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[6,1]] },
    // 3
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[11,1]] },
    // 4
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[5,1]] },
    // 5
    { hint: "Lines never cross.",
      set: [[8,2]] },
    // 6
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[7,1]] },
    // 7
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[13,1]] },
    // 8
    { hint: "Suppose G1–G4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1–G4 must be a line.",
      set: [[1,1]] },
    // 9
    { hint: "Suppose G4–G7 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4–G7 must be a line.",
      set: [[9,1]] },
    // 10
    { hint: "Suppose A5–A7 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5–A7 must be a line.",
      set: [[10,1]] },
    // 11
    { hint: "Suppose A7–D7 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7–D7 must be a line.",
      set: [[12,1]] },
    // 12
    { hint: "Suppose B2–B4 is a cross.\nThen B2–C2 is a line, since a white or black circle must join a group with a grey circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–B4 must be a line.",
      set: [[3,1]] },
    // 13
    { hint: "Suppose C2–F2 is a cross.\nThen B2–C2 is a line, since a white or black circle must join a group with a grey circle.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2–F2 must be a line.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
