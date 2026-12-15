// Water Fun, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('water-fun', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2F0ZXItZnVuIiwiZCI6eyJuIjo2LCJyIjoiNiw1LDUsNiwyLDMiLCJjIjoiNiw2LDUsNCwyLDQiLCJnIjoiMDQwNDA0MDYwNjA2MDQwNDA0MDcwMTAwMDQwNDA0MDQwMTAwMDQwNDA0MDQwMTAwMDQwNDAyMDgwODAzMDQwNDA1MDgwODAzIn19',
  steps: [
    // 1
    { hint: "Row 1 needs 6 water cells. The open cells must all be filled.",
      set: [[0,1],[1,1],[2,1],[3,1],[4,1],[5,1]] },
    // 2
    { hint: "Row 4 needs 6 water cells. The open cells must all be filled.",
      set: [[18,1],[19,1],[20,1],[21,1],[22,1],[23,1]] },
    // 3
    { hint: "Column 1 needs 6 water cells. The open cells must all be filled.",
      set: [[6,1],[12,1],[24,1],[30,1]] },
    // 4
    { hint: "Column 2 needs 6 water cells. The open cells must all be filled.",
      set: [[7,1],[13,1],[25,1],[31,1]] },
    // 5
    { hint: "Row 5 already has its 2 water cells. The rest stay dry.",
      set: [[26,2],[27,2],[28,2],[29,2]] },
    // 6
    { hint: "Column 3 needs 5 water cells. The open cells must all be filled.",
      set: [[8,1],[14,1],[32,1]] },
    // 7
    { hint: "Row 6 already has its 3 water cells. The rest stay dry.",
      set: [[33,2],[34,2],[35,2]] },
    // 8
    { hint: "Column 4 needs 4 water cells. The open cells must all be filled.",
      set: [[9,1],[15,1]] },
    // 9
    { hint: "Column 5 already has its 2 water cells. The rest stay dry.",
      set: [[10,2],[16,2]] },
    // 10
    { hint: "Row 2 needs 5 water cells. The open cells must all be filled.",
      set: [[11,1]] },
    // 11
    { hint: "Row 3 needs 5 water cells. The open cells must all be filled.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
