// Water Fun, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('water-fun', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoid2F0ZXItZnVuIiwiZCI6eyJuIjo4LCJyIjoiNiwzLDUsMywzLDMsNCw2IiwiYyI6IjQsMywyLDIsMyw4LDYsNSIsImciOiIwMDAwMDAwZjBmMGYwNDA0MDkwOTA5MGEwYTA0MDQwNDA5MDkwYjBhMGEwNDA0MDQwYjBiMGIwZTBjMDQwNDA0MDEwMTBkMGQwYzA0MDQwNDAxMDYwNjA2MGMwNDA0MDUwMjA2MDYwNzBjMDQwNDAzMDgwNzA3MDcwYzA0MDMwMyJ9fQ',
  steps: [
    // 1
    { hint: "Column 6 needs 8 water cells. The open cells must all be filled.",
      set: [[5,1],[13,1],[21,1],[29,1],[37,1],[45,1],[53,1],[61,1]] },
    // 2
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[14,1],[15,1],[22,1],[23,1],[30,1],[31,1],[38,1],[39,1],[46,1],[54,1]] },
    // 3
    { hint: "Row 2 already has its 3 water cells. The rest stay dry.",
      set: [[8,2],[9,2],[10,2],[11,2],[12,2]] },
    // 4
    { hint: "Row 4 already has its 3 water cells. The rest stay dry.",
      set: [[24,2],[25,2],[26,2],[27,2],[28,2]] },
    // 5
    { hint: "Row 5 already has its 3 water cells. The rest stay dry.",
      set: [[32,2],[33,2],[34,2],[35,2],[36,2]] },
    // 6
    { hint: "Column 7 already has its 6 water cells. The rest stay dry.",
      set: [[6,2],[62,2]] },
    // 7
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[55,2],[63,2]] },
    // 8
    { hint: "Row 8 needs 6 water cells. The open cells must all be filled.",
      set: [[56,1],[57,1],[58,1],[59,1],[60,1]] },
    // 9
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[7,2]] },
    // 10
    { hint: "Row 1 needs 6 water cells. The open cells must all be filled.",
      set: [[0,1],[1,1],[2,1],[3,1],[4,1]] },
    // 11
    { hint: "Column 3 already has its 2 water cells. The rest stay dry.",
      set: [[18,2],[42,2],[50,2]] },
    // 12
    { hint: "Column 4 already has its 2 water cells. The rest stay dry.",
      set: [[19,2],[43,2],[51,2]] },
    // 13
    { hint: "Column 8 needs 5 water cells. The open cells must all be filled.",
      set: [[47,1]] },
    // 14
    { hint: "Row 6 already has its 3 water cells. The rest stay dry.",
      set: [[40,2],[41,2],[44,2]] },
    // 15
    { hint: "Column 1 needs 4 water cells. The open cells must all be filled.",
      set: [[16,1],[48,1]] },
    // 16
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[49,2]] },
    // 17
    { hint: "Row 7 needs 4 water cells. The open cells must all be filled.",
      set: [[52,1]] },
    // 18
    { hint: "Column 2 needs 3 water cells. The open cells must all be filled.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
