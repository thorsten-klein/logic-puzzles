// Sashigane, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashigane', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlnYW5lIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCwwLDAsMCw0Miw0MSw0MSw0MCw0MSwwLDAsNDIsMCwwLDQxLDAsNDAsNDMsMCwxLDAsMCwwLDQzLDAsMCwwLDksMCwxLDAsMCw0Miw0LDAsMCw0MywwLDAsMCw0MCwwLDcsNDIsNDAsMCw0MywwLDEifX0',
  steps: [
    // 1
    { hint: "G1 has only these rooms left: G1 G2 G3 C4 D4 E4 F4 G4, or G1 F2 G2.\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 2
    { hint: "E2 has only these rooms left: C1 C2 D2 E2, or D1 D2 E2, or C2 D2 E2 C3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[10,1]] },
    // 3
    { hint: "A3 has only these rooms left: A3 A4 A5 A6 A7 B7, or A3 A4 B4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 4
    { hint: "F5 has only these rooms left: F4 F5 G5, or F5 G5 F6.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[28,1]] },
    // 5
    { hint: "A6 has only these rooms left: A3 A4 A5 A6 A7 B7, or A4 B4 A5 A6.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[30,1]] },
    // 6
    { hint: "F6 has only this room left: F5 G5 F6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[34,1]] },
    // 7
    { hint: "F6 has only this room left: F5 G5 F6.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[35,1]] },
    // 8
    { hint: "B7 has only this room left: A3 A4 A5 A6 A7 B7.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[37,1]] },
    // 9
    { hint: "E7 has only these rooms left: G5 G6 E7 F7 G7, or G6 E7 F7 G7.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[39,1]] },
    // 10
    { hint: "E2 has only these rooms left: C1 C2 D2 E2, or D1 D2 E2, or C2 D2 E2 C3.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[46,1]] },
    // 11
    { hint: "A3 has only these rooms left: A3 A4 A5 A6 A7 B7, or A3 A4 B4.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[49,1]] },
    // 12
    { hint: "E2 has only these rooms left: C1 C2 D2 E2, or D1 D2 E2, or C2 D2 E2 C3.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[53,1]] },
    // 13
    { hint: "G4 has only this room left: G1 G2 G3 C4 D4 E4 F4 G4.\nNo room that follows the rules can hold both G4 and G5: a wall goes between them.",
      set: [[69,1]] },
    // 14
    { hint: "B7 has only this room left: A3 A4 A5 A6 A7 B7.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[78,1]] },
    // 15
    { hint: "E7 has only these rooms left: G5 G6 E7 F7 G7, or G6 E7 F7 G7.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[81,1]] },
    // 16
    { hint: "F6 has only this room left: F5 G5 F6.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
    // 17
    { hint: "F5 has only these rooms left: F4 F5 G5, or F5 G5 F6.\nEvery room that can hold F5 also holds G5: they share a room.",
      set: [[29,2]] },
    // 18
    { hint: "G5 has only these rooms left: F4 F5 G5, or F5 G5 F6.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
    // 19
    { hint: "A7 has only this room left: A3 A4 A5 A6 A7 B7.\nEvery room that can hold A7 also holds B7: they share a room.",
      set: [[36,2]] },
    // 20
    { hint: "E7 has only this room left: G6 E7 F7 G7.\nEvery room that can hold E7 also holds F7: they share a room.",
      set: [[40,2]] },
    // 21
    { hint: "F7 has only this room left: G6 E7 F7 G7.\nEvery room that can hold F7 also holds G7: they share a room.",
      set: [[41,2]] },
    // 22
    { hint: "G1 has only these rooms left: G1 G2 G3 C4 D4 E4 F4 G4, or G1 F2 G2.\nEvery room that can hold G1 also holds G2: they share a room.",
      set: [[48,2]] },
    // 23
    { hint: "F1 has only these rooms left: F1 F2 E3 F3, or F1 F2 D3 E3 F3, or F1 F2 F3 G3.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 24
    { hint: "F1 has only these rooms left: F1 F2 E3 F3, or F1 F2 D3 E3 F3, or F1 F2 F3 G3.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[47,2]] },
    // 25
    { hint: "G2 has only this room left: G1 G2 G3 C4 D4 E4 F4 G4.\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[11,1]] },
    // 26
    { hint: "D3 has only these rooms left: F1 F2 D3 E3 F3, or D3 E3 E4, or D3 E3 F3 F4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[14,1]] },
    // 27
    { hint: "D3 has only these rooms left: F1 F2 D3 E3 F3, or D3 E3 E4, or D3 E3 F3 F4.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 28
    { hint: "D3 has only these rooms left: F1 F2 D3 E3 F3, or D3 E3 E4, or D3 E3 F3 F4.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[59,1]] },
    // 29
    { hint: "D3 has only these rooms left: F1 F2 D3 E3 F3, or D3 E3 E4, or D3 E3 F3 F4.\nEvery room that can hold D3 also holds E3: they share a room.",
      set: [[15,2]] },
    // 30
    { hint: "F2 has only these rooms left: F1 F2 D3 E3 F3, or F1 F2 F3 G3.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[54,2]] },
    // 31
    { hint: "F3 has only these rooms left: F1 F2 D3 E3 F3, or F1 F2 F3 G3.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[61,1]] },
    // 32
    { hint: "G2 has only this room left: G1 G2 G3 C4 D4 E4 F4 G4.\nEvery room that can hold G2 also holds G3: they share a room.",
      set: [[55,2]] },
    // 33
    { hint: "F3 has only this room left: F1 F2 D3 E3 F3.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[17,1]] },
    // 34
    { hint: "A3 has only these rooms left: A3 A4 A5 A6 A7 B7, or A3 A4 B4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[56,2]] },
    // 35
    { hint: "G3 has only this room left: G1 G2 G3 C4 D4 E4 F4 G4.\nEvery room that can hold G3 also holds G4: they share a room.",
      set: [[62,2]] },
    // 36
    { hint: "A6 has only this room left: A3 A4 A5 A6 A7 B7.\nEvery room that can hold A6 also holds A7: they share a room.",
      set: [[77,2]] },
    // 37
    { hint: "G6 has only this room left: G6 E7 F7 G7.\nEvery room that can hold G6 also holds G7: they share a room.",
      set: [[83,2]] },
    // 38
    { hint: "No room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 39
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 40
    { hint: "No room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 41
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[19,1]] },
    // 42
    { hint: "No room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[38,1]] },
    // 43
    { hint: "No room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[43,1]] },
    // 44
    { hint: "No room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
    // 45
    { hint: "No room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[65,1]] },
    // 46
    { hint: "No room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
    // 47
    { hint: "No room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 48
    { hint: "No room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[74,1]] },
    // 49
    { hint: "Every room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 50
    { hint: "Every room that can hold C4 also holds D4: they share a room.",
      set: [[20,2]] },
    // 51
    { hint: "Every room that can hold B6 also holds C6: they share a room.",
      set: [[31,2]] },
    // 52
    { hint: "Every room that can hold B2 also holds B3: they share a room.",
      set: [[50,2]] },
    // 53
    { hint: "Every room that can hold B3 also holds B4: they share a room.",
      set: [[57,2]] },
    // 54
    { hint: "A4 has only this room left: A3 A4 A5 A6 A7 B7.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 55
    { hint: "A4 has only this room left: A3 A4 A5 A6 A7 B7.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[63,2]] },
    // 56
    { hint: "A5 has only this room left: A3 A4 A5 A6 A7 B7.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 57
    { hint: "B5 has only these rooms left: B2 B3 B4 B5 C5, or B2 B3 B4 B5 C5 D5, or B2 B3 B4 B5 C5 D5 E5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[25,2]] },
    // 58
    { hint: "C5 has only these rooms left: B2 B3 B4 B5 C5, or B2 B3 B4 B5 C5 D5, or B2 B3 B4 B5 C5 D5 E5.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[72,1]] },
    // 59
    { hint: "B4 has only these rooms left: B2 B3 B4 B5 C5, or B2 B3 B4 B5 C5 D5, or B2 B3 B4 B5 C5 D5 E5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[64,2]] },
    // 60
    { hint: "A5 has only this room left: A3 A4 A5 A6 A7 B7.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[70,2]] },
    // 61
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only this room left: B6 C6 C7.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 62
    { hint: "C6 has only this room left: B6 C6 C7.\nEvery room that can hold C6 also holds C7: they share a room.",
      set: [[79,2]] },
    // 63
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: A1 B1 C1 D1 E1 A2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[44,1]] },
    // 64
    { hint: "C2 has only these rooms left: D1 C2 D2, or C2 D2 C3, or C2 D2 E2 C3.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[8,2]] },
    // 65
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[42,2]] },
    // 66
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: A1 B1 C1 D1 E1 A2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 67
    { hint: "C2 has only these rooms left: C2 D2 C3, or C2 D2 E2 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[51,2]] },
    // 68
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: F1 F2 D3 E3 F3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[60,1]] },
    // 69
    { hint: "E3 has only this room left: F1 F2 D3 E3 F3.\nEvery room that can hold E3 also holds F3: they share a room.",
      set: [[16,2]] },
    // 70
    { hint: "E4 has only this room left: G1 G2 G3 C4 D4 E4 F4 G4.\nEvery room that can hold E4 also holds F4: they share a room.",
      set: [[22,2]] },
    // 71
    { hint: "F4 has only this room left: G1 G2 G3 C4 D4 E4 F4 G4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[68,1]] },
    // 72
    { hint: "F4 has only this room left: G1 G2 G3 C4 D4 E4 F4 G4.\nEvery room that can hold F4 also holds G4: they share a room.",
      set: [[23,2]] },
    // 73
    { hint: "F5 has only this room left: F5 G5 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[75,2]] },
    // 74
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: G1 G2 G3 C4 D4 E4 F4 G4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[66,1]] },
    // 75
    { hint: "D4 has only this room left: G1 G2 G3 C4 D4 E4 F4 G4.\nEvery room that can hold D4 also holds E4: they share a room.",
      set: [[21,2]] },
    // 76
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: B2 B3 B4 B5 C5 D5 E5.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
