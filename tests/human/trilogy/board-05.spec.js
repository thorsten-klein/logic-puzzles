// Trilogy, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trilogy', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidHJpbG9neSIsImQiOnsibiI6OSwidiI6IjAwMDAwMDAwMjAwMDAwMDAwMDAwMDAxMzAyMDAwMDAxMDIwMDAwMDAwMDAwMzAwMDAwMDAwMzAwMDAwMDAwMDAwMDAwMDAwMDMwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[0,1]] },
    // 2
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[1,1]] },
    // 3
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[2,2]] },
    // 4
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[3,2]] },
    // 5
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[4,1]] },
    // 6
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[5,2]] },
    // 7
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[6,1]] },
    // 8
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[7,1]] },
    // 9
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[9,3]] },
    // 10
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[10,2]] },
    // 11
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[11,3]] },
    // 12
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[12,2]] },
    // 13
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[13,2]] },
    // 14
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[14,3]] },
    // 15
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[15,3]] },
    // 16
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[16,2]] },
    // 17
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[17,3]] },
    // 18
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[18,3]] },
    // 19
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[19,2]] },
    // 20
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[20,2]] },
    // 21
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[21,1]] },
    // 22
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[24,3]] },
    // 23
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[26,2]] },
    // 24
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[27,2]] },
    // 25
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[28,1]] },
    // 26
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[29,2]] },
    // 27
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[30,1]] },
    // 28
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[32,2]] },
    // 29
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[34,1]] },
    // 30
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[35,2]] },
    // 31
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[36,2]] },
    // 32
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[37,2]] },
    // 33
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[38,3]] },
    // 34
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[39,3]] },
    // 35
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[40,2]] },
    // 36
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[41,3]] },
    // 37
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[42,2]] },
    // 38
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[43,2]] },
    // 39
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[45,1]] },
    // 40
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[46,1]] },
    // 41
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[47,3]] },
    // 42
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[48,3]] },
    // 43
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[49,2]] },
    // 44
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[50,2]] },
    // 45
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[51,1]] },
    // 46
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[52,1]] },
    // 47
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[54,1]] },
    // 48
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[55,1]] },
    // 49
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[56,2]] },
    // 50
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[57,2]] },
    // 51
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[58,1]] },
    // 52
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[59,2]] },
    // 53
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[60,1]] },
    // 54
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[61,1]] },
    // 55
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[62,2]] },
    // 56
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[63,3]] },
    // 57
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[64,2]] },
    // 58
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[65,3]] },
    // 59
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[66,2]] },
    // 60
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[67,2]] },
    // 61
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[68,3]] },
    // 62
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[69,3]] },
    // 63
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[70,2]] },
    // 64
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[71,3]] },
    // 65
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[73,2]] },
    // 66
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[74,2]] },
    // 67
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[75,1]] },
    // 68
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[76,1]] },
    // 69
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[77,3]] },
    // 70
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[78,3]] },
    // 71
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[79,2]] },
    // 72
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[80,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
