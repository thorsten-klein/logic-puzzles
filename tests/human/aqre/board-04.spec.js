// Aqre, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAzMDQwNDA0MDQwNjAzMDQwNDA0MDQwNjAzMDQwNDA0MDQwNjAyMDIwNTAwMDAwMDAyMDIwNTAxMDEwMTAyMDUwNTA1MDUwMSIsIm4iOiIwLDIsMCwxLDksMywyIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[21,2],[22,2],[23,2]] },
    // 2
    { hint: "Four white cells in a row are not allowed.",
      set: [[20,1]] },
    // 3
    { hint: "This room already has its 0 shaded cells.",
      set: [[18,2],[19,2],[24,2],[25,2],[30,2]] },
    // 4
    { hint: "Four white cells in a column are not allowed.",
      set: [[12,1]] },
    // 5
    { hint: "This room already has its 1 shaded cells.",
      set: [[0,2],[6,2]] },
    // 6
    { hint: "Suppose B3 is a white cell.\nNow A3 and C4 can no longer connect. So B3 is a shaded cell.",
      set: [[13,1]] },
    // 7
    { hint: "Suppose C3 is a white cell.\nNow A3 and C4 can no longer connect. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 8
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[15,2]] },
    // 9
    { hint: "Suppose C5 is a white cell.\nThen D5 is a shaded cell, since four white cells in a row are not allowed.\nNow A3 and D5 can no longer connect. So C5 is a shaded cell.",
      set: [[26,1]] },
    // 10
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[8,2]] },
    // 11
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[32,2]] },
    // 12
    { hint: "Suppose B6 is a shaded cell.\nNow A3 and B6 can no longer connect. So B6 is a white cell.",
      set: [[31,2]] },
    // 13
    { hint: "Four white cells in a row are not allowed.",
      set: [[33,1]] },
    // 14
    { hint: "This room already has its 3 shaded cells.",
      set: [[34,2]] },
    // 15
    { hint: "Suppose D5 is a white cell.\nNow A3 and D6 can no longer connect. So D5 is a shaded cell.",
      set: [[27,1]] },
    // 16
    { hint: "Suppose B1 is a white cell.\nThen C1, D1, E1, B2, D2, E2 and E3 are shaded cells, since the room at B1 needs 9 shaded cells.\nNow C1 and B2 can no longer connect. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 17
    { hint: "Suppose B2 is a white cell.\nNow B1 and A3 can no longer connect. So B2 is a shaded cell.",
      set: [[7,1]] },
    // 18
    { hint: "Suppose C1 is a white cell.\nThen D1, E1, D2, E2 and E3 are shaded cells, since the room at B1 needs 9 shaded cells.\nNow B1 and D1 can no longer connect. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 19
    { hint: "Suppose D1 is a white cell.\nThen D2 is a shaded cell, since four white cells in a column are not allowed.\nNow B1 and D2 can no longer connect. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 20
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[4,2]] },
    // 21
    { hint: "This room needs 9 shaded cells.",
      set: [[9,1],[10,1],[16,1]] },
    // 22
    { hint: "Suppose F2 is a white cell.\nThen F1 and F3 are shaded cells, since the room at F1 needs 2 shaded cells.\nNow B1 and F1 can no longer connect. So F2 is a shaded cell.",
      set: [[11,1]] },
    // 23
    { hint: "Suppose F5 is a shaded cell.\nThen E5 is a white cell, since four shaded cells in a row are not allowed.\nNow B1 and F5 can no longer connect. So F5 is a white cell.",
      set: [[29,2]] },
    // 24
    { hint: "Suppose F6 is a shaded cell.\nNow B1 and F6 can no longer connect. So F6 is a white cell.",
      set: [[35,2]] },
    // 25
    { hint: "Four white cells in a column are not allowed.",
      set: [[17,1]] },
    // 26
    { hint: "This room needs 2 shaded cells.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
