// Kohi Gyunyu, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kohi-gyunyu', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia29oaS1neXVueXUiLCJkIjp7Im4iOjcsImciOiIwMzAwMjAwMDAwMDAwMjAwMDMwMjAwMTAwMDAwMDAwMTAwMDAwMTAwMDMwMjAzMDEwIn19',
  steps: [
    // 1
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[0,1]] },
    // 2
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[2,1]] },
    // 3
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[3,1]] },
    // 4
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[1,1]] },
    // 5
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[6,1]] },
    // 6
    { hint: "Lines never cross.",
      set: [[5,2]] },
    // 7
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[4,1]] },
    // 8
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[7,1]] },
    // 9
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
