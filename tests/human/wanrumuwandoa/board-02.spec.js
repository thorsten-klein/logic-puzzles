// Wanrumuwandoa, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wanrumuwandoa', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2FucnVtdXdhbmRvYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAzMDMwMzAzMDAwMDA3MDcwMzAzMDAwMDA3MDcwNzAzMDEwMTA3MDcwNzA4MDYwMTAyMDcwNTA4MDYwNDA3MDcwNTA4MDgwNCIsIm4iOiIxLDEsLTEsLTEsLTEsLTEsLTEsMCwtMSJ9fQ',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[6,2],[7,2],[12,2],[13,2],[14,2],[18,2],[19,2],[20,2],[25,2],[30,2],[31,2]] },
    // 2
    { hint: "Suppose C2 is a white cell.\nNow two rooms share two doors: at B2 and at C2. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 5
    { hint: "Suppose D1 is a shaded cell.\nNow the white cells at C1 and D2 can no longer connect inside their room. So D1 is a white cell.",
      set: [[3,2]] },
    // 6
    { hint: "Suppose A5 is a white cell.\nNow two rooms share two doors: at A4 and at A5. So A5 is a shaded cell.",
      set: [[24,1]] },
    // 7
    { hint: "Suppose C5 is a white cell.\nNow two rooms share two doors: at C4 and at B5. So C5 is a shaded cell.",
      set: [[26,1]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[32,2]] },
    // 10
    { hint: "Suppose A1 is a white cell.\nThen B1 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nNow the white cells at A1 and C1 can no longer connect inside their room. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[1,2]] },
    // 12
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[15,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 15
    { hint: "Suppose F1 is a shaded cell.\nThen E1, E2 and F2 are white cells, since the room at E1 already has its 1 shaded cells.\nNow two rooms share two doors: at D1 and at D2. So F1 is a white cell.",
      set: [[5,2]] },
    // 16
    { hint: "Suppose F2 is a shaded cell.\nThen E1 and E2 are white cells, since the room at E1 already has its 1 shaded cells.\nNow two rooms share two doors: at D1 and at D2. So F2 is a white cell.",
      set: [[11,2]] },
    // 17
    { hint: "Suppose F3 is a shaded cell.\nThen F4 is a white cell, since shaded cells must never touch by a side.\nNow the white cells at E3 and F4 can no longer connect inside their room. So F3 is a white cell.",
      set: [[17,2]] },
    // 18
    { hint: "This room needs 1 shaded cells.",
      set: [[23,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[29,2]] },
    // 21
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[10,1]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[4,2]] },
    // 23
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
