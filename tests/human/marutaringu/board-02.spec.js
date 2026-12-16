// Marutaringu, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMDAwMDAwNTA1MDUwMDAwMDAwNTA1MDQwMTAxMDAwNjA1MDQwMTAxMDAwNjA1MDQwMTAxMDAwMjA0MDQwMTAxMDIwMjAzMDMiLCJuIjoiMiwzLC0xLC0xLDIsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Suppose E6 is a white cell.\nThen F6 is a shaded cell, since every room needs at least one shaded cell.\nNow a rule is broken.\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 2
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A1: This room already has its 2 shaded cells.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 3
    { hint: "Suppose B1 is a shaded cell.\nThen B2 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A1: This room already has its 2 shaded cells.\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 4
    { hint: "Suppose D6 is a white cell.\nThen E5 and F6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so D6 must be a shaded cell.",
      set: [[33,1]] },
    // 5
    { hint: "Suppose A6 is a shaded cell.\nThen A5 and B6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen A3, B3, A4 and B4 are white cells, since the room at A3 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 6
    { hint: "Suppose A5 is a shaded cell.\nThen A4 and B5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen A3, B3 and B6 are white cells, since the room at A3 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 7
    { hint: "Suppose A2 is a shaded cell.\nThen A3 and B2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C1, C2, C3, C4 and C5 are white cells, since the room at A1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so A2 must be a white cell.",
      set: [[6,2]] },
    // 8
    { hint: "Suppose A3 is a shaded cell.\nThen A4 and B3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B5 and B6 are white cells, since the room at A3 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 9
    { hint: "Suppose A4 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 10
    { hint: "Suppose C1 is a shaded cell.\nThen C2 and D1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B2, C3, C4 and C5 are white cells, since the room at A1 already has its 2 shaded cells.\nThen E1 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow a rule is broken.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 11
    { hint: "Suppose B4 is a white cell.\nThen B3, B5 and B6 are shaded cells, since the room at A3 needs 3 shaded cells.\nThen B2 and C3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C4 and C5 are white cells, since the room at A1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 12
    { hint: "Suppose B5 is a white cell.\nThen B3 and B6 are shaded cells, since the room at A3 needs 3 shaded cells.\nThen C4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen C3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B2 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen C2 and C5 are white cells, since the room at A1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 13
    { hint: "Suppose B2 is a shaded cell.\nThen B3 and C2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C4 and C5 are white cells, since the room at A1 already has its 2 shaded cells.\nThen B6 is a white cell, since the room at A3 already has its 3 shaded cells.\nThen D2 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow a rule is broken.\nThat is not possible, so B2 must be a white cell.",
      set: [[7,2]] },
    // 14
    { hint: "Suppose B3 is a shaded cell.\nThen B6 is a white cell, since the room at A3 already has its 3 shaded cells.\nThen C3 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen C4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C5 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since the room at A1 already has its 2 shaded cells.\nThen D3 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[13,2]] },
    // 15
    { hint: "This room needs 3 shaded cells.",
      set: [[31,1]] },
    // 16
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[20,1]] },
    // 17
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[26,2]] },
    // 18
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[32,1]] },
    // 19
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[27,2]] },
    // 20
    { hint: "Suppose C2 is a shaded cell.\nThen C3 is a white cell, since the room at A1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so C2 must be a white cell.",
      set: [[8,2]] },
    // 21
    { hint: "This room needs 2 shaded cells.",
      set: [[14,1]] },
    // 22
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[15,1]] },
    // 23
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[21,2]] },
    // 24
    { hint: "Suppose D1 is a shaded cell.\nThen D2 and E1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen F1, F2 and F3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F4, E5 and F5 are white cells, since the room at F2 already has its 2 shaded cells.\nThen E3 is a white cell, since this shaded cell already has its two ring neighbours.\nNow a rule is broken.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 25
    { hint: "Suppose E1 is a shaded cell.\nThen E2 and F1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 26
    { hint: "Suppose F1 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 27
    { hint: "Suppose D2 is a shaded cell.\nThen E2 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen E3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen F2 and F3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F4, E5 and F5 are white cells, since the room at F2 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 28
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[16,1]] },
    // 29
    { hint: "Suppose E2 is a shaded cell.\nThen F2 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen F3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so E2 must be a white cell.",
      set: [[10,2]] },
    // 30
    { hint: "Suppose F2 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so F2 must be a white cell.",
      set: [[11,2]] },
    // 31
    { hint: "Suppose F3 is a shaded cell.\nThen E4 is a white cell, since this shaded cell already has its two ring neighbours.\nThen F4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen E5 and F5 are white cells, since the room at F2 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 32
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[22,1]] },
    // 33
    { hint: "Suppose F5 is a white cell.\nThen F4 and E5 are shaded cells, since the room at F2 needs 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 34
    { hint: "Suppose F4 is a white cell.\nThen E5 is a shaded cell, since the room at F2 needs 2 shaded cells.\nThen F6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 35
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[28,2]] },
    // 36
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
