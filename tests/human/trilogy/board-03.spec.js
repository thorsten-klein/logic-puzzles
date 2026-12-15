// Trilogy, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trilogy', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidHJpbG9neSIsImQiOnsibiI6NywidiI6IjEwMDAwMzEwMDAwMTAwMDAzMDIwMDAwMzAwMDAwMDAwMDIwMDAwMDAwMDEwMDAwMDMifX0',
  steps: [
    // 1
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[1,2]] },
    // 2
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[2,2]] },
    // 3
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[3,1]] },
    // 4
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[4,1]] },
    // 5
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[7,2]] },
    // 6
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[8,1]] },
    // 7
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[9,2]] },
    // 8
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[10,1]] },
    // 9
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[12,2]] },
    // 10
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[13,2]] },
    // 11
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[14,2]] },
    // 12
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[15,2]] },
    // 13
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[17,3]] },
    // 14
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[19,3]] },
    // 15
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[20,2]] },
    // 16
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[21,1]] },
    // 17
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[22,1]] },
    // 18
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[24,3]] },
    // 19
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[25,2]] },
    // 20
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[26,2]] },
    // 21
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[27,1]] },
    // 22
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[28,1]] },
    // 23
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[29,1]] },
    // 24
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[30,2]] },
    // 25
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[31,2]] },
    // 26
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[32,1]] },
    // 27
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[34,1]] },
    // 28
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[35,3]] },
    // 29
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[36,2]] },
    // 30
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[37,3]] },
    // 31
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[38,2]] },
    // 32
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[39,2]] },
    // 33
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[40,3]] },
    // 34
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[41,3]] },
    // 35
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[43,2]] },
    // 36
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[44,2]] },
    // 37
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[45,1]] },
    // 38
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[46,1]] },
    // 39
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[47,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
