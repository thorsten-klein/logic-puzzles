// Hakoiri, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hakoiri', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaGFrb2lyaSIsImQiOnsibiI6OCwiZyI6IjA0MDIwMjAyMDIwMjAyMDIwNDA0MDIwMjAyMDIwMjAyMGEwYTAyMDIwMjAyMDIwNTBhMGEwMDAwMDAwMjA1MDUwMzBhMDAwMDA4MDIwNTA1MDMwMzA3MDcwODA4MDUwNTAzMDYwNzA3MDkwOTAxMDEwNjA2MDYwOTA5MDkwMTAxIiwidiI6IjAwMDEwMDAwMDEyMzAwMDAwMDAwMDAwMDEwMDMxMDAxMDAyMDAwMDMxMzAwMDAwMjAwMDMwMDAxMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[0,2]] },
    // 2
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[1,4]] },
    // 3
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[2,4]] },
    // 4
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[4,4]] },
    // 5
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[5,4]] },
    // 6
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[6,4]] },
    // 7
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[7,4]] },
    // 8
    { hint: "Only ▲ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[8,3]] },
    // 9
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[12,4]] },
    // 10
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[13,4]] },
    // 11
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[14,4]] },
    // 12
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[15,4]] },
    // 13
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[16,2]] },
    // 14
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[17,4]] },
    // 15
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[18,4]] },
    // 16
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[19,4]] },
    // 17
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[20,4]] },
    // 18
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[21,4]] },
    // 19
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[22,4]] },
    // 20
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[23,4]] },
    // 21
    { hint: "Only ▲ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[25,3]] },
    // 22
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[26,4]] },
    // 23
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[29,4]] },
    // 24
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[30,4]] },
    // 25
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[32,2]] },
    // 26
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[33,4]] },
    // 27
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[35,4]] },
    // 28
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[36,2]] },
    // 29
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[37,4]] },
    // 30
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[38,4]] },
    // 31
    { hint: "Only ■ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[42,1]] },
    // 32
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[43,4]] },
    // 33
    { hint: "Only ■ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[44,1]] },
    // 34
    { hint: "Only ▲ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[45,3]] },
    // 35
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[46,4]] },
    // 36
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[48,4]] },
    // 37
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[49,4]] },
    // 38
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[50,2]] },
    // 39
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[52,2]] },
    // 40
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[53,4]] },
    // 41
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[54,4]] },
    // 42
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[56,2]] },
    // 43
    { hint: "Only ▲ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[57,3]] },
    // 44
    { hint: "Only ■ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[58,1]] },
    // 45
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[59,4]] },
    // 46
    { hint: "Only ■ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[60,1]] },
    // 47
    { hint: "Only ▲ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[61,3]] },
    // 48
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[62,2]] },
    // 49
    { hint: "Only ▲ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[63,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
