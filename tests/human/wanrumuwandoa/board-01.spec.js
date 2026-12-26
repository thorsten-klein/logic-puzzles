// Wanrumuwandoa, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wanrumuwandoa', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid2FucnVtdXdhbmRvYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAwMDUwNTAxMDEwMDA1MDUwNTAxMDAwMjA1MDUwNTAwMDUwNTA0MDMwNTA1MDUwMzAzIiwibiI6Ii0xLDAsMCwtMSwtMSw0In19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[3,2],[4,2],[9,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[11,2]] },
    // 3
    { hint: "Suppose D2 is a white cell.\nNow two rooms share two doors: at D1 and at D2. So D2 is a shaded cell.",
      set: [[8,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 6
    { hint: "Suppose C3 is a shaded cell.\nNow the white cells at C2 and D3 can no longer connect inside their room. So C3 is a white cell.",
      set: [[12,2]] },
    // 7
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[6,1]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[1,2]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[5,2]] },
    // 10
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[16,1]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 14
    { hint: "Suppose C1 is a shaded cell.\nNow the white cells at B1 and C2 can no longer connect inside their room. So C1 is a white cell.",
      set: [[2,2]] },
    // 15
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[14,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[19,2]] },
    // 17
    { hint: "This room already has its 4 shaded cells.",
      set: [[20,2],[22,2]] },
    // 18
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[0,1]] },
    // 19
    { hint: "Suppose A3 is a shaded cell.\nNow the white cells at A2 and A4 can no longer connect inside their room. So A3 is a white cell.",
      set: [[10,2]] },
    // 20
    { hint: "Suppose D4 is a white cell.\nNow two rooms share two doors: at D3 and at C4. So D4 is a shaded cell.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
