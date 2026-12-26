// Kohi Gyunyu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kohi-gyunyu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia29oaS1neXVueXUiLCJkIjp7Im4iOjUsImciOiIzMDIwMjAwMDEwMDAwMDAxMDEwMDIwMDMwIn19',
  steps: [
    // 1
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[2,1]] },
    // 2
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[3,1]] },
    // 3
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[4,1]] },
    // 4
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[5,1]] },
    // 5
    { hint: "Suppose A1–C1 is a cross.\nNow the group at C1–E1 is closed without a grey circle. So A1–C1 is a line.",
      set: [[0,1]] },
    // 6
    { hint: "Suppose A1–A4 is a cross.\nNow the group at A1–C1 is closed, but its white and black circles are not equal in number. So A1–A4 is a line.",
      set: [[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
