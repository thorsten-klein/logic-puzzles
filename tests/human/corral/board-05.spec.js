// Corral, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('corral', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY29ycmFsIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiLi4uYS4uLi44Li4uYy5kZC45Li4uLi4uLi4uOC5hLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose C2 is an outside cell.\nNow the 13 at G2 can not see enough cells. So C2 is an inside cell.",
      set: [[10,1]] },
    // 2
    { hint: "Suppose D2 is an outside cell.\nNow the 10 at D1 can not see enough cells. So D2 is an inside cell.",
      set: [[11,1]] },
    // 3
    { hint: "Suppose F2 is an outside cell.\nNow the 13 at G2 can not see enough cells. So F2 is an inside cell.",
      set: [[13,1]] },
    // 4
    { hint: "Suppose D3 is an outside cell.\nNow the 10 at D1 can not see enough cells. So D3 is an inside cell.",
      set: [[19,1]] },
    // 5
    { hint: "Suppose E3 is an outside cell.\nNow the 12 at E2 can not see enough cells. So E3 is an inside cell.",
      set: [[20,1]] },
    // 6
    { hint: "Suppose G3 is an outside cell.\nNow the 13 at G2 can not see enough cells. So G3 is an inside cell.",
      set: [[22,1]] },
    // 7
    { hint: "Suppose F3 is an outside cell.\nNow F3 can no longer reach the edge of the grid. So F3 is an inside cell.",
      set: [[21,1]] },
    // 8
    { hint: "Suppose H3 is an outside cell.\nNow the 13 at H2 can not see enough cells. So H3 is an inside cell.",
      set: [[23,1]] },
    // 9
    { hint: "Suppose E4 is an outside cell.\nNow the 12 at E2 can not see enough cells. So E4 is an inside cell.",
      set: [[28,1]] },
    // 10
    { hint: "Suppose G4 is an outside cell.\nNow the 13 at G2 can not see enough cells. So G4 is an inside cell.",
      set: [[30,1]] },
    // 11
    { hint: "Suppose H4 is an outside cell.\nNow the 13 at H2 can not see enough cells. So H4 is an inside cell.",
      set: [[31,1]] },
    // 12
    { hint: "Suppose C4 is an inside cell.\nNow the 8 at D4 sees too many cells. So C4 is an outside cell.",
      set: [[26,2]] },
    // 13
    { hint: "Suppose D5 is an inside cell.\nNow the 8 at D4 sees too many cells. So D5 is an outside cell.",
      set: [[35,2]] },
    // 14
    { hint: "Suppose B1 is an outside cell.\nNow the 10 at D1 can not see enough cells. So B1 is an inside cell.",
      set: [[1,1]] },
    // 15
    { hint: "Suppose C1 is an outside cell.\nNow the 10 at D1 can not see enough cells. So C1 is an inside cell.",
      set: [[2,1]] },
    // 16
    { hint: "Suppose E1 is an outside cell.\nNow the 10 at D1 can not see enough cells. So E1 is an inside cell.",
      set: [[4,1]] },
    // 17
    { hint: "Suppose F1 is an outside cell.\nNow the 10 at D1 can not see enough cells. So F1 is an inside cell.",
      set: [[5,1]] },
    // 18
    { hint: "Suppose G1 is an outside cell.\nNow the 10 at D1 can not see enough cells. So G1 is an inside cell.",
      set: [[6,1]] },
    // 19
    { hint: "Suppose B2 is an outside cell.\nNow B2 can no longer reach the edge of the grid. So B2 is an inside cell.",
      set: [[9,1]] },
    // 20
    { hint: "Suppose A1 is an inside cell.\nNow the 8 at A2 sees too many cells. So A1 is an outside cell.",
      set: [[0,2]] },
    // 21
    { hint: "Suppose H1 is an outside cell.\nNow the 10 at D1 can not see enough cells. So H1 is an inside cell.",
      set: [[7,1]] },
    // 22
    { hint: "Suppose A3 is an inside cell.\nNow the 8 at A2 sees too many cells. So A3 is an outside cell.",
      set: [[16,2]] },
    // 23
    { hint: "Suppose C3 is an outside cell.\nNow the 9 at B3 can not see enough cells. So C3 is an inside cell.",
      set: [[18,1]] },
    // 24
    { hint: "Suppose B4 is an inside cell.\nNow the 9 at B3 sees too many cells. So B4 is an outside cell.",
      set: [[25,2]] },
    // 25
    { hint: "Suppose E5 is an outside cell.\nNow the 12 at E2 can not see enough cells. So E5 is an inside cell.",
      set: [[36,1]] },
    // 26
    { hint: "Suppose F5 is an outside cell.\nNow the 10 at F4 can not see enough cells. So F5 is an inside cell.",
      set: [[37,1]] },
    // 27
    { hint: "Suppose G5 is an outside cell.\nNow the 13 at G2 can not see enough cells. So G5 is an inside cell.",
      set: [[38,1]] },
    // 28
    { hint: "Suppose H5 is an outside cell.\nNow the 13 at H2 can not see enough cells. So H5 is an inside cell.",
      set: [[39,1]] },
    // 29
    { hint: "Suppose E6 is an inside cell.\nNow the 12 at E2 sees too many cells. So E6 is an outside cell.",
      set: [[44,2]] },
    // 30
    { hint: "Suppose F6 is an outside cell.\nNow the 10 at F4 can not see enough cells. So F6 is an inside cell.",
      set: [[45,1]] },
    // 31
    { hint: "Suppose G6 is an outside cell.\nNow the 13 at G2 can not see enough cells. So G6 is an inside cell.",
      set: [[46,1]] },
    // 32
    { hint: "Suppose H6 is an outside cell.\nNow the 13 at H2 can not see enough cells. So H6 is an inside cell.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
