// Marutaringu, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjcsImMiOjcsImciOiIwMDA3MDcwNzA3MDcwNTAwMDAwMDA3MDcwNzA1MDAwNzA3MDcwNzA1MDUwMDA3MDYwNjA1MDUwNTAxMDYwNjA2MDUwNTA1MDEwMzAzMDMwNDA1MDQwMjAyMDMwMzA0MDQwNCIsIm4iOiItMSwtMSwtMSwtMSwtMSwtMSwtMSwyIn19',
  steps: [
    // 1
    { hint: "Suppose B7 is a white cell.\nThen A7 is a shaded cell, since every room needs at least one shaded cell.\nNow a rule is broken.\nThat is not possible, so B7 must be a shaded cell.",
      set: [[43,1]] },
    // 2
    { hint: "Suppose A5 is a white cell.\nThen A6 is a shaded cell, since every room needs at least one shaded cell.\nThen A7 and B6 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at A6, B6, A7 and B7: The ring is one cell thick: no 2×2 block is all shaded.\nThat is not possible, so A5 must be a shaded cell.",
      set: [[28,1]] },
    // 3
    { hint: "Suppose A7 is a white cell.\nThen B6 and C7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D7 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a shaded cell.",
      set: [[42,1]] },
    // 4
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[35,1]] },
    // 5
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[36,2]] },
    // 6
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[44,1]] },
    // 7
    { hint: "Suppose D6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[38,2]] },
    // 8
    { hint: "Suppose G7 is a shaded cell.\nThen G6 and F7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen G5 and E7 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a white cell.",
      set: [[48,2]] },
    // 9
    { hint: "Suppose G6 is a shaded cell.\nThen G5 and F6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen G4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a white cell.",
      set: [[41,2]] },
    // 10
    { hint: "Suppose G5 is a shaded cell.\nThen G4 and F5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen G3 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a white cell.",
      set: [[34,2]] },
    // 11
    { hint: "Suppose G4 is a shaded cell.\nThen G3 and F4 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen G2 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a white cell.",
      set: [[27,2]] },
    // 12
    { hint: "Suppose G1 is a shaded cell.\nThen G2 and F1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen E1 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen B1, C1, D1, D2, E2, B3, C3, D3, E3 and B4 are white cells, since the room at B1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 13
    { hint: "Suppose F1 is a shaded cell.\nThen F2 and E1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at B1: This room already has its 2 shaded cells.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 14
    { hint: "Suppose E1 is a shaded cell.\nThen E2 and D1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at B1: This room already has its 2 shaded cells.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 15
    { hint: "Suppose D1 is a shaded cell.\nThen D2 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at B1: This room already has its 2 shaded cells.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 16
    { hint: "Suppose G3 is a shaded cell.\nThen G2 and F3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so G3 must be a white cell.",
      set: [[20,2]] },
    // 17
    { hint: "Suppose G2 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 18
    { hint: "Suppose F2 is a shaded cell.\nThen F3 and E2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B1, C1, D2, B3, C3, D3 and B4 are white cells, since the room at B1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so F2 must be a white cell.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose E2 is a shaded cell.\nThen E3 and D2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at B1: This room already has its 2 shaded cells.\nThat is not possible, so E2 must be a white cell.",
      set: [[11,2]] },
    // 20
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C1 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen D2, B3, C3, D3, E3 and B4 are white cells, since the room at B1 already has its 2 shaded cells.\nThen C2 and A3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 21
    { hint: "Suppose A2 is a shaded cell.\nThen A3 and B2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen A4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen B4 and B5 are white cells, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[7,2]] },
    // 22
    { hint: "Suppose B1 is a shaded cell.\nThen B2 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D2, B3, C3, D3, E3 and B4 are white cells, since the room at B1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 23
    { hint: "Suppose C1 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 24
    { hint: "Suppose B2 is a shaded cell.\nThen B3 and C2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D2 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen D3, E3 and B4 are white cells, since the room at B1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so B2 must be a white cell.",
      set: [[8,2]] },
    // 25
    { hint: "Suppose C2 is a shaded cell.\nThen C3 and D2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B3, E3 and B4 are white cells, since the room at B1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so C2 must be a white cell.",
      set: [[9,2]] },
    // 26
    { hint: "Suppose D2 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so D2 must be a white cell.",
      set: [[10,2]] },
    // 27
    { hint: "Suppose A4 is a white cell.\nThen A3 is a shaded cell, since every room needs at least one shaded cell.\nNow a rule is broken.\nThat is not possible, so A4 must be a shaded cell.",
      set: [[21,1]] },
    // 28
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[29,2]] },
    // 29
    { hint: "Suppose F3 is a shaded cell.\nThen F4 and E3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D3 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen B3, C3 and B4 are white cells, since the room at B1 already has its 2 shaded cells.\nThen D4 and A3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken.\nThat is not possible, so F3 must be a white cell.",
      set: [[19,2]] },
    // 30
    { hint: "Suppose F4 is a shaded cell.\nThen F5 and E4 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen F6 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[26,2]] },
    // 31
    { hint: "Suppose E3 is a shaded cell.\nThen E4 and D3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B3, C3 and B4 are white cells, since the room at B1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so E3 must be a white cell.",
      set: [[18,2]] },
    // 32
    { hint: "Suppose D3 is a shaded cell.\nThen D4 and C3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B3 and B4 are white cells, since the room at B1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so D3 must be a white cell.",
      set: [[17,2]] },
    // 33
    { hint: "Suppose B3 is a white cell.\nThen C3 and B4 are shaded cells, since the room at B1 needs 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so B3 must be a shaded cell.",
      set: [[15,1]] },
    // 34
    { hint: "Suppose C3 is a white cell.\nThen B4 is a shaded cell, since the room at B1 needs 2 shaded cells.\nThen A3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so C3 must be a shaded cell.",
      set: [[16,1]] },
    // 35
    { hint: "This room already has its 2 shaded cells.",
      set: [[22,2]] },
    // 36
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[14,1]] },
    // 37
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[23,1]] },
    // 38
    { hint: "Suppose D5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[31,2]] },
    // 39
    { hint: "Suppose F5 is a shaded cell.\nThen F6 and E5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen E4 and D4 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C5 is a white cell, since this shaded cell already has its two ring neighbours.\nThen F7, E7 and D7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C6 is a white cell, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[33,2]] },
    // 40
    { hint: "Suppose F7 is a shaded cell.\nThen F6 and E7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so F7 must be a white cell.",
      set: [[47,2]] },
    // 41
    { hint: "Suppose F6 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so F6 must be a white cell.",
      set: [[40,2]] },
    // 42
    { hint: "Suppose E4 is a white cell.\nThen E5 is a shaded cell, since every room needs at least one shaded cell.\nNow a rule is broken.\nThat is not possible, so E4 must be a shaded cell.",
      set: [[25,1]] },
    // 43
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[32,1],[24,1]] },
    // 44
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[30,2]] },
    // 45
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[39,1]] },
    // 46
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[46,1]] },
    // 47
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[45,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
