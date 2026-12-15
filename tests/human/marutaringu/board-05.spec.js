// Marutaringu, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjgsImMiOjgsImciOiIwMDA4MDcwNzA2MDYwNjA2MDAwNTA3MDcwNjA2MDYwNjAwMDUwNTA1MDUwNTA1MDYwMTA1MDUwNTA1MDQwNTA0MDEwMzAzMDQwNDA0MDQwNDAxMDIwMzAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyMDIwMiIsIm4iOiItMSwzLDMsLTEsMiwtMSwtMSwtMSwtMSJ9fQ',
  steps: [
    // 1
    { hint: "This room needs 3 shaded cells.",
      set: [[24,1],[32,1],[40,1]] },
    // 2
    { hint: "Every room needs at least one shaded cell.",
      set: [[1,1]] },
    // 3
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[33,2]] },
    // 4
    { hint: "Suppose C1 is a white cell.\nThen B2 and A1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen A2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 5
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[11,2]] },
    // 6
    { hint: "Suppose H1 is a shaded cell.\nThen H2 and G1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen G2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen F1 and H3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 7
    { hint: "Suppose G1 is a shaded cell.\nThen G2 and F1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen E1 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 8
    { hint: "Suppose F1 is a shaded cell.\nThen F2 and E1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D1 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 9
    { hint: "Suppose H2 is a shaded cell.\nThen H3 and G2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen G3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen F2 and H4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H2 must be a white cell.",
      set: [[15,2]] },
    // 10
    { hint: "Suppose A8 is a shaded cell.\nThen A7 and B8 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B6, D6, E6, F6, G6, H6, C7, D7, E7, F7, G7, H7, C8, D8, E8, F8, G8 and H8 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so A8 must be a white cell.",
      set: [[56,2]] },
    // 11
    { hint: "Suppose B8 is a shaded cell.\nThen B7 and C8 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B6, D6, E6, F6, G6, H6, A7, D7, E7, F7, G7, H7, D8, E8, F8, G8 and H8 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so B8 must be a white cell.",
      set: [[57,2]] },
    // 12
    { hint: "Suppose C8 is a shaded cell.\nThen C7 and D8 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B6, D6, E6, F6, G6, H6, A7, B7, E7, F7, G7, H7, E8, F8, G8 and H8 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so C8 must be a white cell.",
      set: [[58,2]] },
    // 13
    { hint: "Suppose D8 is a shaded cell.\nThen D7 and E8 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B6, D6, E6, F6, G6, H6, A7, B7, C7, F7, G7, H7, F8, G8 and H8 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so D8 must be a white cell.",
      set: [[59,2]] },
    // 14
    { hint: "Suppose E8 is a shaded cell.\nThen E7 and F8 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B6, D6, E6, F6, G6, H6, A7, B7, C7, D7, G7, H7, G8 and H8 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so E8 must be a white cell.",
      set: [[60,2]] },
    // 15
    { hint: "Suppose F8 is a shaded cell.\nThen F7 and G8 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen G7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B6, D6, E6, F6, G6, H6, A7, B7, C7, D7, E7, H7 and H8 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so F8 must be a white cell.",
      set: [[61,2]] },
    // 16
    { hint: "Suppose G8 is a shaded cell.\nThen G7 and H8 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen H7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B6, D6, E6, F6, G6, H6, A7, B7, C7, D7, E7 and F7 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so G8 must be a white cell.",
      set: [[62,2]] },
    // 17
    { hint: "Suppose H8 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so H8 must be a white cell.",
      set: [[63,2]] },
    // 18
    { hint: "Suppose H7 is a shaded cell.\nThen H6 and G7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen G6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B6, D6, E6, F6, A7, B7, C7, D7, E7 and F7 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so H7 must be a white cell.",
      set: [[55,2]] },
    // 19
    { hint: "Suppose G7 is a shaded cell.\nThen G6 and F7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B6, D6, E6, H6, A7, B7, C7, D7 and E7 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so G7 must be a white cell.",
      set: [[54,2]] },
    // 20
    { hint: "Suppose F7 is a shaded cell.\nThen F6 and E7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B6, D6, G6, H6, A7, B7, C7 and D7 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so F7 must be a white cell.",
      set: [[53,2]] },
    // 21
    { hint: "Suppose E7 is a shaded cell.\nThen E6 and D7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B6, F6, G6, H6, A7, B7 and C7 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so E7 must be a white cell.",
      set: [[52,2]] },
    // 22
    { hint: "Suppose D7 is a shaded cell.\nThen D6 and C7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B6, E6, F6, G6, H6, A7 and B7 are white cells, since the room at B6 already has its 3 shaded cells.\nThen C5 is a shaded cell, since every room needs at least one shaded cell.\nThen C4 and D5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen E5 is a white cell, since this shaded cell already has its two ring neighbours.\nNow a rule is broken.\nThat is not possible, so D7 must be a white cell.",
      set: [[51,2]] },
    // 23
    { hint: "Suppose H6 is a shaded cell.\nThen H5 and G6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen G5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen H4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen F4, D5, E5 and F5 are white cells, since the room at F4 already has its 2 shaded cells.\nThen F6 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen B6, D6, E6, A7, B7 and C7 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so H6 must be a white cell.",
      set: [[47,2]] },
    // 24
    { hint: "Suppose H5 is a shaded cell.\nThen H4 and G5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen G4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at F4: This room already has its 2 shaded cells.\nThat is not possible, so H5 must be a white cell.",
      set: [[39,2]] },
    // 25
    { hint: "Suppose H3 is a shaded cell.\nThen H4 and G3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen G4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so H3 must be a white cell.",
      set: [[23,2]] },
    // 26
    { hint: "Suppose H4 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so H4 must be a white cell.",
      set: [[31,2]] },
    // 27
    { hint: "Suppose G6 is a shaded cell.\nThen G5 and F6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen G4 and E6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B6, D6, A7, B7 and C7 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so G6 must be a white cell.",
      set: [[46,2]] },
    // 28
    { hint: "Suppose F6 is a shaded cell.\nThen F5 and E6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D6 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen B6, A7, B7 and C7 are white cells, since the room at B6 already has its 3 shaded cells.\nNow a rule is broken.\nThat is not possible, so F6 must be a white cell.",
      set: [[45,2]] },
    // 29
    { hint: "Suppose G5 is a shaded cell.\nThen G4 and F5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D5 and E5 are white cells, since the room at F4 already has its 2 shaded cells.\nThen G3 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow a rule is broken.\nThat is not possible, so G5 must be a white cell.",
      set: [[38,2]] },
    // 30
    { hint: "Suppose F5 is a shaded cell.\nThen F4 and E5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at F4: This room already has its 2 shaded cells.\nThat is not possible, so F5 must be a white cell.",
      set: [[37,2]] },
    // 31
    { hint: "Suppose E5 is a white cell.\nThen F4 and D5 are shaded cells, since the room at F4 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[36,1]] },
    // 32
    { hint: "Suppose E4 is a white cell.\nThen E6 and D5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen F4 is a white cell, since the room at F4 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so E4 must be a shaded cell.",
      set: [[28,1]] },
    // 33
    { hint: "Suppose B3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[17,2]] },
    // 34
    { hint: "Suppose C3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[18,2]] },
    // 35
    { hint: "Suppose F3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[21,2]] },
    // 36
    { hint: "Suppose D3 is a shaded cell.\nThen D4 and E3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at D3, E3, D4 and E4: The ring is one cell thick: no 2×2 block is all shaded.\nThat is not possible, so D3 must be a white cell.",
      set: [[19,2]] },
    // 37
    { hint: "Suppose D4 is a shaded cell.\nThen D5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen F4 is a shaded cell, since the room at F4 needs 2 shaded cells.\nThen C4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow a rule is broken.\nThat is not possible, so D4 must be a white cell.",
      set: [[27,2]] },
    // 38
    { hint: "Suppose A3 is a white cell.\nThen B4, C4 and C5 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[16,1]] },
    // 39
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[8,1]] },
    // 40
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[25,2]] },
    // 41
    { hint: "Suppose C4 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so C4 must be a white cell.",
      set: [[26,2]] },
    // 42
    { hint: "Suppose C6 is a white cell.\nThen C5 is a shaded cell, since every room needs at least one shaded cell.\nNow a rule is broken.\nThat is not possible, so C6 must be a shaded cell.",
      set: [[42,1]] },
    // 43
    { hint: "Suppose D1 is a white cell.\nThen C2 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen B2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen A1 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow a rule is broken.\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 44
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[10,2]] },
    // 45
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[4,1]] },
    // 46
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[12,1]] },
    // 47
    { hint: "Suppose A1 is a white cell.\nThen B2 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 48
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[9,2]] },
    // 49
    { hint: "Suppose F2 is a shaded cell.\nThen E3 is a white cell, since this shaded cell already has its two ring neighbours.\nThen G2, G3, G4 and F4 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D5 is a white cell, since the room at F4 already has its 2 shaded cells.\nThen E6 and D6 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[13,2]] },
    // 50
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[20,1]] },
    // 51
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[29,2]] },
    // 52
    { hint: "This room needs 2 shaded cells.",
      set: [[35,1]] },
    // 53
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[44,2]] },
    // 54
    { hint: "Suppose G2 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so G2 must be a white cell.",
      set: [[14,2]] },
    // 55
    { hint: "Suppose G3 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so G3 must be a white cell.",
      set: [[22,2]] },
    // 56
    { hint: "Suppose G4 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so G4 must be a white cell.",
      set: [[30,2]] },
    // 57
    { hint: "Suppose B6 is a shaded cell.\nThen A7 and B7 are white cells, since this shaded cell already has its two ring neighbours.\nThen D6 and C7 are shaded cells, since the room at B6 needs 3 shaded cells.\nThen C5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so B6 must be a white cell.",
      set: [[41,2]] },
    // 58
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[48,1]] },
    // 59
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[49,1]] },
    // 60
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[50,1]] },
    // 61
    { hint: "This room already has its 3 shaded cells.",
      set: [[43,2]] },
    // 62
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
