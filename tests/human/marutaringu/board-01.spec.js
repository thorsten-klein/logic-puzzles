// Marutaringu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjUsImMiOjUsImciOiIwMDAyMDIwMjAyMDAwMzAyMDIwMjAwMDMwMzAyMDIwMDAxMDIwMjAyMDAwMTAxMDIwMiIsIm4iOiItMSwtMSwzLC0xIn19',
  steps: [
    // 1
    { hint: "Suppose E1 is a shaded cell.\nThen E2 and D1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B1, C1, C2, D3, E3, C4, D4, E4, D5 and E5 are white cells, since the room at B1 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 2
    { hint: "Suppose D1 is a shaded cell.\nThen D2 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B1, E2, D3, E3, C4, D4, E4, D5 and E5 are white cells, since the room at B1 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 3
    { hint: "Suppose E2 is a shaded cell.\nThen E3 and D2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B1, C1, C2, C4, D4, E4, D5 and E5 are white cells, since the room at B1 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so E2 must be a white cell.",
      set: [[9,2]] },
    // 4
    { hint: "Suppose E5 is a shaded cell.\nThen E4 and D5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B1, C1, C2, D2, D3, E3 and C4 are white cells, since the room at B1 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so E5 must be a white cell.",
      set: [[24,2]] },
    // 5
    { hint: "Suppose E4 is a shaded cell.\nThen E3 and D4 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B1, C1, C2, D2, C4 and D5 are white cells, since the room at B1 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so E4 must be a white cell.",
      set: [[19,2]] },
    // 6
    { hint: "Suppose E3 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so E3 must be a white cell.",
      set: [[14,2]] },
    // 7
    { hint: "Suppose D2 is a shaded cell.\nThen D3 and C2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B1, C1, C4, D4 and D5 are white cells, since the room at B1 already has its 3 shaded cells.\nThen B2 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow a rule is broken.\nThat is not possible, so D2 must be a white cell.",
      set: [[8,2]] },
    // 8
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C1 and C2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D3, C4, D4 and D5 are white cells, since the room at B1 already has its 3 shaded cells.\nThen A3, C3 and B3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen A4 and B4 are white cells, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 9
    { hint: "Suppose B1 is a shaded cell.\nThen B2 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 10
    { hint: "Suppose C1 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 11
    { hint: "Suppose A2 is a shaded cell.\nThen A3 and B2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C2, C3 and A4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[5,2]] },
    // 12
    { hint: "Suppose B2 is a shaded cell.\nThen B3 and C2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so B2 must be a white cell.",
      set: [[6,2]] },
    // 13
    { hint: "Suppose C2 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so C2 must be a white cell.",
      set: [[7,2]] },
    // 14
    { hint: "Suppose D4 is a white cell.\nThen D3, C4 and D5 are shaded cells, since the room at B1 needs 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so D4 must be a shaded cell.",
      set: [[18,1]] },
    // 15
    { hint: "Suppose B3 is a white cell.\nThen C3 is a shaded cell, since every room needs at least one shaded cell.\nThen C4 and D3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at C3, D3, C4 and D4: The ring is one cell thick: no 2×2 block is all shaded.\nThat is not possible, so B3 must be a shaded cell.",
      set: [[11,1]] },
    // 16
    { hint: "Suppose C3 is a white cell.\nThen B4 and A3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen A4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so C3 must be a shaded cell.",
      set: [[12,1]] },
    // 17
    { hint: "Suppose D5 is a white cell.\nThen D3 and C4 are shaded cells, since the room at B1 needs 3 shaded cells.\nThen B4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at C3, D3, C4 and D4: The ring is one cell thick: no 2×2 block is all shaded.\nThat is not possible, so D5 must be a shaded cell.",
      set: [[23,1]] },
    // 18
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[22,1]] },
    // 19
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[17,2]] },
    // 20
    { hint: "This room needs 3 shaded cells.",
      set: [[13,1]] },
    // 21
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[21,1]] },
    // 22
    { hint: "Suppose A3 is a white cell.\nThen B4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen A4 is a white cell, since this shaded cell already has its two ring neighbours.\nThen A5 is a shaded cell, since every room needs at least one shaded cell.\nNow a rule is broken.\nThat is not possible, so A3 must be a shaded cell.",
      set: [[10,1]] },
    // 23
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[15,1]] },
    // 24
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[16,2]] },
    // 25
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
