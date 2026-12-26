// Santoitchi, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('santoitchi', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2FudG9pdGNoaSIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAsMiwwLDAsMCwyLDAsMCwwLDEsMCwyLDEsMiwwLDAsMSwwLDAsMSwwLDAsMCwxLDAsMCwwLDAsMSwwLDEsMCwwLDAsMCwwLDAsMCwwLDEsMCwwLDIsMiwyLDIsMCwwLDAsMiwwLDAsMCwwLDAsMCwxLDMsMCwwLDAsMCwxLDAifX0',
  steps: [
    // 1
    { hint: "E2 has only these rooms left: D1 E1 E2, or E1 E2 E3, or E2 E3 F3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[10,1]] },
    // 2
    { hint: "E2 has only these rooms left: D1 E1 E2, or E1 E2 E3, or E2 E3 F3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[11,1]] },
    // 3
    { hint: "A5 has only these rooms left: A3 A4 A5, or none (it stays outside).\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[28,1]] },
    // 4
    { hint: "A8 has only this room left: A6 A7 A8.\nNo room that follows the rules can hold both A8 and B8: a wall goes between them.",
      set: [[49,1]] },
    // 5
    { hint: "D8 has only these rooms left: D6 D7 D8, or B8 C8 D8, or none (it stays outside).\nNo room that follows the rules can hold both D8 and E8: a wall goes between them.",
      set: [[52,1]] },
    // 6
    { hint: "A5 has only these rooms left: A3 A4 A5, or none (it stays outside).\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[88,1]] },
    // 7
    { hint: "B8 has only these rooms left: C7 B8 C8, or B8 C8 D8.\nNo room that follows the rules can hold both B7 and B8: a wall goes between them.",
      set: [[105,1]] },
    // 8
    { hint: "B8 has only these rooms left: C7 B8 C8, or B8 C8 D8.\nEvery room that can hold B8 also holds C8: they share a room.",
      set: [[50,2]] },
    // 9
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 10
    { hint: "No room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[37,1]] },
    // 11
    { hint: "No room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[38,1]] },
    // 12
    { hint: "No room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[39,1]] },
    // 13
    { hint: "No room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[57,1]] },
    // 14
    { hint: "No room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[61,1]] },
    // 15
    { hint: "No room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[67,1]] },
    // 16
    { hint: "No room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[81,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only these rooms left: A1 B1 C1, or none (it stays outside), or C1 C2 D2.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG1 has only these rooms left: E1 F1 G1, or F1 G1 G2.\nNo room that follows the rules can hold both G1 and H1: a wall goes between them.",
      set: [[6,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[7,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 B3 B4.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[8,1]] },
    // 22
    { hint: "B2 has only these rooms left: B2 B3 B4, or B2 B3 C3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[65,2]] },
    // 23
    { hint: "B3 has only these rooms left: B2 B3 B4, or B2 B3 C3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[14,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B2 B3 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[15,1]] },
    // 25
    { hint: "B3 has only this room left: B2 B3 B4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[73,2]] },
    // 26
    { hint: "B4 has only this room left: B2 B3 B4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only these rooms left: E1 E2 E3, or E2 E3 F3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[17,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: B5 B6 B7.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[29,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA6 has only this room left: A6 A7 A8.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[35,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB6 has only this room left: B5 B6 B7.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[36,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA7 has only this room left: A6 A7 A8.\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[42,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB7 has only this room left: B5 B6 B7.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[43,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[44,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD7 has only this room left: D5 D6 D7.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[45,1]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: C4 C5 C6.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[30,1]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C4 C5 C6.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[23,1]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: C3 D3 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[24,1]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D5 D6 D7.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[31,1]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF6 has only this room left: F6 F7 F8.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[40,1]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nH5 has only these rooms left: H4 H5 H6, or H5 H6 H7, or H5 G6 H6.\nNo room that follows the rules can hold both G5 and H5: a wall goes between them.",
      set: [[34,1]] },
    // 41
    { hint: "H5 has only these rooms left: H4 H5 H6, or H5 H6 H7, or H5 G6 H6.\nEvery room that can hold H5 also holds H6: they share a room.",
      set: [[95,2]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE7 has only this room left: E5 E6 E7.\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.",
      set: [[46,1]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF7 has only this room left: F6 F7 F8.\nNo room that follows the rules can hold both F7 and G7: a wall goes between them.",
      set: [[47,1]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG6 has only this room left: G4 G5 G6.\nNo room that follows the rules can hold both G6 and H6: a wall goes between them.",
      set: [[41,1]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG4 has only this room left: G4 G5 G6.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[26,1]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG4 has only this room left: G4 G5 G6.\nNo room that follows the rules can hold both G4 and H4: a wall goes between them.",
      set: [[27,1]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF5 has only this room left: E4 F4 F5.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[32,1]] },
    // 48
    { hint: "E6 has only these rooms left: E5 E6 E7, or E6 E7 E8.\nEvery room that can hold E6 also holds E7: they share a room.",
      set: [[100,2]] },
    // 49
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF5 has only this room left: E4 F4 F5.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[33,1]] },
    // 50
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG7 has only this room left: G7 G8 H8.\nNo room that follows the rules can hold both G7 and H7: a wall goes between them.",
      set: [[48,1]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE8 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E8 and F8: a wall goes between them.",
      set: [[53,1]] },
    // 52
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF8 has only this room left: F6 F7 F8.\nNo room that follows the rules can hold both F8 and G8: a wall goes between them.",
      set: [[54,1]] },
    // 53
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[58,1]] },
    // 54
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG1 has only this room left: E1 F1 G1.\nNo room that follows the rules can hold both G1 and G2: a wall goes between them.",
      set: [[62,1]] },
    // 55
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: D1 C2 D2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 56
    { hint: "F1 has only this room left: E1 F1 G1.\nEvery room that can hold F1 also holds G1: they share a room.",
      set: [[5,2]] },
    // 57
    { hint: "E2 has only these rooms left: E1 E2 E3, or E2 E3 F3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[68,2]] },
    // 58
    { hint: "E3 has only these rooms left: E1 E2 E3, or E2 E3 F3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[76,1]] },
    // 59
    { hint: "E4 has only these rooms left: F3 E4 F4, or E4 F4 E5, or E4 F4 F5.\nEvery room that can hold E4 also holds F4: they share a room.",
      set: [[25,2]] },
    // 60
    { hint: "F6 has only these rooms left: F5 F6 F7, or F6 F7 F8.\nEvery room that can hold F6 also holds F7: they share a room.",
      set: [[101,2]] },
    // 61
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: E2 E3 F3.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[19,1]] },
    // 62
    { hint: "F2 has only these rooms left: F2 G2 F3, or F2 G2 G3, or F2 G2 H2.\nEvery room that can hold F2 also holds G2: they share a room.",
      set: [[12,2]] },
    // 63
    { hint: "G4 has only these rooms left: G3 G4 G5, or G4 G5 G6.\nEvery room that can hold G4 also holds G5: they share a room.",
      set: [[86,2]] },
    // 64
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: E1 F1 G1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[60,1]] },
    // 65
    { hint: "E3 has only this room left: E2 E3 F3.\nEvery room that can hold E3 also holds F3: they share a room.",
      set: [[18,2]] },
    // 66
    { hint: "F3 has only this room left: E2 E3 F3.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[69,1]] },
    // 67
    { hint: "F3 has only this room left: E2 E3 F3.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[77,1]] },
    // 68
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[64,1]] },
    // 69
    { hint: "A3 has only this room left: A3 A4 A5.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[72,2]] },
    // 70
    { hint: "A4 has only this room left: A3 A4 A5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[80,2]] },
    // 71
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: D1 C2 D2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[66,1]] },
    // 72
    { hint: "Leave out rooms that leave no room for a cell next to them.\nH1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both H1 and H2: a wall goes between them.",
      set: [[63,1]] },
    // 73
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG2 has only this room left: F2 G2 H2.\nNo room that follows the rules can hold both G2 and G3: a wall goes between them.",
      set: [[70,1]] },
    // 74
    { hint: "G2 has only this room left: F2 G2 H2.\nEvery room that can hold G2 also holds H2: they share a room.",
      set: [[13,2]] },
    // 75
    { hint: "H2 has only this room left: F2 G2 H2.\nNo room that follows the rules can hold both H2 and H3: a wall goes between them.",
      set: [[71,1]] },
    // 76
    { hint: "H3 has only this room left: G3 H3 H4.\nEvery room that can hold H3 also holds H4: they share a room.",
      set: [[79,2]] },
    // 77
    { hint: "H4 has only this room left: G3 H3 H4.\nNo room that follows the rules can hold both H4 and H5: a wall goes between them.",
      set: [[87,1]] },
    // 78
    { hint: "H6 has only this room left: H5 H6 H7.\nEvery room that can hold H6 also holds H7: they share a room.",
      set: [[103,2]] },
    // 79
    { hint: "H7 has only this room left: H5 H6 H7.\nNo room that follows the rules can hold both H7 and H8: a wall goes between them.",
      set: [[111,1]] },
    // 80
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C3 D3 D4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[74,1]] },
    // 81
    { hint: "D3 has only these rooms left: C3 D3 D4, or D3 D4 D5.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[75,2]] },
    // 82
    { hint: "D6 has only these rooms left: D5 D6 D7, or D6 D7 D8.\nEvery room that can hold D6 also holds D7: they share a room.",
      set: [[99,2]] },
    // 83
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG3 has only this room left: G3 H3 H4.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[78,1]] },
    // 84
    { hint: "G5 has only this room left: G4 G5 G6.\nEvery room that can hold G5 also holds G6: they share a room.",
      set: [[94,2]] },
    // 85
    { hint: "G6 has only this room left: G4 G5 G6.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[102,1]] },
    // 86
    { hint: "G8 has only this room left: G7 G8 H8.\nEvery room that can hold G8 also holds H8: they share a room.",
      set: [[55,2]] },
    // 87
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: C3 D3 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[83,1]] },
    // 88
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: E4 F4 F5.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[84,1]] },
    // 89
    { hint: "F4 has only this room left: E4 F4 F5.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[85,2]] },
    // 90
    { hint: "F5 has only this room left: E4 F4 F5.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[93,1]] },
    // 91
    { hint: "F7 has only this room left: F6 F7 F8.\nEvery room that can hold F7 also holds F8: they share a room.",
      set: [[109,2]] },
    // 92
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only this room left: C4 C5 C6.\nNo room that follows the rules can hold both C6 and C7: a wall goes between them.",
      set: [[98,1]] },
    // 93
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C7 and C8: a wall goes between them.",
      set: [[106,1]] },
    // 94
    { hint: "C8 has only this room left: B8 C8 D8.\nEvery room that can hold C8 also holds D8: they share a room.",
      set: [[51,2]] },
    // 95
    { hint: "D7 has only this room left: D5 D6 D7.\nNo room that follows the rules can hold both D7 and D8: a wall goes between them.",
      set: [[107,1]] },
    // 96
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE7 has only this room left: E5 E6 E7.\nNo room that follows the rules can hold both E7 and E8: a wall goes between them.",
      set: [[108,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
