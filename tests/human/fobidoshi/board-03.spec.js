// Fobidoshi, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fobidoshi', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZm9iaWRvc2hpIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMTEwMDAxMDExMTEwMTExMDExMDAxMTEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDExMTAwMDAwMTExMCJ9fQ',
  steps: [
    // 1
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[24,2]] },
    // 2
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[25,2]] },
    // 3
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[29,2]] },
    // 4
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[11,2]] },
    // 5
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[15,2]] },
    // 6
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[19,2]] },
    // 7
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[23,2]] },
    // 8
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[37,2]] },
    // 9
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[51,2]] },
    // 10
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[55,2]] },
    // 11
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[59,2]] },
    // 12
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[63,2]] },
    // 13
    { hint: "Suppose G1 is an empty cell.\nNow A1 and H1 can no longer connect. So G1 is a circle.",
      set: [[6,1]] },
    // 14
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[4,2]] },
    // 15
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[30,2]] },
    // 16
    { hint: "Suppose C3 is an empty cell.\nNow A1 and F1 can no longer connect. So C3 is a circle.",
      set: [[18,1]] },
    // 17
    { hint: "Suppose C4 is an empty cell.\nNow A1 and F1 can no longer connect. So C4 is a circle.",
      set: [[26,1]] },
    // 18
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[2,2]] },
    // 19
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[34,2]] },
    // 20
    { hint: "Suppose D1 is a circle.\nNow A1 and D1 can no longer connect. So D1 is an empty cell.",
      set: [[3,2]] },
    // 21
    { hint: "Suppose D4 is an empty cell.\nNow A1 and F1 can no longer connect. So D4 is a circle.",
      set: [[27,1]] },
    // 22
    { hint: "Suppose E4 is an empty cell.\nNow A1 and F1 can no longer connect. So E4 is a circle.",
      set: [[28,1]] },
    // 23
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[36,2]] },
    // 24
    { hint: "Suppose D5 is an empty cell.\nNow A1 and F6 can no longer connect. So D5 is a circle.",
      set: [[35,1]] },
    // 25
    { hint: "Suppose D6 is an empty cell.\nNow A1 and F6 can no longer connect. So D6 is a circle.",
      set: [[43,1]] },
    // 26
    { hint: "Suppose E6 is an empty cell.\nNow A1 and F6 can no longer connect. So E6 is a circle.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
