// Foseruzu, board 05 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('foseruzu', 5, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZm9zZXJ1enUiLCJkIjp7InIiOjgsImMiOjgsImciOiIwLDIsMCwwLDAsMCw0LDMsMCwwLDMsMywwLDAsMCwwLDAsMywzLDAsMCwwLDAsMCwwLDAsMCwwLDMsMCwzLDAsMCwzLDQsMCwwLDMsMCw0LDQsMCwwLDQsNCwwLDAsMywwLDAsMCwzLDAsMCw0LDAsMCwwLDAsMCwwLDAsMCwzIn19',
  steps: [
    // 1
    { hint: "B1 has only this room left: A1 B1 C1 B2.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 2
    { hint: "C1 has only this room left: A1 B1 C1 B2.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "C1 has only this room left: A1 B1 C1 B2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[58,1]] },
    // 4
    { hint: "B1 has only this room left: A1 B1 C1 B2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[57,2]] },
    // 5
    { hint: "B2 has only this room left: A1 B1 C1 B2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[7,1]] },
    // 6
    { hint: "B2 has only this room left: A1 B1 C1 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[8,1]] },
    // 7
    { hint: "B2 has only this room left: A1 B1 C1 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[65,1]] },
    // 8
    { hint: "C2 has only this room left: C2 D2 C3 D3.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[9,2]] },
    // 9
    { hint: "D2 has only this room left: C2 D2 C3 D3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[10,1]] },
    // 10
    { hint: "D2 has only this room left: C2 D2 C3 D3.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[59,1]] },
    // 11
    { hint: "H1 has only this room left: G1 H1 H2 H3.\nEvery room that can hold H1 also holds H2: they share a room.",
      set: [[63,2]] },
    // 12
    { hint: "H2 has only this room left: G1 H1 H2 H3.\nNo room that follows the rules can hold both G2 and H2: a wall goes between them.",
      set: [[13,1]] },
    // 13
    { hint: "C2 has only this room left: C2 D2 C3 D3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[66,2]] },
    // 14
    { hint: "C3 has only this room left: C2 D2 C3 D3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[15,1]] },
    // 15
    { hint: "C3 has only this room left: C2 D2 C3 D3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[74,1]] },
    // 16
    { hint: "C3 has only this room left: C2 D2 C3 D3.\nEvery room that can hold C3 also holds D3: they share a room.",
      set: [[16,2]] },
    // 17
    { hint: "D3 has only this room left: C2 D2 C3 D3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[17,1]] },
    // 18
    { hint: "D3 has only this room left: C2 D2 C3 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[75,1]] },
    // 19
    { hint: "D2 has only this room left: C2 D2 C3 D3.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[67,2]] },
    // 20
    { hint: "H2 has only this room left: G1 H1 H2 H3.\nEvery room that can hold H2 also holds H3: they share a room.",
      set: [[71,2]] },
    // 21
    { hint: "H3 has only this room left: G1 H1 H2 H3.\nNo room that follows the rules can hold both G3 and H3: a wall goes between them.",
      set: [[20,1]] },
    // 22
    { hint: "H3 has only this room left: G1 H1 H2 H3.\nNo room that follows the rules can hold both H3 and H4: a wall goes between them.",
      set: [[79,1]] },
    // 23
    { hint: "B3 has only these rooms left: A2 A3 B3 B4, or A3 B3 A4 B4, or A3 B3 B4 C4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[73,2]] },
    // 24
    { hint: "B4 has only these rooms left: A2 A3 B3 B4, or A3 B3 A4 B4, or A3 B3 B4 C4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[81,1]] },
    // 25
    { hint: "A2 has only these rooms left: A1 A2 A3 A4, or A2 A3 A4 A5, or A2 A3 B3 B4.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[64,2]] },
    // 26
    { hint: "B4 has only this room left: A2 A3 B3 B4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 27
    { hint: "B4 has only this room left: A2 A3 B3 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 28
    { hint: "No room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[38,1]] },
    // 29
    { hint: "No room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[82,1]] },
    // 30
    { hint: "Every room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 31
    { hint: "Every room that can hold C4 also holds D4: they share a room.",
      set: [[23,2]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG1 has only this room left: G1 H1 H2 H3.\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only these rooms left: D1 E1 F1 F2, or F1 F2 G2 G3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[11,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only these rooms left: F3 F4 F5 G5, or F3 F4 G4 H4.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[18,1]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only these rooms left: F3 F4 F5 G5, or F3 F4 G4 H4.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[19,1]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only these rooms left: F3 F4 F5 G5, or F3 F4 G4 H4.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[25,1]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: D1 E1 F1 F2.\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[12,1]] },
    // 38
    { hint: "G1 has only this room left: G1 H1 H2 H3.\nNo room that follows the rules can hold both G1 and G2: a wall goes between them.",
      set: [[62,1]] },
    // 39
    { hint: "G1 has only this room left: G1 H1 H2 H3.\nEvery room that can hold G1 also holds H1: they share a room.",
      set: [[6,2]] },
    // 40
    { hint: "G2 has only these rooms left: G2 G3 G4 G5, or G2 G3 F4 G4, or G2 G3 G4 H4.\nEvery room that can hold G2 also holds G3: they share a room.",
      set: [[70,2]] },
    // 41
    { hint: "G3 has only these rooms left: G2 G3 G4 G5, or G2 G3 F4 G4, or G2 G3 G4 H4.\nEvery room that can hold G3 also holds G4: they share a room.",
      set: [[78,2]] },
    // 42
    { hint: "H4 has only this room left: G2 G3 G4 H4.\nNo room that follows the rules can hold both H4 and H5: a wall goes between them.",
      set: [[87,1]] },
    // 43
    { hint: "Every room that can hold F3 also holds F4: they share a room.",
      set: [[77,2]] },
    // 44
    { hint: "G4 has only these rooms left: G2 G3 G4 G5, or G2 G3 G4 H4.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[26,1]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: C4 D4 D5 D6.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[24,1]] },
    // 46
    { hint: "D4 has only these rooms left: C4 D4 D5 D6, or C4 D4 D5 E5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[83,2]] },
    // 47
    { hint: "D5 has only these rooms left: C4 D4 D5 D6, or C4 D4 D5 E5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[30,1]] },
    // 48
    { hint: "E4 has only these rooms left: E2 E3 E4 E5, or E3 E4 E5 E6.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[84,2]] },
    // 49
    { hint: "D5 has only this room left: C4 D4 D5 D6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[31,1]] },
    // 50
    { hint: "E5 has only these rooms left: E2 E3 E4 E5, or E3 E4 E5 E6.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[32,1]] },
    // 51
    { hint: "D5 has only this room left: C4 D4 D5 D6.\nEvery room that can hold D5 also holds D6: they share a room.",
      set: [[91,2]] },
    // 52
    { hint: "D6 has only this room left: C4 D4 D5 D6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[37,1]] },
    // 53
    { hint: "D6 has only this room left: C4 D4 D5 D6.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[99,1]] },
    // 54
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG5 has only this room left: F3 F4 F5 G5.\nNo room that follows the rules can hold both G5 and H5: a wall goes between them.",
      set: [[34,1]] },
    // 55
    { hint: "H5 has only these rooms left: H5 H6 G7 H7, or H5 G6 H6 G7, or H5 F6 G6 H6.\nEvery room that can hold H5 also holds H6: they share a room.",
      set: [[95,2]] },
    // 56
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: E6 E7 F7 G7.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[39,1]] },
    // 57
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC7 has only this room left: C7 D7 D8 E8.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[43,1]] },
    // 58
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD7 has only this room left: C7 D7 D8 E8.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[45,1]] },
    // 59
    { hint: "D7 has only these rooms left: C6 C7 D7 D8, or C7 D7 C8 D8, or C7 D7 D8 E8.\nEvery room that can hold D7 also holds D8: they share a room.",
      set: [[107,2]] },
    // 60
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA7 has only this room left: A7 A8 B8 C8.\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[42,1]] },
    // 61
    { hint: "A7 has only these rooms left: A6 A7 A8 B8, or A7 A8 B8 C8.\nEvery room that can hold A7 also holds A8: they share a room.",
      set: [[104,2]] },
    // 62
    { hint: "A8 has only these rooms left: A6 A7 A8 B8, or A7 A8 B8 C8.\nEvery room that can hold A8 also holds B8: they share a room.",
      set: [[49,2]] },
    // 63
    { hint: "B8 has only these rooms left: A6 A7 A8 B8, or A7 A8 B8 C8.\nNo room that follows the rules can hold both B7 and B8: a wall goes between them.",
      set: [[105,1]] },
    // 64
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG7 has only this room left: E6 E7 F7 G7.\nNo room that follows the rules can hold both G7 and H7: a wall goes between them.",
      set: [[48,1]] },
    // 65
    { hint: "H7 has only this room left: H7 F8 G8 H8.\nNo room that follows the rules can hold both H6 and H7: a wall goes between them.",
      set: [[103,1]] },
    // 66
    { hint: "H7 has only this room left: H7 F8 G8 H8.\nEvery room that can hold H7 also holds H8: they share a room.",
      set: [[111,2]] },
    // 67
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC8 has only this room left: A7 A8 B8 C8.\nNo room that follows the rules can hold both C8 and D8: a wall goes between them.",
      set: [[51,1]] },
    // 68
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE8 has only this room left: C7 D7 D8 E8.\nNo room that follows the rules can hold both E8 and F8: a wall goes between them.",
      set: [[53,1]] },
    // 69
    { hint: "G8 has only these rooms left: F6 F7 F8 G8, or E7 F7 F8 G8, or H7 F8 G8 H8.\nNo room that follows the rules can hold both G7 and G8: a wall goes between them.",
      set: [[110,1]] },
    // 70
    { hint: "Every room that can hold E7 also holds F7: they share a room.",
      set: [[46,2]] },
    // 71
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1 C1 B2.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[56,1]] },
    // 72
    { hint: "A1 has only this room left: A1 B1 C1 B2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 73
    { hint: "A4 has only these rooms left: A2 A3 A4 A5, or A4 A5 B5 B6, or A4 A5 B5 C5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[80,2]] },
    // 74
    { hint: "A5 has only these rooms left: A2 A3 A4 A5, or A4 A5 B5 B6, or A4 A5 B5 C5.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[88,1]] },
    // 75
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: D1 E1 F1 F2.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[60,1]] },
    // 76
    { hint: "E1 has only this room left: D1 E1 F1 F2.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 77
    { hint: "F2 has only this room left: D1 E1 F1 F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[69,1]] },
    // 78
    { hint: "F1 has only this room left: D1 E1 F1 F2.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[61,2]] },
    // 79
    { hint: "E2 has only this room left: E2 E3 E4 E5.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[68,2]] },
    // 80
    { hint: "E5 has only this room left: E2 E3 E4 E5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[92,1]] },
    // 81
    { hint: "E3 has only this room left: E2 E3 E4 E5.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[76,2]] },
    // 82
    { hint: "F4 has only these rooms left: F3 F4 F5 F6, or F3 F4 F5 G5.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[85,2]] },
    // 83
    { hint: "E6 has only these rooms left: E6 E7 F7 E8, or E6 E7 F7 F8, or E6 E7 F7 G7.\nEvery room that can hold E6 also holds E7: they share a room.",
      set: [[100,2]] },
    // 84
    { hint: "F6 has only these rooms left: F3 F4 F5 F6, or G5 F6 G6 G7, or H5 F6 G6 H6.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[101,1]] },
    // 85
    { hint: "G8 has only this room left: H7 F8 G8 H8.\nEvery room that can hold G8 also holds H8: they share a room.",
      set: [[55,2]] },
    // 86
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A2 A3 B3 B4.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[72,1]] },
    // 87
    { hint: "A3 has only this room left: A2 A3 B3 B4.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[14,2]] },
    // 88
    { hint: "A5 has only these rooms left: A4 A5 B5 B6, or A4 A5 B5 C5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[28,2]] },
    // 89
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG4 has only this room left: G2 G3 G4 H4.\nNo room that follows the rules can hold both G4 and G5: a wall goes between them.",
      set: [[86,1]] },
    // 90
    { hint: "G4 has only this room left: G2 G3 G4 H4.\nEvery room that can hold G4 also holds H4: they share a room.",
      set: [[27,2]] },
    // 91
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: A4 A5 B5 C5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[89,1]] },
    // 92
    { hint: "B5 has only this room left: A4 A5 B5 C5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[29,2]] },
    // 93
    { hint: "C5 has only this room left: A4 A5 B5 C5.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[90,1]] },
    // 94
    { hint: "B6 has only these rooms left: A6 B6 C6 B7, or A6 B6 C6 C7, or B6 C6 C7 C8.\nEvery room that can hold B6 also holds C6: they share a room.",
      set: [[36,2]] },
    // 95
    { hint: "D8 has only this room left: C7 D7 D8 E8.\nEvery room that can hold D8 also holds E8: they share a room.",
      set: [[52,2]] },
    // 96
    { hint: "E8 has only this room left: C7 D7 D8 E8.\nNo room that follows the rules can hold both E7 and E8: a wall goes between them.",
      set: [[108,1]] },
    // 97
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF5 has only this room left: F3 F4 F5 G5.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[93,1]] },
    // 98
    { hint: "F5 has only this room left: F3 F4 F5 G5.\nEvery room that can hold F5 also holds G5: they share a room.",
      set: [[33,2]] },
    // 99
    { hint: "G5 has only this room left: F3 F4 F5 G5.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[94,1]] },
    // 100
    { hint: "F6 has only this room left: H5 F6 G6 H6.\nEvery room that can hold F6 also holds G6: they share a room.",
      set: [[40,2]] },
    // 101
    { hint: "G6 has only this room left: H5 F6 G6 H6.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[102,1]] },
    // 102
    { hint: "G6 has only this room left: H5 F6 G6 H6.\nEvery room that can hold G6 also holds H6: they share a room.",
      set: [[41,2]] },
    // 103
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA6 has only this room left: A6 B6 C6 B7.\nNo room that follows the rules can hold both A6 and A7: a wall goes between them.",
      set: [[96,1]] },
    // 104
    { hint: "A6 has only these rooms left: A6 B6 C6 B7, or A6 B6 C6 C7.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[35,2]] },
    // 105
    { hint: "C8 has only this room left: A7 A8 B8 C8.\nNo room that follows the rules can hold both C7 and C8: a wall goes between them.",
      set: [[106,1]] },
    // 106
    { hint: "B8 has only this room left: A7 A8 B8 C8.\nEvery room that can hold B8 also holds C8: they share a room.",
      set: [[50,2]] },
    // 107
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only this room left: A6 B6 C6 B7.\nNo room that follows the rules can hold both C6 and C7: a wall goes between them.",
      set: [[98,1]] },
    // 108
    { hint: "C7 has only this room left: C7 D7 D8 E8.\nEvery room that can hold C7 also holds D7: they share a room.",
      set: [[44,2]] },
    // 109
    { hint: "B6 has only this room left: A6 B6 C6 B7.\nEvery room that can hold B6 also holds B7: they share a room.",
      set: [[97,2]] },
    // 110
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF7 has only this room left: E6 E7 F7 G7.\nNo room that follows the rules can hold both F7 and F8: a wall goes between them.",
      set: [[109,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
