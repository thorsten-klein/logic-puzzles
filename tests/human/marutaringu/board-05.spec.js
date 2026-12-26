// Marutaringu, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjgsImMiOjgsImciOiIwMDAwMDAwMDA5MDkwOTA4MDAwMTAwMDAwOTA5MDgwODAxMDEwMTAxMDIwMjA4MDgwMTAxMDEwMTAyMDIwMzA3MDEwMTAxMDMwMzAzMDMwNzAxMDQwNDA0MDMwMzA2MDYwMTA0MDQwNDA0MDQwNjA2MDEwNDA0MDQwNDA0MDUwNSIsIm4iOiIyLC0xLC0xLC0xLC0xLDIsLTEsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells.",
      set: [[62,1],[63,1]] },
    // 2
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[55,1]] },
    // 3
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[54,2]] },
    // 4
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[47,1]] },
    // 5
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[61,1]] },
    // 6
    { hint: "Suppose B6 is a shaded cell.\nNow the shaded cells of the room at B6 are not in one straight line. So B6 is a white cell.",
      set: [[41,2]] },
    // 7
    { hint: "Suppose C6 is a shaded cell.\nNow the shaded cells of the room at B6 are not in one straight line. So C6 is a white cell.",
      set: [[42,2]] },
    // 8
    { hint: "Suppose D6 is a shaded cell.\nNow the shaded cells of the room at B6 are not in one straight line. So D6 is a white cell.",
      set: [[43,2]] },
    // 9
    { hint: "Suppose G6 is a shaded cell.\nNow the shaded cells of the room at G6 are not in one straight line. So G6 is a white cell.",
      set: [[46,2]] },
    // 10
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[39,1]] },
    // 11
    { hint: "Suppose B7 is a shaded cell.\nNow the shaded cells of the room at B6 are not in one straight line. So B7 is a white cell.",
      set: [[49,2]] },
    // 12
    { hint: "Suppose C7 is a shaded cell.\nNow the shaded cells of the room at B6 are not in one straight line. So C7 is a white cell.",
      set: [[50,2]] },
    // 13
    { hint: "Suppose D7 is a shaded cell.\nNow the shaded cells of the room at B6 are not in one straight line. So D7 is a white cell.",
      set: [[51,2]] },
    // 14
    { hint: "Suppose E7 is a shaded cell.\nNow the shaded cells of the room at B6 are not in one straight line. So E7 is a white cell.",
      set: [[52,2]] },
    // 15
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at A1: This room already has its 2 shaded cells. So A1 is a white cell.",
      set: [[0,2]] },
    // 16
    { hint: "Suppose A2 is a shaded cell.\nThen A3 and B2 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at B2 are not in one straight line. So A2 is a white cell.",
      set: [[8,2]] },
    // 17
    { hint: "Suppose A3 is a shaded cell.\nThen A4 and B3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at B2 are not in one straight line. So A3 is a white cell.",
      set: [[16,2]] },
    // 18
    { hint: "Suppose A4 is a shaded cell.\nThen A5 and B4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at B2 are not in one straight line. So A4 is a white cell.",
      set: [[24,2]] },
    // 19
    { hint: "Suppose A5 is a shaded cell.\nThen A6 and B5 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at B2 are not in one straight line. So A5 is a white cell.",
      set: [[32,2]] },
    // 20
    { hint: "Suppose A6 is a shaded cell.\nNow A6 can not get two ring neighbours. So A6 is a white cell.",
      set: [[40,2]] },
    // 21
    { hint: "Suppose A7 is a shaded cell.\nNow A7 can not get two ring neighbours. So A7 is a white cell.",
      set: [[48,2]] },
    // 22
    { hint: "Suppose A8 is a shaded cell.\nNow A8 can not get two ring neighbours. So A8 is a white cell.",
      set: [[56,2]] },
    // 23
    { hint: "Suppose B8 is a shaded cell.\nNow B8 can not get two ring neighbours. So B8 is a white cell.",
      set: [[57,2]] },
    // 24
    { hint: "Suppose C8 is a shaded cell.\nNow C8 can not get two ring neighbours. So C8 is a white cell.",
      set: [[58,2]] },
    // 25
    { hint: "Suppose D8 is a shaded cell.\nNow D8 can not get two ring neighbours. So D8 is a white cell.",
      set: [[59,2]] },
    // 26
    { hint: "Suppose E8 is a shaded cell.\nNow E8 can not get two ring neighbours. So E8 is a white cell.",
      set: [[60,2]] },
    // 27
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[53,1]] },
    // 28
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[45,1]] },
    // 29
    { hint: "Suppose G4 is a shaded cell.\nNow the shaded cells of the room at G4 are not in one straight line. So G4 is a white cell.",
      set: [[30,2]] },
    // 30
    { hint: "Suppose D5 is a shaded cell.\nNow the shaded cells of the room at G4 are not in one straight line. So D5 is a white cell.",
      set: [[35,2]] },
    // 31
    { hint: "Suppose E5 is a shaded cell.\nNow the shaded cells of the room at G4 are not in one straight line. So E5 is a white cell.",
      set: [[36,2]] },
    // 32
    { hint: "Suppose G5 is a shaded cell.\nNow the shaded cells of the room at G4 are not in one straight line. So G5 is a white cell.",
      set: [[38,2]] },
    // 33
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[31,1]] },
    // 34
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[23,1]] },
    // 35
    { hint: "Suppose G2 is a shaded cell.\nNow the shaded cells of the room at H1 are not in one straight line. So G2 is a white cell.",
      set: [[14,2]] },
    // 36
    { hint: "Suppose E6 is a shaded cell.\nNow E6 can not get two ring neighbours. So E6 is a white cell.",
      set: [[44,2]] },
    // 37
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[37,1]] },
    // 38
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[29,1]] },
    // 39
    { hint: "Suppose E3 is a shaded cell.\nNow the shaded cells of the room at E3 are not in one straight line. So E3 is a white cell.",
      set: [[20,2]] },
    // 40
    { hint: "Suppose B5 is a shaded cell.\nThen B4 and C5 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at B2 are not in one straight line. So B5 is a white cell.",
      set: [[33,2]] },
    // 41
    { hint: "Suppose C5 is a shaded cell.\nNow C5 can not get two ring neighbours. So C5 is a white cell.",
      set: [[34,2]] },
    // 42
    { hint: "Suppose B4 is a shaded cell.\nThen B3 and C4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at B2 are not in one straight line. So B4 is a white cell.",
      set: [[25,2]] },
    // 43
    { hint: "Suppose B3 is a shaded cell.\nThen B2 and C3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at B2 are not in one straight line. So B3 is a white cell.",
      set: [[17,2]] },
    // 44
    { hint: "Suppose B2 is a shaded cell.\nThen B1 and C2 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So B2 is a white cell.",
      set: [[9,2]] },
    // 45
    { hint: "Suppose B1 is a shaded cell.\nNow B1 can not get two ring neighbours. So B1 is a white cell.",
      set: [[1,2]] },
    // 46
    { hint: "Suppose C1 is a shaded cell.\nThen C2 and D1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at A1: This room already has its 2 shaded cells. So C1 is a white cell.",
      set: [[2,2]] },
    // 47
    { hint: "Suppose D2 is a white cell.\nThen D1 and C2 are shaded cells, since the room at A1 needs 2 shaded cells.\nNow D1 can not get two ring neighbours. So D2 is a shaded cell.",
      set: [[11,1]] },
    // 48
    { hint: "Suppose C4 is a shaded cell.\nThen C3 and D4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at B2 are not in one straight line. So C4 is a white cell.",
      set: [[26,2]] },
    // 49
    { hint: "Suppose C3 is a shaded cell.\nThen C2 and D3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at C2, D2, C3 and D3: The ring is one cell thick: no 2×2 block is all shaded. So C3 is a white cell.",
      set: [[18,2]] },
    // 50
    { hint: "Suppose C2 is a shaded cell.\nNow C2 can not get two ring neighbours. So C2 is a white cell.",
      set: [[10,2]] },
    // 51
    { hint: "This room needs 2 shaded cells.",
      set: [[3,1]] },
    // 52
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[4,1]] },
    // 53
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[12,2]] },
    // 54
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[5,1]] },
    // 55
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[19,1]] },
    // 56
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[27,1]] },
    // 57
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[28,1]] },
    // 58
    { hint: "This shaded cell already has its two ring neighbours.",
      set: [[21,2]] },
    // 59
    { hint: "Suppose F2 is a shaded cell.\nNow the shaded cells of the room at E1 are not in one straight line. So F2 is a white cell.",
      set: [[13,2]] },
    // 60
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[6,1]] },
    // 61
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[7,1]] },
    // 62
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
