// Marutaringu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjcsImMiOjcsImciOiIwMDAwMDkwOTA4MDgwODAwMDAwMDA3MDgwODA4MDEwMTAxMDcwNzA3MDcwMTAyMDIwMjAyMDYwNjAxMDMwMzAzMDMwNjA1MDEwMzAzMDQwNDA0MDUwNDA0MDQwNDA0MDQwNSIsIm4iOiIyLDIsLTEsMiwyLC0xLDIsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A1: This room already has its 2 shaded cells.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 2
    { hint: "Suppose D1 is a white cell.\nThen C1 is a shaded cell, since every room needs at least one shaded cell.\nThen C2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen A2 is a white cell, since the room at A1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 3
    { hint: "Suppose A2 is a shaded cell.\nThen A3 and B2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B1 and C2 are white cells, since the room at A1 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so A2 must be a white cell.",
      set: [[7,2]] },
    // 4
    { hint: "Suppose B2 is a white cell.\nThen B1 and C2 are shaded cells, since the room at A1 needs 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so B2 must be a shaded cell.",
      set: [[8,1]] },
    // 5
    { hint: "Suppose A3 is a shaded cell.\nThen A4 and B3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A3: This room already has its 2 shaded cells.\nThat is not possible, so A3 must be a white cell.",
      set: [[14,2]] },
    // 6
    { hint: "Suppose B3 is a white cell.\nThen B1 and C2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C1 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A1: This room already has its 2 shaded cells.\nThat is not possible, so B3 must be a shaded cell.",
      set: [[15,1]] },
    // 7
    { hint: "Suppose A4 is a shaded cell.\nThen C3, A5 and A6 are white cells, since the room at A3 already has its 2 shaded cells.\nThen B4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow a rule is broken.\nThat is not possible, so A4 must be a white cell.",
      set: [[21,2]] },
    // 8
    { hint: "Suppose A5 is a shaded cell.\nThen C3 and A6 are white cells, since the room at A3 already has its 2 shaded cells.\nThen B4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow a rule is broken.\nThat is not possible, so A5 must be a white cell.",
      set: [[28,2]] },
    // 9
    { hint: "Suppose C3 is a white cell.\nThen A6 is a shaded cell, since the room at A3 needs 2 shaded cells.\nThen B4, A7 and B6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so C3 must be a shaded cell.",
      set: [[16,1]] },
    // 10
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[9,2]] },
    // 11
    { hint: "This room needs 2 shaded cells.",
      set: [[1,1]] },
    // 12
    { hint: "This room already has its 2 shaded cells.",
      set: [[35,2]] },
    // 13
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[2,1]] },
    // 14
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[22,2]] },
    // 15
    { hint: "Suppose A7 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so A7 must be a white cell.",
      set: [[42,2]] },
    // 16
    { hint: "Suppose B5 is a shaded cell.\nThen B6 and C5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at B5: This room already has its 2 shaded cells.\nThat is not possible, so B5 must be a white cell.",
      set: [[29,2]] },
    // 17
    { hint: "Suppose F4 is a white cell.\nThen G4 and F5 are shaded cells, since the room at F4 needs 2 shaded cells.\nThen G3 and G5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen G6 is a white cell, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[26,1]] },
    // 18
    { hint: "Suppose G1 is a shaded cell.\nThen G2 and F1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen E1 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen D2 and E2 are white cells, since this shaded cell already has its two ring neighbours.\nThen G3 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 19
    { hint: "Suppose F1 is a shaded cell.\nThen F2 and E1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D2 is a white cell, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 20
    { hint: "Suppose B7 is a shaded cell.\nThen B6 and C7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D6, E6, F6, D7, E7 and F7 are white cells, since the room at D6 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so B7 must be a white cell.",
      set: [[43,2]] },
    // 21
    { hint: "Suppose B6 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so B6 must be a white cell.",
      set: [[36,2]] },
    // 22
    { hint: "Suppose G7 is a shaded cell.\nThen G6 and F7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen G5 and E7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D6, E6, C7 and D7 are white cells, since the room at D6 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so G7 must be a white cell.",
      set: [[48,2]] },
    // 23
    { hint: "Suppose G5 is a white cell.\nThen G6 is a shaded cell, since every room needs at least one shaded cell.\nNow a rule is broken.\nThat is not possible, so G5 must be a shaded cell.",
      set: [[34,1]] },
    // 24
    { hint: "Suppose G6 is a white cell.\nThen G4 and F5 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at F4, G4, F5 and G5: The ring is one cell thick: no 2×2 block is all shaded.\nThat is not possible, so G6 must be a shaded cell.",
      set: [[41,1]] },
    // 25
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[40,1]] },
    // 26
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[33,2]] },
    // 27
    { hint: "This room needs 2 shaded cells.",
      set: [[27,1]] },
    // 28
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[20,2]] },
    // 29
    { hint: "Suppose G2 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 30
    { hint: "Suppose E6 is a white cell.\nThen F7 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen D6, C7, D7 and E7 are white cells, since the room at D6 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 31
    { hint: "This room already has its 2 shaded cells.",
      set: [[38,2],[44,2],[45,2],[46,2],[47,2]] },
    // 32
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[32,1]] },
    // 33
    { hint: "Suppose C5 is a shaded cell.\nThen D5 and C6 are white cells, since the room at B5 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so C5 must be a white cell.",
      set: [[30,2]] },
    // 34
    { hint: "Suppose F3 is a white cell.\nThen E4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen E3, D4 and D5 are white cells, since this shaded cell already has its two ring neighbours.\nThen C6 is a shaded cell, since the room at B5 needs 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so F3 must be a shaded cell.",
      set: [[19,1]] },
    // 35
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[25,2]] },
    // 36
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[31,1]] },
    // 37
    { hint: "This room already has its 2 shaded cells.",
      set: [[37,2]] },
    // 38
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[24,1]] },
    // 39
    { hint: "Suppose E1 is a white cell.\nThen D2 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 40
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[10,2]] },
    // 41
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[11,1]] },
    // 42
    { hint: "Suppose F2 is a shaded cell.\nThen E3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[12,2]] },
    // 43
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[18,1]] },
    // 44
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[17,2]] },
    // 45
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
