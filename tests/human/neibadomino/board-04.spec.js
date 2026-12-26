// Neibadomino, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neibadomino', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibmVpYmFkb21pbm8iLCJkIjp7InIiOjcsImMiOjcsImciOiIwLDAsMSwwLDEsMSwwLDAsMCwwLDAsMCwwLDAsMCwwLDEsMSwwLDAsMCwwLDAsMCwwLDAsMCwyLDIsMCwwLDAsMiw0LDAsMywzLDAsMCwyLDAsMCwwLDIsMCwwLDAsMCwwIiwicHJlc2V0IjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 C1.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: B1 C1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 4
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF1 has only this room left: E1 F1.\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 5
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[8,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[10,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[11,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: C3 D3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[15,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[16,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[17,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[19,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[20,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[22,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[23,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A4 A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[25,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E5 E6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[27,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E5 E6.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[28,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB6 has only this room left: A6 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[31,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: E5 E6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[33,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: E5 E6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[34,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[35,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[36,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC7 has only this room left: B7 C7.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[38,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 C1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[43,1]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: B1 C1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[44,1]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[42,1]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: E1 F1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[46,1]] },
    // 39
    { hint: "E1 has only this room left: E1 F1.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 40
    { hint: "F1 has only this room left: E1 F1.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[47,1]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G1 and G2: a wall goes between them.",
      set: [[48,1]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[49,1]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[50,1]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[51,1]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[53,1]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[54,1]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G2 and G3: a wall goes between them.",
      set: [[55,1]] },
    // 49
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[56,1]] },
    // 50
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[57,1]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C3 D3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
    // 52
    { hint: "C3 has only this room left: C3 D3.\nEvery room that can hold C3 also holds D3: they share a room.",
      set: [[14,2]] },
    // 53
    { hint: "D3 has only this room left: C3 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[59,1]] },
    // 54
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[60,1]] },
    // 55
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[61,1]] },
    // 56
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[64,1]] },
    // 57
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[65,1]] },
    // 58
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[66,1]] },
    // 59
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
    // 60
    { hint: "E5 has only this room left: E5 E6.\nEvery room that can hold E5 also holds E6: they share a room.",
      set: [[74,2]] },
    // 61
    { hint: "E6 has only this room left: E5 E6.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[81,1]] },
    // 62
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[68,1]] },
    // 63
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG7 has only this room left: G6 G7.\nNo room that follows the rules can hold both F7 and G7: a wall goes between them.",
      set: [[41,1]] },
    // 64
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG4 has only this room left: G3 G4.\nNo room that follows the rules can hold both G4 and G5: a wall goes between them.",
      set: [[69,1]] },
    // 65
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 66
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[72,1]] },
    // 67
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 68
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF5 has only this room left: F5 G5.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[75,1]] },
    // 69
    { hint: "F5 has only this room left: F5 G5.\nEvery room that can hold F5 also holds G5: they share a room.",
      set: [[29,2]] },
    // 70
    { hint: "G5 has only this room left: F5 G5.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
    // 71
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[39,1]] },
    // 72
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.",
      set: [[40,1]] },
    // 73
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA6 has only this room left: A6 B6.\nNo room that follows the rules can hold both A6 and A7: a wall goes between them.",
      set: [[77,1]] },
    // 74
    { hint: "A6 has only this room left: A6 B6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[30,2]] },
    // 75
    { hint: "B6 has only this room left: A6 B6.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[78,1]] },
    // 76
    { hint: "B7 has only this room left: B7 C7.\nEvery room that can hold B7 also holds C7: they share a room.",
      set: [[37,2]] },
    // 77
    { hint: "C6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C6 and C7: a wall goes between them.",
      set: [[79,1]] },
    // 78
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[80,1]] },
    // 79
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
