// Marutaringu, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjcsImMiOjcsImciOiIwMTAxMDgwODA4MDgwNTAxMDEwMTA4MDgwODA1MDEwMTAwMDgwNzA3MDUwMTAxMDAwMDA3MDcwNTAxMDEwMDAwMDYwNjA1MDEwMTAyMDMwMzAzMDUwMjAyMDIwMzAzMDQwNCIsIm4iOiItMSwyLC0xLC0xLC0xLC0xLC0xLC0xLDEifX0',
  steps: [
    // 1
    { hint: "Suppose F7 is a white cell.\nThen G7 is a shaded cell, since every room needs at least one shaded cell.\nNow a rule is broken.\nThat is not possible, so F7 must be a shaded cell.",
      set: [[47,1]] },
    // 2
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A1: This room already has its 2 shaded cells.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 3
    { hint: "Suppose A2 is a shaded cell.\nThen A3 and B2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A1: This room already has its 2 shaded cells.\nThat is not possible, so A2 must be a white cell.",
      set: [[7,2]] },
    // 4
    { hint: "Suppose A3 is a shaded cell.\nThen A4 and B3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A1: This room already has its 2 shaded cells.\nThat is not possible, so A3 must be a white cell.",
      set: [[14,2]] },
    // 5
    { hint: "Suppose A4 is a shaded cell.\nThen A5 and B4 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A1: This room already has its 2 shaded cells.\nThat is not possible, so A4 must be a white cell.",
      set: [[21,2]] },
    // 6
    { hint: "Suppose A5 is a shaded cell.\nThen A6 and B5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A1: This room already has its 2 shaded cells.\nThat is not possible, so A5 must be a white cell.",
      set: [[28,2]] },
    // 7
    { hint: "Suppose A7 is a shaded cell.\nThen A6 and B7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so A7 must be a white cell.",
      set: [[42,2]] },
    // 8
    { hint: "Suppose A6 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so A6 must be a white cell.",
      set: [[35,2]] },
    // 9
    { hint: "Suppose E7 is a white cell.\nThen F6 and G7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen G6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so E7 must be a shaded cell.",
      set: [[46,1]] },
    // 10
    { hint: "Suppose D6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[38,2]] },
    // 11
    { hint: "Suppose F6 is a shaded cell.\nThen E6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D7 and C7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen G7 is a white cell, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[40,2]] },
    // 12
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[48,1]] },
    // 13
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[41,1]] },
    // 14
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[34,1]] },
    // 15
    { hint: "Suppose D1 is a shaded cell.\nThen C1, E1, F1, D2, E2, F2 and D3 are white cells, since the room at C1 already has its 1 shaded cells.\nNow a rule is broken.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 16
    { hint: "Suppose E1 is a shaded cell.\nThen C1, F1, D2, E2, F2 and D3 are white cells, since the room at C1 already has its 1 shaded cells.\nNow a rule is broken.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 17
    { hint: "Suppose F1 is a shaded cell.\nThen C1, D2, E2, F2 and D3 are white cells, since the room at C1 already has its 1 shaded cells.\nNow a rule is broken.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 18
    { hint: "Suppose G1 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 19
    { hint: "Suppose D2 is a shaded cell.\nThen C1, E2, F2 and D3 are white cells, since the room at C1 already has its 1 shaded cells.\nNow a rule is broken.\nThat is not possible, so D2 must be a white cell.",
      set: [[10,2]] },
    // 20
    { hint: "Suppose E2 is a shaded cell.\nThen C1, F2 and D3 are white cells, since the room at C1 already has its 1 shaded cells.\nNow a rule is broken.\nThat is not possible, so E2 must be a white cell.",
      set: [[11,2]] },
    // 21
    { hint: "Suppose F2 is a shaded cell.\nThen C1 and D3 are white cells, since the room at C1 already has its 1 shaded cells.\nThen F3 and G2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen G3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so F2 must be a white cell.",
      set: [[12,2]] },
    // 22
    { hint: "Suppose G2 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 23
    { hint: "Suppose B1 is a shaded cell.\nThen B2 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B3, B4, B5 and B6 are white cells, since the room at A1 already has its 2 shaded cells.\nThen D3 is a white cell, since the room at C1 already has its 1 shaded cells.\nNow a rule is broken.\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 24
    { hint: "Suppose C1 is a shaded cell.\nThen D3 is a white cell, since the room at C1 already has its 1 shaded cells.\nNow a rule is broken.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 25
    { hint: "This room needs 1 shaded cells.",
      set: [[17,1]] },
    // 26
    { hint: "Suppose B2 is a shaded cell.\nThen B3 and C2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A1: This room already has its 2 shaded cells.\nThat is not possible, so B2 must be a white cell.",
      set: [[8,2]] },
    // 27
    { hint: "Suppose C2 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so C2 must be a white cell.",
      set: [[9,2]] },
    // 28
    { hint: "Suppose B3 is a shaded cell.\nThen B4 and C3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B5 and B6 are white cells, since the room at A1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so B3 must be a white cell.",
      set: [[15,2]] },
    // 29
    { hint: "Suppose B5 is a white cell.\nThen B4 and B6 are shaded cells, since the room at A1 needs 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so B5 must be a shaded cell.",
      set: [[29,1]] },
    // 30
    { hint: "Suppose C5 is a white cell.\nThen B4 and B6 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at A1: This room already has its 2 shaded cells.\nThat is not possible, so C5 must be a shaded cell.",
      set: [[30,1]] },
    // 31
    { hint: "Suppose D4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[24,2]] },
    // 32
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[16,1],[18,1]] },
    // 33
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[23,1]] },
    // 34
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[22,2]] },
    // 35
    { hint: "This room needs 2 shaded cells.",
      set: [[36,1]] },
    // 36
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[37,2]] },
    // 37
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[31,2]] },
    // 38
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[43,1]] },
    // 39
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[44,1]] },
    // 40
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[45,1]] },
    // 41
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[39,2]] },
    // 42
    { hint: "Suppose F4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[26,2]] },
    // 43
    { hint: "Suppose E5 is a white cell.\nThen F5 is a shaded cell, since every room needs at least one shaded cell.\nNow a rule is broken.\nThat is not possible, so E5 must be a shaded cell.",
      set: [[32,1]] },
    // 44
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[25,1],[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
