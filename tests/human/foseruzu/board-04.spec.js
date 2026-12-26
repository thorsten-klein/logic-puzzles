// Foseruzu, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('foseruzu', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZm9zZXJ1enUiLCJkIjp7InIiOjgsImMiOjgsImciOiIwLDMsNCwwLDAsNCwwLDQsMCwwLDAsNCwzLDAsMCwzLDAsMCwwLDMsMCwwLDAsMywwLDMsMywwLDQsNCw0LDAsMCwwLDAsMCw0LDAsMCwwLDAsMywyLDAsMCwzLDAsMCwwLDAsMCwwLDAsMCwwLDMsMCwzLDAsMCwwLDQsMCwwIn19',
  steps: [
    // 1
    { hint: "C6 has only this room left: C5 C6 D6 C7.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[36,1]] },
    // 2
    { hint: "C6 has only this room left: C5 C6 D6 C7.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[37,2]] },
    // 3
    { hint: "D6 has only this room left: C5 C6 D6 C7.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[38,1]] },
    // 4
    { hint: "D6 has only this room left: C5 C6 D6 C7.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[91,1]] },
    // 5
    { hint: "D6 has only this room left: C5 C6 D6 C7.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[99,1]] },
    // 6
    { hint: "C6 has only this room left: C5 C6 D6 C7.\nEvery room that can hold C6 also holds C7: they share a room.",
      set: [[98,2]] },
    // 7
    { hint: "C7 has only this room left: C5 C6 D6 C7.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[43,1]] },
    // 8
    { hint: "C7 has only this room left: C5 C6 D6 C7.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[44,1]] },
    // 9
    { hint: "C7 has only this room left: C5 C6 D6 C7.\nNo room that follows the rules can hold both C7 and C8: a wall goes between them.",
      set: [[106,1]] },
    // 10
    { hint: "No room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[25,1]] },
    // 11
    { hint: "No room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[26,1]] },
    // 12
    { hint: "No room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[84,1]] },
    // 13
    { hint: "Every room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 14
    { hint: "Every room that can hold G1 also holds G2: they share a room.",
      set: [[62,2]] },
    // 15
    { hint: "H2 has only these rooms left: H1 H2 H3 H4, or H1 H2 G3 H3.\nNo room that follows the rules can hold both G2 and H2: a wall goes between them.",
      set: [[13,1]] },
    // 16
    { hint: "H2 has only these rooms left: H1 H2 H3 H4, or H1 H2 G3 H3.\nEvery room that can hold H2 also holds H3: they share a room.",
      set: [[71,2]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nH1 has only these rooms left: H1 H2 H3 H4, or H1 H2 G3 H3.\nNo room that follows the rules can hold both G1 and H1: a wall goes between them.",
      set: [[6,1]] },
    // 18
    { hint: "H1 has only these rooms left: H1 H2 H3 H4, or H1 H2 G3 H3.\nEvery room that can hold H1 also holds H2: they share a room.",
      set: [[63,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only these rooms left: D2 D3 D4 D5, or D2 D3 E3 E4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[16,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only these rooms left: A1 B1 B2 C2, or B2 C2 A3 B3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[9,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only these rooms left: D2 D3 D4 D5, or D2 D3 E3 E4.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[10,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only these rooms left: D1 E1 E2 F2, or E2 F2 E3 E4.\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[12,1]] },
    // 23
    { hint: "G2 has only these rooms left: F1 G1 G2 G3, or G1 G2 G3 G4, or G1 G2 F3 G3.\nEvery room that can hold G2 also holds G3: they share a room.",
      set: [[70,2]] },
    // 24
    { hint: "H3 has only this room left: H1 H2 H3 H4.\nNo room that follows the rules can hold both G3 and H3: a wall goes between them.",
      set: [[20,1]] },
    // 25
    { hint: "H3 has only this room left: H1 H2 H3 H4.\nEvery room that can hold H3 also holds H4: they share a room.",
      set: [[79,2]] },
    // 26
    { hint: "H4 has only this room left: H1 H2 H3 H4.\nNo room that follows the rules can hold both G4 and H4: a wall goes between them.",
      set: [[27,1]] },
    // 27
    { hint: "H4 has only this room left: H1 H2 H3 H4.\nNo room that follows the rules can hold both H4 and H5: a wall goes between them.",
      set: [[87,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: G1 G2 F3 G3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[18,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF1 has only this room left: C1 D1 E1 F1.\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D2 D3 D4 D5.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[17,1]] },
    // 31
    { hint: "D3 has only these rooms left: D2 D3 D4 D5, or D2 D3 D4 E4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[75,2]] },
    // 32
    { hint: "D4 has only these rooms left: D2 D3 D4 D5, or D2 D3 D4 E4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[23,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 34
    { hint: "B1 has only these rooms left: A1 B1 A2 B2, or A1 B1 B2 B3, or A1 B1 B2 C2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[57,2]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[7,1]] },
    // 36
    { hint: "Every room that can hold A2 also holds A3: they share a room.",
      set: [[64,2]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only these rooms left: A2 A3 B3 A4, or A2 A3 A4 A5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D2 D3 D4 D5.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[24,1]] },
    // 39
    { hint: "D4 has only this room left: D2 D3 D4 D5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[83,2]] },
    // 40
    { hint: "D5 has only this room left: D2 D3 D4 D5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[30,1]] },
    // 41
    { hint: "D5 has only this room left: D2 D3 D4 D5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[31,1]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: C3 B4 C4 B5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[28,1]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: C3 B4 C4 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[29,1]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E5 E6 E7 F7.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[32,1]] },
    // 45
    { hint: "Every room that can hold E5 also holds E6: they share a room.",
      set: [[92,2]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG5 has only this room left: G4 G5 H5 H6.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[33,1]] },
    // 47
    { hint: "Every room that can hold F5 also holds F6: they share a room.",
      set: [[93,2]] },
    // 48
    { hint: "E6 has only these rooms left: E5 E6 E7 E8, or E5 E6 D7 E7, or E5 E6 E7 F7.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[39,1]] },
    // 49
    { hint: "E6 has only these rooms left: E5 E6 E7 E8, or E5 E6 D7 E7, or E5 E6 E7 F7.\nEvery room that can hold E6 also holds E7: they share a room.",
      set: [[100,2]] },
    // 50
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG6 has only this room left: F4 F5 F6 G6.\nNo room that follows the rules can hold both G6 and H6: a wall goes between them.",
      set: [[41,1]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA7 has only this room left: A7 A8 B8 C8.\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[42,1]] },
    // 52
    { hint: "B8 has only these rooms left: A7 A8 B8 C8, or B7 B8 C8 D8, or A8 B8 C8 D8.\nEvery room that can hold B8 also holds C8: they share a room.",
      set: [[50,2]] },
    // 53
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD7 has only this room left: D7 D8 E8 F8.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[45,1]] },
    // 54
    { hint: "D7 has only this room left: D7 D8 E8 F8.\nEvery room that can hold D7 also holds D8: they share a room.",
      set: [[107,2]] },
    // 55
    { hint: "C8 has only this room left: A7 A8 B8 C8.\nNo room that follows the rules can hold both C8 and D8: a wall goes between them.",
      set: [[51,1]] },
    // 56
    { hint: "B7 has only this room left: A5 A6 B6 B7.\nNo room that follows the rules can hold both B7 and B8: a wall goes between them.",
      set: [[105,1]] },
    // 57
    { hint: "D8 has only this room left: D7 D8 E8 F8.\nEvery room that can hold D8 also holds E8: they share a room.",
      set: [[52,2]] },
    // 58
    { hint: "E7 has only this room left: E5 E6 E7 F7.\nNo room that follows the rules can hold both E7 and E8: a wall goes between them.",
      set: [[108,1]] },
    // 59
    { hint: "E7 has only this room left: E5 E6 E7 F7.\nEvery room that can hold E7 also holds F7: they share a room.",
      set: [[46,2]] },
    // 60
    { hint: "F7 has only this room left: E5 E6 E7 F7.\nNo room that follows the rules can hold both F7 and G7: a wall goes between them.",
      set: [[47,1]] },
    // 61
    { hint: "F7 has only this room left: E5 E6 E7 F7.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[101,1]] },
    // 62
    { hint: "F7 has only this room left: E5 E6 E7 F7.\nNo room that follows the rules can hold both F7 and F8: a wall goes between them.",
      set: [[109,1]] },
    // 63
    { hint: "F6 has only these rooms left: F4 F5 F6 G6, or F5 F6 G6 G7.\nEvery room that can hold F6 also holds G6: they share a room.",
      set: [[40,2]] },
    // 64
    { hint: "G5 has only this room left: G4 G5 H5 H6.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[94,1]] },
    // 65
    { hint: "G5 has only this room left: G4 G5 H5 H6.\nEvery room that can hold G5 also holds H5: they share a room.",
      set: [[34,2]] },
    // 66
    { hint: "E8 has only this room left: D7 D8 E8 F8.\nEvery room that can hold E8 also holds F8: they share a room.",
      set: [[53,2]] },
    // 67
    { hint: "F8 has only this room left: D7 D8 E8 F8.\nNo room that follows the rules can hold both F8 and G8: a wall goes between them.",
      set: [[54,1]] },
    // 68
    { hint: "H5 has only this room left: G4 G5 H5 H6.\nEvery room that can hold H5 also holds H6: they share a room.",
      set: [[95,2]] },
    // 69
    { hint: "H6 has only this room left: G4 G5 H5 H6.\nNo room that follows the rules can hold both H6 and H7: a wall goes between them.",
      set: [[103,1]] },
    // 70
    { hint: "G8 has only this room left: G7 H7 G8 H8.\nEvery room that can hold G8 also holds H8: they share a room.",
      set: [[55,2]] },
    // 71
    { hint: "H7 has only this room left: G7 H7 G8 H8.\nEvery room that can hold H7 also holds H8: they share a room.",
      set: [[111,2]] },
    // 72
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A2 A3 B3 A4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[15,1]] },
    // 73
    { hint: "C1 has only these rooms left: C1 D1 E1 D2, or C1 D1 E1 F1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[58,1]] },
    // 74
    { hint: "C1 has only these rooms left: C1 D1 E1 D2, or C1 D1 E1 F1.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 75
    { hint: "E1 has only these rooms left: C1 D1 E1 D2, or C1 D1 E1 F1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[60,1]] },
    // 76
    { hint: "E2 has only these rooms left: F1 E2 F2 E3, or E2 F2 E3 E4.\nEvery room that can hold E2 also holds F2: they share a room.",
      set: [[11,2]] },
    // 77
    { hint: "F3 has only this room left: G1 G2 F3 G3.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[69,1]] },
    // 78
    { hint: "F3 has only this room left: G1 G2 F3 G3.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[77,1]] },
    // 79
    { hint: "F3 has only this room left: G1 G2 F3 G3.\nEvery room that can hold F3 also holds G3: they share a room.",
      set: [[19,2]] },
    // 80
    { hint: "G3 has only this room left: G1 G2 F3 G3.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[78,1]] },
    // 81
    { hint: "B4 has only these rooms left: B3 B4 C4 C5, or C3 B4 C4 B5.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[22,2]] },
    // 82
    { hint: "C2 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[66,1]] },
    // 83
    { hint: "E2 has only these rooms left: F1 E2 F2 E3, or E2 F2 E3 E4.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[68,2]] },
    // 84
    { hint: "C3 has only this room left: C3 B4 C4 B5.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[74,2]] },
    // 85
    { hint: "B4 has only this room left: C3 B4 C4 B5.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[73,1]] },
    // 86
    { hint: "C4 has only this room left: C3 B4 C4 B5.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[82,1]] },
    // 87
    { hint: "B4 has only this room left: C3 B4 C4 B5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[81,2]] },
    // 88
    { hint: "B5 has only this room left: C3 B4 C4 B5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[89,1]] },
    // 89
    { hint: "F4 has only this room left: F4 F5 F6 G6.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[85,2]] },
    // 90
    { hint: "G6 has only this room left: F4 F5 F6 G6.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[102,1]] },
    // 91
    { hint: "G7 has only this room left: G7 H7 G8 H8.\nEvery room that can hold G7 also holds H7: they share a room.",
      set: [[48,2]] },
    // 92
    { hint: "G4 has only this room left: G4 G5 H5 H6.\nEvery room that can hold G4 also holds G5: they share a room.",
      set: [[86,2]] },
    // 93
    { hint: "C5 has only this room left: C5 C6 D6 C7.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[90,2]] },
    // 94
    { hint: "B6 has only this room left: A5 A6 B6 B7.\nEvery room that can hold B6 also holds B7: they share a room.",
      set: [[97,2]] },
    // 95
    { hint: "G7 has only this room left: G7 H7 G8 H8.\nEvery room that can hold G7 also holds G8: they share a room.",
      set: [[110,2]] },
    // 96
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[56,1]] },
    // 97
    { hint: "A1 has only these rooms left: A1 B1 B2 B3, or A1 B1 B2 C2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 98
    { hint: "A3 has only these rooms left: A2 A3 B3 A4, or A2 A3 A4 A5.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[72,2]] },
    // 99
    { hint: "A7 has only these rooms left: A5 A6 A7 A8, or A7 A8 B8 C8.\nEvery room that can hold A7 also holds A8: they share a room.",
      set: [[104,2]] },
    // 100
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: C1 D1 E1 F1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[59,1]] },
    // 101
    { hint: "E1 has only this room left: C1 D1 E1 F1.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 102
    { hint: "F1 has only this room left: C1 D1 E1 F1.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[61,1]] },
    // 103
    { hint: "D2 has only this room left: D2 D3 D4 D5.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[67,2]] },
    // 104
    { hint: "E3 has only this room left: E2 F2 E3 E4.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[76,2]] },
    // 105
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[65,1]] },
    // 106
    { hint: "B2 has only this room left: A1 B1 B2 C2.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[8,2]] },
    // 107
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A2 A3 B3 A4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[80,1]] },
    // 108
    { hint: "A3 has only this room left: A2 A3 B3 A4.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[14,2]] },
    // 109
    { hint: "A5 has only these rooms left: A5 A6 A7 A8, or A5 A6 B6 B7.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[88,2]] },
    // 110
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA6 has only this room left: A5 A6 B6 B7.\nNo room that follows the rules can hold both A6 and A7: a wall goes between them.",
      set: [[96,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
