// Kohi Gyunyu, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kohi-gyunyu', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia29oaS1neXVueXUiLCJkIjp7Im4iOjgsImciOiIwMDAwMjIxMjIwMDAwMDAwMDEwMDMwMDMwMDAwMDAwMDMwMDAxMzMwMDAwMDAwMDEyMDAwMTEyMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[3,1]] },
    // 2
    { hint: "Lines never cross.",
      set: [[7,2]] },
    // 3
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[4,1]] },
    // 4
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[5,1]] },
    // 5
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[6,1]] },
    // 6
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[9,1]] },
    // 7
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[11,1]] },
    // 8
    { hint: "A white or black circle must join a group with a grey circle.",
      set: [[16,1]] },
    // 9
    { hint: "Suppose A5–E5 is a cross.\nNow the group at E3–E5 is closed, but its white and black circles are not equal in number. So A5–E5 is a line.",
      set: [[10,1]] },
    // 10
    { hint: "Suppose E3–E5 is a line.\nNow the group at E3–E5 has two grey circles. So E3–E5 is a cross.",
      set: [[8,2]] },
    // 11
    { hint: "Suppose E1–E3 is a cross.\nNow the group at E7–F7 is closed, but its white and black circles are not equal in number. So E1–E3 is a line.",
      set: [[1,1]] },
    // 12
    { hint: "Suppose E5–F5 is a line.\nNow the group at E3–E5 has two grey circles. So E5–F5 is a cross.",
      set: [[12,2]] },
    // 13
    { hint: "Suppose E5–E7 is a cross.\nNow the group at E3–E5 is closed, but its white and black circles are not equal in number. So E5–E7 is a line.",
      set: [[13,1]] },
    // 14
    { hint: "Suppose F5–G5 is a line.\nNow the group at B3–E3 has two grey circles. So F5–G5 is a cross.",
      set: [[14,2]] },
    // 15
    { hint: "Suppose F1–F5 is a cross.\nThen E1–F1 is a line, since a white or black circle must join a group with a grey circle.\nNow the group at H1–H3 is closed, but its white and black circles are not equal in number. So F1–F5 is a line.",
      set: [[2,1]] },
    // 16
    { hint: "Suppose E1–F1 is a line.\nNow the group at H1–H3 has two grey circles. So E1–F1 is a cross.",
      set: [[0,2]] },
    // 17
    { hint: "Suppose F5–F7 is a cross.\nNow the group at A2–A5 is closed, but its white and black circles are not equal in number. So F5–F7 is a line.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
