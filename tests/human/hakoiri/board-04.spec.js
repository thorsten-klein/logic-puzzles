// Hakoiri, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hakoiri', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGFrb2lyaSIsImQiOnsibiI6NywiZyI6IjA0MDQwNDA2MDYwMjAyMDMwMzA0MDQwNjA2MDIwMzAzMDAwMDA3MDcwNzAzMDAwMDAwMDAwNTA1MDMwMDAwMDAwMDA1MDUwMDAwMDAwMDAwMDUwNTAwMDAwMDAwMDEwMTAxIiwidiI6IjIwMDAwMDAzMDEwMDAwMTAyMDAwMzIzMTAwMDEwMDAwMDAyMDAwMDAwMzAwMDAwMTAifX0',
  steps: [
    // 1
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[1,4]] },
    // 2
    { hint: "Only ▲ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[2,3]] },
    // 3
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[3,2]] },
    // 4
    { hint: "Only ■ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[4,1]] },
    // 5
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[5,2]] },
    // 6
    { hint: "Only ▲ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[6,3]] },
    // 7
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[8,4]] },
    // 8
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[10,4]] },
    // 9
    { hint: "Only ▲ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[11,3]] },
    // 10
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[12,4]] },
    // 11
    { hint: "Only ■ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[13,1]] },
    // 12
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[15,4]] },
    // 13
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[17,4]] },
    // 14
    { hint: "Only ■ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[18,1]] },
    // 15
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[19,2]] },
    // 16
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[24,4]] },
    // 17
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[25,4]] },
    // 18
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[26,4]] },
    // 19
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[28,4]] },
    // 20
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[29,4]] },
    // 21
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[30,4]] },
    // 22
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[31,4]] },
    // 23
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[32,4]] },
    // 24
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[33,4]] },
    // 25
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[35,4]] },
    // 26
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[36,4]] },
    // 27
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[37,4]] },
    // 28
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[38,4]] },
    // 29
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[39,4]] },
    // 30
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[40,4]] },
    // 31
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[42,4]] },
    // 32
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[43,4]] },
    // 33
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[44,4]] },
    // 34
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[45,4]] },
    // 35
    { hint: "Only ▲ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[46,3]] },
    // 36
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[48,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
