// Marutaringu, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjgsImMiOjgsImciOiIwMDAwMDAwODA4MDgwNzA3MDAwMDAwMDgwODA4MDgwNjAwMDAwMDAwMDEwODA4MDYwMjAxMDEwMTAxMDgwNTA1MDIwMjAyMDIwMzA0MDQwNDAyMDIwMjAyMDMwMzAzMDMwMjAyMDIwMjAzMDMwMzAzMDIwMjAyMDIwMzAzMDMwMyIsIm4iOiItMSwyLDIsLTEsMiwyLC0xLC0xLC0xIn19',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells.",
      set: [[30,1],[31,1]] },
    // 2
    { hint: "Suppose G1 is a white cell.\nThen H1 is a shaded cell, since every room needs at least one shaded cell.\nNow a rule is broken.\nThat is not possible, so G1 must be a shaded cell.",
      set: [[6,1]] },
    // 3
    { hint: "Suppose H2 is a white cell.\nThen H3 is a shaded cell, since every room needs at least one shaded cell.\nThen G3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so H2 must be a shaded cell.",
      set: [[15,1]] },
    // 4
    { hint: "Suppose F1 is a white cell.\nThen G2 and H1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at G1, H1, G2 and H2: The ring is one cell thick: no 2×2 block is all shaded.\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 5
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[11,2]] },
    // 6
    { hint: "Suppose E2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[12,2]] },
    // 7
    { hint: "Suppose F5 is a white cell.\nThen G5 and H5 are shaded cells, since the room at F5 needs 2 shaded cells.\nNow a rule is broken at G4, H4, G5 and H5: The ring is one cell thick: no 2×2 block is all shaded.\nThat is not possible, so F5 must be a shaded cell.",
      set: [[37,1]] },
    // 8
    { hint: "Suppose H3 is a white cell.\nThen H1 and G2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at G1, H1, G2 and H2: The ring is one cell thick: no 2×2 block is all shaded.\nThat is not possible, so H3 must be a shaded cell.",
      set: [[23,1]] },
    // 9
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[22,2]] },
    // 10
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[39,2]] },
    // 11
    { hint: "This room needs 2 shaded cells.",
      set: [[38,1]] },
    // 12
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[29,2]] },
    // 13
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[46,2]] },
    // 14
    { hint: "Suppose H6 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so H6 must be a white cell.",
      set: [[47,2]] },
    // 15
    { hint: "Suppose A8 is a shaded cell.\nThen A7 and B8 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A4: This room already has its 2 shaded cells.\nThat is not possible, so A8 must be a white cell.",
      set: [[56,2]] },
    // 16
    { hint: "Suppose A7 is a shaded cell.\nThen A6 and B7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A4: This room already has its 2 shaded cells.\nThat is not possible, so A7 must be a white cell.",
      set: [[48,2]] },
    // 17
    { hint: "Suppose A6 is a shaded cell.\nThen A5 and B6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A4: This room already has its 2 shaded cells.\nThat is not possible, so A6 must be a white cell.",
      set: [[40,2]] },
    // 18
    { hint: "Suppose A5 is a shaded cell.\nThen A4 and B5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A4: This room already has its 2 shaded cells.\nThat is not possible, so A5 must be a white cell.",
      set: [[32,2]] },
    // 19
    { hint: "Suppose B8 is a shaded cell.\nThen B7 and C8 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A4: This room already has its 2 shaded cells.\nThat is not possible, so B8 must be a white cell.",
      set: [[57,2]] },
    // 20
    { hint: "Suppose B7 is a shaded cell.\nThen B6 and C7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A4: This room already has its 2 shaded cells.\nThat is not possible, so B7 must be a white cell.",
      set: [[49,2]] },
    // 21
    { hint: "Suppose B6 is a shaded cell.\nThen B5 and C6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A4: This room already has its 2 shaded cells.\nThat is not possible, so B6 must be a white cell.",
      set: [[41,2]] },
    // 22
    { hint: "Suppose C8 is a shaded cell.\nThen C7 and D8 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A4: This room already has its 2 shaded cells.\nThat is not possible, so C8 must be a white cell.",
      set: [[58,2]] },
    // 23
    { hint: "Suppose C7 is a shaded cell.\nThen C6 and D7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A4: This room already has its 2 shaded cells.\nThat is not possible, so C7 must be a white cell.",
      set: [[50,2]] },
    // 24
    { hint: "Suppose C6 is a shaded cell.\nThen C5 and D6 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen D5 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken at A4: This room already has its 2 shaded cells.\nThat is not possible, so C6 must be a white cell.",
      set: [[42,2]] },
    // 25
    { hint: "Suppose H8 is a shaded cell.\nThen H7 and G8 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen G7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so H8 must be a white cell.",
      set: [[63,2]] },
    // 26
    { hint: "Suppose H7 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so H7 must be a white cell.",
      set: [[55,2]] },
    // 27
    { hint: "Suppose G7 is a shaded cell.\nThen G8 and F7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F8 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so G7 must be a white cell.",
      set: [[54,2]] },
    // 28
    { hint: "Suppose G8 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so G8 must be a white cell.",
      set: [[62,2]] },
    // 29
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C1 and A3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 30
    { hint: "Suppose H1 is a white cell.\nThen G2 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen F2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen E1, D1 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be a shaded cell.",
      set: [[7,1]] },
    // 31
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[14,2]] },
    // 32
    { hint: "Suppose A2 is a shaded cell.\nThen A3 and B2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen A4 and B4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[8,2]] },
    // 33
    { hint: "Suppose A3 is a shaded cell.\nThen A4 and B3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen B4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so A3 must be a white cell.",
      set: [[16,2]] },
    // 34
    { hint: "Suppose A4 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so A4 must be a white cell.",
      set: [[24,2]] },
    // 35
    { hint: "Suppose B1 is a shaded cell.\nThen B2 and C1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D1 and E1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F2 is a white cell, since this shaded cell already has its two ring neighbours.\nThen B3 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 36
    { hint: "Suppose D8 is a shaded cell.\nThen D7 and E8 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B5, C5, D5 and D6 are white cells, since the room at A4 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so D8 must be a white cell.",
      set: [[59,2]] },
    // 37
    { hint: "Suppose E8 is a shaded cell.\nThen E7 and F8 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F7 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so E8 must be a white cell.",
      set: [[60,2]] },
    // 38
    { hint: "Suppose F8 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so F8 must be a white cell.",
      set: [[61,2]] },
    // 39
    { hint: "Suppose D7 is a shaded cell.\nThen D6 and E7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen B5, C5 and D5 are white cells, since the room at A4 already has its 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so D7 must be a white cell.",
      set: [[51,2]] },
    // 40
    { hint: "Suppose F7 is a shaded cell.\nThen F6 and E7 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E6 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen E5 is a white cell, since this shaded cell already has its two ring neighbours.\nNow a rule is broken.\nThat is not possible, so F7 must be a white cell.",
      set: [[53,2]] },
    // 41
    { hint: "Suppose E7 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so E7 must be a white cell.",
      set: [[52,2]] },
    // 42
    { hint: "Suppose B5 is a shaded cell.\nThen B4 and C5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen D5 and D6 are white cells, since the room at A4 already has its 2 shaded cells.\nThen B3 is a shaded cell, since the ring goes on through these cells: no other way is open.\nNow a rule is broken.\nThat is not possible, so B5 must be a white cell.",
      set: [[33,2]] },
    // 43
    { hint: "Suppose D5 is a white cell.\nThen C5 and D6 are shaded cells, since the room at A4 needs 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so D5 must be a shaded cell.",
      set: [[35,1]] },
    // 44
    { hint: "Suppose B2 is a shaded cell.\nThen B3 and C2 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C3 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C1, D1 and E1 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen F2 is a white cell, since this shaded cell already has its two ring neighbours.\nThen B4 and C4 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E3, D4 and E4 are white cells, since the room at E3 already has its 2 shaded cells.\nThen C5 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen D6 is a white cell, since the room at A4 already has its 2 shaded cells.\nThen E5 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen E6 and F6 are white cells, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[9,2]] },
    // 45
    { hint: "Suppose B3 is a shaded cell.\nThen B4 and C3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so B3 must be a white cell.",
      set: [[17,2]] },
    // 46
    { hint: "Suppose B4 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so B4 must be a white cell.",
      set: [[25,2]] },
    // 47
    { hint: "Suppose C5 is a shaded cell.\nThen D6 is a white cell, since the room at A4 already has its 2 shaded cells.\nThen C4 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen D4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen C3 and E5 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen E4 and E6 are white cells, since this shaded cell already has its two ring neighbours.\nThen E3 is a shaded cell, since the room at E3 needs 2 shaded cells.\nThen D3 and F3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C2 is a white cell, since this shaded cell already has its two ring neighbours.\nThen F2 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen E1 and F6 are white cells, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[34,2]] },
    // 48
    { hint: "This room needs 2 shaded cells.",
      set: [[43,1]] },
    // 49
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[44,1]] },
    // 50
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[36,2]] },
    // 51
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[27,1]] },
    // 52
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[45,1]] },
    // 53
    { hint: "Suppose E4 is a shaded cell.\nThen E3 and C4 are white cells, since the room at E3 already has its 2 shaded cells.\nThen D3 is a white cell, since this shaded cell already has its two ring neighbours.\nNow a rule is broken.\nThat is not possible, so E4 must be a white cell.",
      set: [[28,2]] },
    // 54
    { hint: "Suppose E1 is a white cell.\nThen F2, F3 and E3 are shaded cells, since the ring goes on through these cells: no other way is open.\nThen C4 is a white cell, since the room at E3 already has its 2 shaded cells.\nThen D3 is a shaded cell, since the ring goes on through these cells: no other way is open.\nThen C3 is a white cell, since this shaded cell already has its two ring neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 55
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[3,1]] },
    // 56
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[2,1]] },
    // 57
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[10,1]] },
    // 58
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[13,2]] },
    // 59
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[18,1]] },
    // 60
    { hint: "Suppose F3 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so F3 must be a white cell.",
      set: [[21,2]] },
    // 61
    { hint: "Suppose D3 is a shaded cell.\nThen C4 is a white cell, since the ring is one cell thick: no 2×2 block is all shaded.\nThen E3 is a shaded cell, since the room at E3 needs 2 shaded cells.\nNow a rule is broken.\nThat is not possible, so D3 must be a white cell.",
      set: [[19,2]] },
    // 62
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
