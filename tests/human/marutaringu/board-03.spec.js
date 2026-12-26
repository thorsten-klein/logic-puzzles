// Marutaringu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('marutaringu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWFydXRhcmluZ3UiLCJkIjp7InIiOjcsImMiOjcsImciOiIwMTAxMDAwMDAwMDcwNzAxMDEwMDAwMDAwMDA2MDEwMTAxMDEwMDAwMDYwMTAxMDEwMTAyMDYwNjAxMDEwMjAyMDIwNjA1MDEwMzAzMDMwMzA0MDUwMzAzMDMwMzAzMDQwNCIsIm4iOiItMSwtMSwyLC0xLDIsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So A1 is a white cell.",
      set: [[0,2]] },
    // 2
    { hint: "Suppose F1 is a white cell.\nThen G1 is a shaded cell, since every room needs at least one shaded cell.\nNow G1 can not get two ring neighbours. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 3
    { hint: "Suppose G1 is a white cell.\nThen F2 and E1 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at C1 are not in one straight line. So G1 is a shaded cell.",
      set: [[6,1]] },
    // 4
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[13,1]] },
    // 5
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[12,2]] },
    // 6
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[4,1]] },
    // 7
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[20,1]] },
    // 8
    { hint: "Suppose C2 is a shaded cell.\nNow the shaded cells of the room at C1 are not in one straight line. So C2 is a white cell.",
      set: [[9,2]] },
    // 9
    { hint: "Suppose D2 is a shaded cell.\nNow the shaded cells of the room at C1 are not in one straight line. So D2 is a white cell.",
      set: [[10,2]] },
    // 10
    { hint: "Suppose F3 is a shaded cell.\nNow the shaded cells of the room at C1 are not in one straight line. So F3 is a white cell.",
      set: [[19,2]] },
    // 11
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[27,1]] },
    // 12
    { hint: "Suppose F4 is a shaded cell.\nNow the shaded cells of the room at G2 are not in one straight line. So F4 is a white cell.",
      set: [[26,2]] },
    // 13
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[34,1]] },
    // 14
    { hint: "Suppose F5 is a shaded cell.\nNow the shaded cells of the room at G2 are not in one straight line. So F5 is a white cell.",
      set: [[33,2]] },
    // 15
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[41,1]] },
    // 16
    { hint: "Suppose A2 is a shaded cell.\nThen A3 and B2 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So A2 is a white cell.",
      set: [[7,2]] },
    // 17
    { hint: "Suppose A3 is a shaded cell.\nThen A4 and B3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So A3 is a white cell.",
      set: [[14,2]] },
    // 18
    { hint: "Suppose A4 is a shaded cell.\nThen A5 and B4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So A4 is a white cell.",
      set: [[21,2]] },
    // 19
    { hint: "Suppose A5 is a shaded cell.\nThen A6 and B5 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So A5 is a white cell.",
      set: [[28,2]] },
    // 20
    { hint: "Suppose A6 is a shaded cell.\nThen A7 and B6 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at B6 are not in one straight line. So A6 is a white cell.",
      set: [[35,2]] },
    // 21
    { hint: "Suppose A7 is a shaded cell.\nNow A7 can not get two ring neighbours. So A7 is a white cell.",
      set: [[42,2]] },
    // 22
    { hint: "Suppose B7 is a shaded cell.\nThen B6 and C7 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at B6 are not in one straight line. So B7 is a white cell.",
      set: [[43,2]] },
    // 23
    { hint: "Suppose C7 is a shaded cell.\nThen C6 and D7 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at B6 are not in one straight line. So C7 is a white cell.",
      set: [[44,2]] },
    // 24
    { hint: "Suppose D7 is a shaded cell.\nThen D6 and E7 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at B6 are not in one straight line. So D7 is a white cell.",
      set: [[45,2]] },
    // 25
    { hint: "Suppose F7 is a white cell.\nThen F6 and G7 are shaded cells, since the room at F6 needs 2 shaded cells.\nNow the shaded cells of the room at F6 are not in one straight line. So F7 is a shaded cell.",
      set: [[47,1]] },
    // 26
    { hint: "Suppose E7 is a white cell.\nThen F6 and G7 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at F6, G6, F7 and G7: The ring is one cell thick: no 2×2 block is all shaded. So E7 is a shaded cell.",
      set: [[46,1]] },
    // 27
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[39,1]] },
    // 28
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[40,2]] },
    // 29
    { hint: "This room needs 2 shaded cells.",
      set: [[48,1]] },
    // 30
    { hint: "Suppose B6 is a shaded cell.\nNow the shaded cells of the room at B6 are not in one straight line. So B6 is a white cell.",
      set: [[36,2]] },
    // 31
    { hint: "Suppose C6 is a shaded cell.\nNow the shaded cells of the room at B6 are not in one straight line. So C6 is a white cell.",
      set: [[37,2]] },
    // 32
    { hint: "Suppose D6 is a shaded cell.\nNow the shaded cells of the room at B6 are not in one straight line. So D6 is a white cell.",
      set: [[38,2]] },
    // 33
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[32,1]] },
    // 34
    { hint: "Suppose C5 is a shaded cell.\nThen E4 and D5 are white cells, since the room at E4 already has its 2 shaded cells.\nNow the shaded cells of the room at E4 can not form one piece. So C5 is a white cell.",
      set: [[30,2]] },
    // 35
    { hint: "Suppose B5 is a shaded cell.\nNow B5 can not get two ring neighbours. So B5 is a white cell.",
      set: [[29,2]] },
    // 36
    { hint: "Suppose B4 is a shaded cell.\nThen B3 and C4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So B4 is a white cell.",
      set: [[22,2]] },
    // 37
    { hint: "Suppose B3 is a shaded cell.\nThen B2 and C3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So B3 is a white cell.",
      set: [[15,2]] },
    // 38
    { hint: "Suppose B2 is a shaded cell.\nNow B2 can not get two ring neighbours. So B2 is a white cell.",
      set: [[8,2]] },
    // 39
    { hint: "Suppose B1 is a shaded cell.\nNow B1 can not get two ring neighbours. So B1 is a white cell.",
      set: [[1,2]] },
    // 40
    { hint: "Suppose C1 is a shaded cell.\nNow C1 can not get two ring neighbours. So C1 is a white cell.",
      set: [[2,2]] },
    // 41
    { hint: "Suppose D1 is a shaded cell.\nNow D1 can not get two ring neighbours. So D1 is a white cell.",
      set: [[3,2]] },
    // 42
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[11,1]] },
    // 43
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[18,1]] },
    // 44
    { hint: "Suppose C3 is a shaded cell.\nThen C4 and D3 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow the shaded cells of the room at A1 are not in one straight line. So C3 is a white cell.",
      set: [[16,2]] },
    // 45
    { hint: "Suppose C4 is a shaded cell.\nNow C4 can not get two ring neighbours. So C4 is a white cell.",
      set: [[23,2]] },
    // 46
    { hint: "Suppose D4 is a white cell.\nThen D3 is a shaded cell, since every room needs at least one shaded cell.\nNow D3 can not get two ring neighbours. So D4 is a shaded cell.",
      set: [[24,1]] },
    // 47
    { hint: "Suppose D5 is a white cell.\nThen D3 and E4 are shaded cells, since the ring goes on through these cells: no other way is open.\nNow a rule is broken at D3, E3, D4 and E4: The ring is one cell thick: no 2×2 block is all shaded. So D5 is a shaded cell.",
      set: [[31,1]] },
    // 48
    { hint: "The ring is one cell thick: no 2×2 block is all shaded.",
      set: [[25,2]] },
    // 49
    { hint: "The ring goes on through these cells: no other way is open.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
