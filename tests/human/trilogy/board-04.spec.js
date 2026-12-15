// Trilogy, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trilogy', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidHJpbG9neSIsImQiOnsibiI6OCwidiI6IjAwMTAwMTAxMDAwMDAwMjAwMDAyMDAyMTAyMDAwMDAyMzAwMDAwMTAwMDAwMDAwMzAwMDAwMjAwMDAwMDAwMjMifX0',
  steps: [
    // 1
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[0,2]] },
    // 2
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[1,2]] },
    // 3
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[3,2]] },
    // 4
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[4,1]] },
    // 5
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[6,3]] },
    // 6
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[8,2]] },
    // 7
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[9,2]] },
    // 8
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[10,3]] },
    // 9
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[11,3]] },
    // 10
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[12,1]] },
    // 11
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[13,1]] },
    // 12
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[15,2]] },
    // 13
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[16,1]] },
    // 14
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[17,3]] },
    // 15
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[18,3]] },
    // 16
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[20,3]] },
    // 17
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[21,2]] },
    // 18
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[24,1]] },
    // 19
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[26,2]] },
    // 20
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[27,3]] },
    // 21
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[28,3]] },
    // 22
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[29,1]] },
    // 23
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[30,1]] },
    // 24
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[33,3]] },
    // 25
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[34,2]] },
    // 26
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[35,2]] },
    // 27
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[36,1]] },
    // 28
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[37,2]] },
    // 29
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[39,2]] },
    // 30
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[40,3]] },
    // 31
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[41,2]] },
    // 32
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[42,3]] },
    // 33
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[43,3]] },
    // 34
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[44,1]] },
    // 35
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[45,1]] },
    // 36
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[46,3]] },
    // 37
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[48,1]] },
    // 38
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[49,3]] },
    // 39
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[50,3]] },
    // 40
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[51,2]] },
    // 41
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[52,3]] },
    // 42
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[54,3]] },
    // 43
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[55,2]] },
    // 44
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[56,1]] },
    // 45
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[57,2]] },
    // 46
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[58,2]] },
    // 47
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[59,3]] },
    // 48
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[60,3]] },
    // 49
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[61,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
