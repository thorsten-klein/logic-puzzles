// Fobidoshi, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fobidoshi', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZm9iaWRvc2hpIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDExMTAxMTEwMTExMDAxMTEwMTExMDAxMDEwMDAwMDEwMDAxMDEwMDAxMDEwMDAwMTAxMTEwMDAwIn19',
  steps: [
    // 1
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[12,2]] },
    // 2
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[16,2]] },
    // 3
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[17,2]] },
    // 4
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[20,2]] },
    // 5
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[48,2]] },
    // 6
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[22,2]] },
    // 7
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[52,2]] },
    // 8
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[53,2]] },
    // 9
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[28,2]] },
    // 10
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[32,2]] },
    // 11
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[56,2]] },
    // 12
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[58,2]] },
    // 13
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[37,2]] },
    // 14
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[41,2]] },
    // 15
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[73,2]] },
    // 16
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[77,2]] },
    // 17
    { hint: "Suppose A8 is an empty cell.\nNow D3 and A9 can no longer connect. So A8 is a circle.",
      set: [[63,1]] },
    // 18
    { hint: "Suppose D8 is a circle.\nThen B8 and F8 are empty cells, since four circles in a line are not allowed. This cell stays empty.\nNow D3 and C8 can no longer connect. So D8 is an empty cell.",
      set: [[66,2]] },
    // 19
    { hint: "Suppose D7 is a circle.\nNow D3 and D7 can no longer connect. So D7 is an empty cell.",
      set: [[57,2]] },
    // 20
    { hint: "Suppose G3 is a circle.\nThen G2, F3 and G6 are empty cells, since four circles in a line are not allowed. This cell stays empty.\nNow D3 and G3 can no longer connect. So G3 is an empty cell.",
      set: [[24,2]] },
    // 21
    { hint: "Suppose A5 is an empty cell.\nNow D3 and A4 can no longer connect. So A5 is a circle.",
      set: [[36,1]] },
    // 22
    { hint: "Suppose A6 is an empty cell.\nNow D3 and A4 can no longer connect. So A6 is a circle.",
      set: [[45,1]] },
    // 23
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[18,2]] },
    // 24
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[54,2]] },
    // 25
    { hint: "Suppose A1 is a circle.\nNow A1 and D3 can no longer connect. So A1 is an empty cell.",
      set: [[0,2]] },
    // 26
    { hint: "Suppose B1 is a circle.\nNow B1 and D3 can no longer connect. So B1 is an empty cell.",
      set: [[1,2]] },
    // 27
    { hint: "Suppose C1 is a circle.\nNow C1 and D3 can no longer connect. So C1 is an empty cell.",
      set: [[2,2]] },
    // 28
    { hint: "Suppose D1 is a circle.\nNow D1 and D3 can no longer connect. So D1 is an empty cell.",
      set: [[3,2]] },
    // 29
    { hint: "Suppose E1 is a circle.\nNow E1 and D3 can no longer connect. So E1 is an empty cell.",
      set: [[4,2]] },
    // 30
    { hint: "Suppose F1 is a circle.\nNow F1 and D3 can no longer connect. So F1 is an empty cell.",
      set: [[5,2]] },
    // 31
    { hint: "Suppose G1 is a circle.\nNow G1 and D3 can no longer connect. So G1 is an empty cell.",
      set: [[6,2]] },
    // 32
    { hint: "Suppose H1 is a circle.\nNow H1 and D3 can no longer connect. So H1 is an empty cell.",
      set: [[7,2]] },
    // 33
    { hint: "Suppose I1 is a circle.\nNow I1 and D3 can no longer connect. So I1 is an empty cell.",
      set: [[8,2]] },
    // 34
    { hint: "Suppose A2 is a circle.\nNow A2 and D3 can no longer connect. So A2 is an empty cell.",
      set: [[9,2]] },
    // 35
    { hint: "Suppose B2 is a circle.\nNow B2 and D3 can no longer connect. So B2 is an empty cell.",
      set: [[10,2]] },
    // 36
    { hint: "Suppose C2 is a circle.\nNow C2 and D3 can no longer connect. So C2 is an empty cell.",
      set: [[11,2]] },
    // 37
    { hint: "Suppose E2 is a circle.\nNow E2 and D3 can no longer connect. So E2 is an empty cell.",
      set: [[13,2]] },
    // 38
    { hint: "Suppose F2 is a circle.\nNow F2 and D3 can no longer connect. So F2 is an empty cell.",
      set: [[14,2]] },
    // 39
    { hint: "Suppose G2 is a circle.\nNow G2 and D3 can no longer connect. So G2 is an empty cell.",
      set: [[15,2]] },
    // 40
    { hint: "Suppose B3 is a circle.\nNow B3 and D3 can no longer connect. So B3 is an empty cell.",
      set: [[19,2]] },
    // 41
    { hint: "Suppose F3 is a circle.\nNow D3 and F3 can no longer connect. So F3 is an empty cell.",
      set: [[23,2]] },
    // 42
    { hint: "Suppose B6 is an empty cell.\nNow D3 and A4 can no longer connect. So B6 is a circle.",
      set: [[46,1]] },
    // 43
    { hint: "Suppose G6 is an empty cell.\nNow D3 and H3 can no longer connect. So G6 is a circle.",
      set: [[51,1]] },
    // 44
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[60,2]] },
    // 45
    { hint: "Suppose F6 is an empty cell.\nNow D3 and H3 can no longer connect. So F6 is a circle.",
      set: [[50,1]] },
    // 46
    { hint: "Suppose B8 is an empty cell.\nNow D3 and A8 can no longer connect. So B8 is a circle.",
      set: [[64,1]] },
    // 47
    { hint: "Suppose F8 is an empty cell.\nNow D3 and H7 can no longer connect. So F8 is a circle.",
      set: [[68,1]] },
    // 48
    { hint: "Suppose G8 is an empty cell.\nNow D3 and H7 can no longer connect. So G8 is a circle.",
      set: [[69,1]] },
    // 49
    { hint: "Four circles in a line are not allowed. This cell stays empty.",
      set: [[70,2]] },
    // 50
    { hint: "Suppose I7 is an empty cell.\nNow D3 and H7 can no longer connect. So I7 is a circle.",
      set: [[62,1]] },
    // 51
    { hint: "Suppose I8 is an empty cell.\nNow D3 and H7 can no longer connect. So I8 is a circle.",
      set: [[71,1]] },
    // 52
    { hint: "Suppose G9 is an empty cell.\nNow D3 and H7 can no longer connect. So G9 is a circle.",
      set: [[78,1]] },
    // 53
    { hint: "Suppose H9 is an empty cell.\nNow D3 and H7 can no longer connect. So H9 is a circle.",
      set: [[79,1]] },
    // 54
    { hint: "Suppose I9 is an empty cell.\nNow D3 and H7 can no longer connect. So I9 is a circle.",
      set: [[80,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
