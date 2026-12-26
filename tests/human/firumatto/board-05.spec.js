// Firumatto, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('firumatto', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZmlydW1hdHRvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCwwLDMsMCwwLDAsMCwwLDAsMCwwLDAsMCwzLDAsNCwwLDAsMCwwLDAsMiwwLDAsMCwwLDQsMCwwLDAsMCw0LDAsMCwwLDAsMCwwLDAsMCwyLDAsMCwwLDAsMCw0LDAsMCIsInByZXNldCI6IjAxMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAxMDAwMTAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "D5 has only these rooms left: D2 D3 D4 D5, or D3 D4 D5 D6, or D4 D5 D6 D7.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 2
    { hint: "D5 has only these rooms left: D2 D3 D4 D5, or D3 D4 D5 D6, or D4 D5 D6 D7.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[27,1]] },
    // 3
    { hint: "C1 has only this room left: C1 C2 C3.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[44,2]] },
    // 4
    { hint: "C2 has only this room left: C1 C2 C3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 5
    { hint: "C2 has only this room left: C1 C2 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[8,1]] },
    // 6
    { hint: "C2 has only this room left: C1 C2 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[51,2]] },
    // 7
    { hint: "B3 has only these rooms left: B1 B2 B3 B4, or B2 B3 B4 B5, or B3 B4 B5 B6.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 8
    { hint: "C3 has only this room left: C1 C2 C3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 9
    { hint: "C3 has only this room left: C1 C2 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[14,1]] },
    // 10
    { hint: "C3 has only this room left: C1 C2 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
    // 11
    { hint: "B3 has only these rooms left: B1 B2 B3 B4, or B2 B3 B4 B5, or B3 B4 B5 B6.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[57,2]] },
    // 12
    { hint: "A4 has only these rooms left: A3 A4, or A4 A5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 13
    { hint: "B4 has only these rooms left: B1 B2 B3 B4, or B2 B3 B4 B5, or B3 B4 B5 B6.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[19,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only these rooms left: A1 A2, or A1 A2 A3, or A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only these rooms left: D2 D3 D4 D5, or D3 D4 D5 D6.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[15,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only these rooms left: F1 F2 F3 F4, or F2 F3 F4 F5.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[16,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only these rooms left: F1 F2 F3 F4, or F2 F3 F4 F5.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[17,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only these rooms left: C4, or C4 C5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[20,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only these rooms left: D2 D3 D4 D5, or D3 D4 D5 D6.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 20
    { hint: "F4 has only these rooms left: F1 F2 F3 F4, or F2 F3 F4 F5.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[22,1]] },
    // 21
    { hint: "F4 has only these rooms left: F1 F2 F3 F4, or F2 F3 F4 F5.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[23,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only these rooms left: D1 D2, or D2, or D2 D3 D4 D5.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only these rooms left: F1 F2 F3 F4, or F2 F3 F4 F5.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[10,1]] },
    // 24
    { hint: "G2 has only these rooms left: G1 G2 G3, or G2 G3 G4.\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[11,1]] },
    // 25
    { hint: "G2 has only these rooms left: G1 G2 G3, or G2 G3 G4.\nEvery room that can hold G2 also holds G3: they share a room.",
      set: [[55,2]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only these rooms left: A4 A5, or A5, or A5 A6 A7.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG5 has only these rooms left: G4 G5, or G5 G6 G7.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[29,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only these rooms left: D3 D4 D5 D6, or D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[33,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only these rooms left: D3 D4 D5 D6, or D6.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[80,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only these rooms left: E4 E5 E6, or E6 F6.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[81,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 D3 D4 D5.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D2 D3 D4 D5.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only these rooms left: D1 E1, or E1 E2, or E1 E2 E3.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA6 has only these rooms left: A5 A6 A7, or A6, or A6 A7.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[30,1]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only these rooms left: C5 C6, or C5 C6 C7.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[31,1]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: E4 E5 E6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[34,1]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG7 has only this room left: G5 G6 G7.\nNo room that follows the rules can hold both F7 and G7: a wall goes between them.",
      set: [[41,1]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: E4 E5 E6.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[60,1]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: D1.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[65,1]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG5 has only this room left: G5 G6 G7.\nNo room that follows the rules can hold both G4 and G5: a wall goes between them.",
      set: [[69,1]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB6 has only these rooms left: B3 B4 B5 B6, or B6.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[78,1]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only this room left: C5 C6.\nNo room that follows the rules can hold both C6 and C7: a wall goes between them.",
      set: [[79,1]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC7 has only these rooms left: B7 C7 D7 E7, or C7 D7 E7 F7.\nEvery room that can hold C7 also holds D7: they share a room.",
      set: [[38,2]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD7 has only these rooms left: B7 C7 D7 E7, or C7 D7 E7 F7.\nEvery room that can hold D7 also holds E7: they share a room.",
      set: [[39,2]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only these rooms left: E1 E2, or E1 E2 E3.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[46,2]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 D3 D4 D5.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[52,2]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only these rooms left: F1 F2 F3 F4, or F2 F3 F4 F5.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[54,2]] },
    // 49
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D2 D3 D4 D5.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[59,2]] },
    // 50
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only these rooms left: F1 F2 F3 F4, or F2 F3 F4 F5.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[61,2]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only these rooms left: B2 B3 B4 B5, or B3 B4 B5 B6.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[64,2]] },
    // 52
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D2 D3 D4 D5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[66,2]] },
    // 53
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: E4 E5 E6.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[67,2]] },
    // 54
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF1 has only these rooms left: F1, or F1 F2 F3 F4.\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 55
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[53,1]] },
    // 56
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: C5 C6.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[72,2]] },
    // 57
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB7 has only this room left: B7 C7 D7 E7.\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[36,1]] },
    // 58
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE7 has only this room left: B7 C7 D7 E7.\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.",
      set: [[40,1]] },
    // 59
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 B3 B4 B5.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[43,1]] },
    // 60
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 A4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[63,1]] },
    // 61
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[42,1]] },
    // 62
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[49,1]] },
    // 63
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: B2 B3 B4 B5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 64
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF6 has only this room left: F6 F7.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[75,1]] },
    // 65
    { hint: "F6 has only this room left: F6 F7.\nEvery room that can hold F6 also holds F7: they share a room.",
      set: [[82,2]] },
    // 66
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG3 has only this room left: G1 G2 G3.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[62,1]] },
    // 67
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 68
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB7 has only this room left: B7 C7 D7 E7.\nEvery room that can hold B7 also holds C7: they share a room.",
      set: [[37,2]] },
    // 69
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG1 has only this room left: G1 G2 G3.\nEvery room that can hold G1 also holds G2: they share a room.",
      set: [[48,2]] },
    // 70
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 B3 B4 B5.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[50,2]] },
    // 71
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[56,2]] },
    // 72
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A5 A6 A7.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[70,2]] },
    // 73
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E4 E5 E6.\nEvery room that can hold E5 also holds E6: they share a room.",
      set: [[74,2]] },
    // 74
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG5 has only this room left: G5 G6 G7.\nEvery room that can hold G5 also holds G6: they share a room.",
      set: [[76,2]] },
    // 75
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA6 has only this room left: A5 A6 A7.\nEvery room that can hold A6 also holds A7: they share a room.",
      set: [[77,2]] },
    // 76
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG6 has only this room left: G5 G6 G7.\nEvery room that can hold G6 also holds G7: they share a room.",
      set: [[83,2]] },
    // 77
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF1 has only this room left: F1.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
