// Marutaringu, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMDAwMDAwNjA1MDUwMDAwMDAwMTA0MDQwMDAxMDEwMTAxMDQwMTAxMDIwMjAyMDQwMjAyMDIwMjAzMDMwMjAyMDIwMjAzMDMiLCJuIjoiLTEsLTEsLTEsLTEsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Every room needs at least one shaded cell.",
      set: [[3,1]] },
    // 2
    { hint: "Suppose E1 is a white cell.\nThen F1 is a shaded cell, since every room needs at least one shaded cell.\nThen D2 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B1 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow a rule is broken.\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 3
    { hint: "Suppose A6 is a shaded cell.\nThen A5 and B6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen A4 and C6 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 4
    { hint: "Suppose B6 is a shaded cell.\nThen B5 and C6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D6 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[31,2]] },
    // 5
    { hint: "Suppose C6 is a shaded cell.\nThen C5 and D6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen E6 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[32,2]] },
    // 6
    { hint: "Suppose D6 is a shaded cell.\nThen D5 and E6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen F6, F5 and F4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[33,2]] },
    // 7
    { hint: "Suppose E6 is a shaded cell.\nThen E5 and F6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so E6 must be a white cell.",
      set: [[34,2]] },
    // 8
    { hint: "Suppose F6 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so F6 must be a white cell.",
      set: [[35,2]] },
    // 9
    { hint: "Suppose E5 is a white cell.\nThen F5 is a shaded cell, since every room needs at least one shaded cell.\nNow a rule is broken.\nThat is not possible, so E5 must be a shaded cell.",
      set: [[28,1]] },
    // 10
    { hint: "Suppose D5 is a white cell.\nThen E4 and F5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so D5 must be a shaded cell.",
      set: [[27,1]] },
    // 11
    { hint: "Suppose C4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[20,2]] },
    // 12
    { hint: "Suppose E4 is a shaded cell.\nThen D4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C5 and B5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F5 is a white cell, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 13
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[29,1]] },
    // 14
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[23,1]] },
    // 15
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[17,1]] },
    // 16
    { hint: "Suppose F1 is a white cell.\nThen E2 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen D2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C1 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 17
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[10,2]] },
    // 18
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[11,1]] },
    // 19
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[16,2]] },
    // 20
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C1 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen C2 and D2 are white cells, since this shaded cell already has its two ring neighbours.\nThen A3 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 21
    { hint: "Suppose B1 is a shaded cell.\nThen B2 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D2 is a white cell, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 22
    { hint: "Suppose A2 is a shaded cell.\nThen A3 and B2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C2 and A4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[6,2]] },
    // 23
    { hint: "Suppose A3 is a shaded cell.\nThen A4 and B3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen A5, B5 and C5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D4 is a white cell, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 24
    { hint: "Suppose A5 is a shaded cell.\nThen A4 and B5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 25
    { hint: "Suppose A4 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 26
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[2,1]] },
    // 27
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[8,1]] },
    // 28
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[9,2]] },
    // 29
    { hint: "Suppose B2 is a shaded cell.\nThen B3 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen C3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B4, B5 and C5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D4 is a white cell, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[7,2]] },
    // 30
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[14,1]] },
    // 31
    { hint: "Suppose B3 is a shaded cell.\nThen B4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen D3 is a white cell, since this shaded cell already has its two ring neighbours.\nThen B5 and C5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D4 is a white cell, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[13,2]] },
    // 32
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[15,1]] },
    // 33
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
