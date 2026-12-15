// Marutaringu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjcsImMiOjcsImciOiIwMTAxMDEwMTAwMDYwNjAxMDEwMTAxMDAwNjA1MDEwMTAxMDEwMDA1MDUwMTAxMDEwMTAyMDIwNTAyMDIwMjAyMDIwMjA0MDMwMjAyMDIwMjAyMDQwMzAzMDMwMzAzMDMwNCIsIm4iOiIyLC0xLDMsLTEsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Suppose E2 is a white cell.\nThen E1 and E3 are shaded cells, since the room at E1 needs 2 shaded cells.\nThen D1 and F1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[11,1]] },
    // 2
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C1 and A3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 3
    { hint: "Suppose B1 is a shaded cell.\nThen B2 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D1 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 4
    { hint: "Suppose A2 is a shaded cell.\nThen A3 and B2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C2 and A4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[7,2]] },
    // 5
    { hint: "Suppose B2 is a shaded cell.\nThen B3 and C2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[8,2]] },
    // 6
    { hint: "Suppose A3 is a shaded cell.\nThen A4 and B3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C3 and A5 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[14,2]] },
    // 7
    { hint: "Suppose B3 is a shaded cell.\nThen B4 and C3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[15,2]] },
    // 8
    { hint: "Suppose A7 is a shaded cell.\nThen A6 and B7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen A5 and C7 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[42,2]] },
    // 9
    { hint: "Suppose A4 is a shaded cell.\nThen A5 and B4 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C4, A6 and B6 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[21,2]] },
    // 10
    { hint: "Suppose A5 is a shaded cell.\nThen A6 and B5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so A5 must be a white cell.",
      set: [[28,2]] },
    // 11
    { hint: "Suppose A6 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so A6 must be a white cell.",
      set: [[35,2]] },
    // 12
    { hint: "Suppose C1 is a shaded cell.\nThen C2 and D1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen E1 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen E3 is a white cell, since the room at E1 already has its 2 shaded cells.\nThen F1 is a white cell, since this shaded cell already has its two ring neighbours.\nThen C3 and F2 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 13
    { hint: "Suppose D1 is a shaded cell.\nThen D2 and E1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at D1, E1, D2 and E2: The ring is one cell thick: no 2×2 block is all shaded.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 14
    { hint: "Suppose C2 is a shaded cell.\nThen C3 and D2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[9,2]] },
    // 15
    { hint: "Suppose C3 is a shaded cell.\nThen C4 and D3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[16,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[4,1]] },
    // 17
    { hint: "This room already has its 2 shaded cells.",
      set: [[18,2]] },
    // 18
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[5,1]] },
    // 19
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[12,2]] },
    // 20
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[6,1]] },
    // 21
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[13,1]] },
    // 22
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[10,1]] },
    // 23
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[17,1]] },
    // 24
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[20,1]] },
    // 25
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[24,1]] },
    // 26
    { hint: "Suppose F3 is a shaded cell.\nThen F4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen G4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[19,2]] },
    // 27
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[27,1]] },
    // 28
    { hint: "Suppose C4 is a shaded cell.\nThen D5 and E4 are white cells, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[23,2]] },
    // 29
    { hint: "Suppose B4 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so B4 must be a white cell.",
      set: [[22,2]] },
    // 30
    { hint: "Suppose B5 is a shaded cell.\nThen B6 and C5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen E4, F4, D5, E5, F5, D6, E6 and F6 are white cells, since the room at E4 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so B5 must be a white cell.",
      set: [[29,2]] },
    // 31
    { hint: "Suppose B6 is a shaded cell.\nThen B7 and C6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so B6 must be a white cell.",
      set: [[36,2]] },
    // 32
    { hint: "Suppose B7 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so B7 must be a white cell.",
      set: [[43,2]] },
    // 33
    { hint: "Suppose C5 is a shaded cell.\nThen C6 and D5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen E4, F4, E5, F5, E6 and F6 are white cells, since the room at E4 already has its 3 shaded cells.\nThen G5, G6, C7, G7, D7, E7 and F7 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[30,2]] },
    // 34
    { hint: "Suppose C6 is a shaded cell.\nThen C7 and D6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so C6 must be a white cell.",
      set: [[37,2]] },
    // 35
    { hint: "Suppose C7 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so C7 must be a white cell.",
      set: [[44,2]] },
    // 36
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[25,1]] },
    // 37
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[31,2]] },
    // 38
    { hint: "Suppose F5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[33,2]] },
    // 39
    { hint: "Suppose F6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[40,2]] },
    // 40
    { hint: "Suppose D7 is a shaded cell.\nThen D6 and E7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so D7 must be a white cell.",
      set: [[45,2]] },
    // 41
    { hint: "Suppose D6 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so D6 must be a white cell.",
      set: [[38,2]] },
    // 42
    { hint: "Suppose E7 is a white cell.\nThen F7 is a shaded cell, since every room needs at least one shaded cell.\nNow a rule is broken.\nThat is not possible, so E7 must be a shaded cell.",
      set: [[46,1]] },
    // 43
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[39,1],[47,1]] },
    // 44
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[32,1]] },
    // 45
    { hint: "This room already has its 3 shaded cells.",
      set: [[26,2]] },
    // 46
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[34,1]] },
    // 47
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[41,1]] },
    // 48
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
