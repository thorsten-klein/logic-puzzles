// Corral, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('corral', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY29ycmFsIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiLi4uMi4uLi4uLi40Li44Li4uLjcuLi4uNyJ9fQ',
  steps: [
    // 1
    { hint: "Suppose E2 is an outside cell.\nNow the 8 at E3 can not see enough cells. So E2 is an inside cell.",
      set: [[9,1]] },
    // 2
    { hint: "Suppose C3 is an outside cell.\nNow the 8 at E3 can not see enough cells. So C3 is an inside cell.",
      set: [[12,1]] },
    // 3
    { hint: "Suppose D3 is an outside cell.\nNow the 8 at E3 can not see enough cells. So D3 is an inside cell.",
      set: [[13,1]] },
    // 4
    { hint: "Suppose B2 is an inside cell.\nNow the 4 at B3 sees too many cells. So B2 is an outside cell.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose D2 is an inside cell.\nNow the 2 at D1 sees too many cells. So D2 is an outside cell.",
      set: [[8,2]] },
    // 6
    { hint: "Suppose C2 is an inside cell.\nNow D2 can no longer reach the edge of the grid. So C2 is an outside cell.",
      set: [[7,2]] },
    // 7
    { hint: "Suppose A3 is an inside cell.\nNow the 4 at B3 sees too many cells. So A3 is an outside cell.",
      set: [[10,2]] },
    // 8
    { hint: "Suppose E1 is an outside cell.\nNow the 8 at E3 can not see enough cells. So E1 is an inside cell.",
      set: [[4,1]] },
    // 9
    { hint: "Suppose C1 is an inside cell.\nNow the 2 at D1 sees too many cells. So C1 is an outside cell.",
      set: [[2,2]] },
    // 10
    { hint: "Suppose A1 is an inside cell.\nNow A1 and D1 can no longer connect. So A1 is an outside cell.",
      set: [[0,2]] },
    // 11
    { hint: "Suppose B1 is an inside cell.\nNow B1 and D1 can no longer connect. So B1 is an outside cell.",
      set: [[1,2]] },
    // 12
    { hint: "Suppose A2 is an inside cell.\nNow D1 and A2 can no longer connect. So A2 is an outside cell.",
      set: [[5,2]] },
    // 13
    { hint: "Suppose B4 is an inside cell.\nNow the 4 at B3 sees too many cells. So B4 is an outside cell.",
      set: [[16,2]] },
    // 14
    { hint: "Suppose C4 is an outside cell.\nNow the 7 at E4 can not see enough cells. So C4 is an inside cell.",
      set: [[17,1]] },
    // 15
    { hint: "Suppose D4 is an outside cell.\nNow the 7 at E4 can not see enough cells. So D4 is an inside cell.",
      set: [[18,1]] },
    // 16
    { hint: "Suppose C5 is an outside cell.\nNow the 7 at E5 can not see enough cells. So C5 is an inside cell.",
      set: [[22,1]] },
    // 17
    { hint: "Suppose D5 is an outside cell.\nNow the 7 at E5 can not see enough cells. So D5 is an inside cell.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
