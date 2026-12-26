// Sashikazune, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikazune', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYXp1bmUiLCJkIjp7InIiOjcsImMiOjcsImciOiI0LDIsMCwwLDIsMCwwLDMsMCwyLDIsMCwwLDEsMCwwLDAsMyw0LDAsMiwwLDAsMyw0LDMsMCwwLDIsMywwLDAsMiwwLDIsMSwyLDAsMCwyLDAsMiwwLDIsMCwyLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "A1 has only these rooms left: A1 A2 A3 A4 B4, or A1 A2 A3 A4 B4 C4.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "A1 has only these rooms left: A1 A2 A3 A4 B4, or A1 A2 A3 A4 B4 C4.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[42,2]] },
    // 3
    { hint: "A2 has only these rooms left: A1 A2 A3 A4 B4, or A1 A2 A3 A4 B4 C4.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 4
    { hint: "A2 has only these rooms left: A1 A2 A3 A4 B4, or A1 A2 A3 A4 B4 C4.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[49,2]] },
    // 5
    { hint: "A3 has only these rooms left: A1 A2 A3 A4 B4, or A1 A2 A3 A4 B4 C4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 6
    { hint: "A3 has only these rooms left: A1 A2 A3 A4 B4, or A1 A2 A3 A4 B4 C4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[56,2]] },
    // 7
    { hint: "A5 has only these rooms left: A5 A6 B6, or A5 A6 B6 C6, or A5 A6 B6 C6 D6.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 8
    { hint: "A4 has only these rooms left: A1 A2 A3 A4 B4, or A1 A2 A3 A4 B4 C4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[63,1]] },
    // 9
    { hint: "A4 has only these rooms left: A1 A2 A3 A4 B4, or A1 A2 A3 A4 B4 C4.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[18,2]] },
    // 10
    { hint: "E3 has only these rooms left: B2 B3 C3 D3 E3, or B2 B3 C3 D3 E3 F3.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[53,1]] },
    // 11
    { hint: "B4 has only these rooms left: A1 A2 A3 A4 B4, or A1 A2 A3 A4 B4 C4.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[57,1]] },
    // 12
    { hint: "E3 has only these rooms left: B2 B3 C3 D3 E3, or B2 B3 C3 D3 E3 F3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[60,1]] },
    // 13
    { hint: "B5 has only this room left: B5 C5 D5 D6.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[64,1]] },
    // 14
    { hint: "B5 has only this room left: B5 C5 D5 D6.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 15
    { hint: "B5 has only this room left: B5 C5 D5 D6.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[25,2]] },
    // 16
    { hint: "C4 has only this room left: A1 A2 A3 A4 B4 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[20,1]] },
    // 17
    { hint: "C4 has only this room left: A1 A2 A3 A4 B4 C4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
    // 18
    { hint: "C4 has only this room left: A1 A2 A3 A4 B4 C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[65,1]] },
    // 19
    { hint: "C5 has only this room left: B5 C5 D5 D6.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[72,1]] },
    // 20
    { hint: "B7 has only these rooms left: C6 B7 C7, or C6 A7 B7 C7.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[78,1]] },
    // 21
    { hint: "C5 has only this room left: B5 C5 D5 D6.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[26,2]] },
    // 22
    { hint: "D5 has only this room left: B5 C5 D5 D6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[27,1]] },
    // 23
    { hint: "D5 has only this room left: B5 C5 D5 D6.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[66,1]] },
    // 24
    { hint: "B7 has only these rooms left: C6 B7 C7, or C6 A7 B7 C7.\nEvery room that can hold B7 also holds C7: they share a room.",
      set: [[37,2]] },
    // 25
    { hint: "C7 has only these rooms left: C6 B7 C7, or C6 A7 B7 C7.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[38,1]] },
    // 26
    { hint: "A5 has only these rooms left: A5 A6 B6, or A5 A6 B6 C6, or A5 A6 B6 C6 D6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[70,2]] },
    // 27
    { hint: "A7 has only this room left: C6 A7 B7 C7.\nNo room that follows the rules can hold both A6 and A7: a wall goes between them.",
      set: [[77,1]] },
    // 28
    { hint: "A6 has only these rooms left: A5 A6 B6, or A5 A6 B6 C6, or A5 A6 B6 C6 D6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[30,2]] },
    // 29
    { hint: "A7 has only this room left: C6 A7 B7 C7.\nEvery room that can hold A7 also holds B7: they share a room.",
      set: [[36,2]] },
    // 30
    { hint: "D5 has only this room left: B5 C5 D5 D6.\nEvery room that can hold D5 also holds D6: they share a room.",
      set: [[73,2]] },
    // 31
    { hint: "D6 has only this room left: B5 C5 D5 D6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 32
    { hint: "D6 has only this room left: B5 C5 D5 D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[33,1]] },
    // 33
    { hint: "D6 has only this room left: B5 C5 D5 D6.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[80,1]] },
    // 34
    { hint: "D7 has only this room left: E6 D7 E7.\nEvery room that can hold D7 also holds E7: they share a room.",
      set: [[39,2]] },
    // 35
    { hint: "E7 has only this room left: E6 D7 E7.\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.",
      set: [[40,1]] },
    // 36
    { hint: "No room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[8,1]] },
    // 37
    { hint: "No room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
    // 38
    { hint: "No room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[74,1]] },
    // 39
    { hint: "No room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
    // 40
    { hint: "Every room that can hold E4 also holds F4: they share a room.",
      set: [[22,2]] },
    // 41
    { hint: "E5 has only these rooms left: E5 F5 F6, or E5 F5 F6 F7.\nEvery room that can hold E5 also holds F5: they share a room.",
      set: [[28,2]] },
    // 42
    { hint: "F5 has only these rooms left: E5 F5 F6, or E5 F5 F6 F7.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[29,1]] },
    // 43
    { hint: "F5 has only these rooms left: E5 F5 F6, or E5 F5 F6 F7.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[68,1]] },
    // 44
    { hint: "F5 has only these rooms left: E5 F5 F6, or E5 F5 F6 F7.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[75,2]] },
    // 45
    { hint: "E6 has only this room left: E6 D7 E7.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[34,1]] },
    // 46
    { hint: "G6 has only this room left: G6 F7 G7.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[35,1]] },
    // 47
    { hint: "E6 has only this room left: E6 D7 E7.\nEvery room that can hold E6 also holds E7: they share a room.",
      set: [[81,2]] },
    // 48
    { hint: "G6 has only this room left: G6 F7 G7.\nEvery room that can hold G6 also holds G7: they share a room.",
      set: [[83,2]] },
    // 49
    { hint: "No room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[61,1]] },
    // 50
    { hint: "Every room that can hold F4 also holds G4: they share a room.",
      set: [[23,2]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: B1 C1 C2.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 52
    { hint: "D4 has only these rooms left: G3 D4 E4 F4 G4, or D4 E4 F4 G4 G5.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[59,1]] },
    // 53
    { hint: "D4 has only these rooms left: G3 D4 E4 F4 G4, or D4 E4 F4 G4 G5.\nEvery room that can hold D4 also holds E4: they share a room.",
      set: [[21,2]] },
    // 54
    { hint: "C1 has only these rooms left: B1 C1 C2, or B1 C1 C2 C3, or C1 C2 B3 C3.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[44,2]] },
    // 55
    { hint: "C2 has only these rooms left: B1 C1 C2, or B1 C1 C2 C3, or C1 C2 B3 C3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 56
    { hint: "B1 has only these rooms left: B1 C1 C2, or B1 C1 C2 C3.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[43,1]] },
    // 57
    { hint: "B1 has only these rooms left: B1 C1 C2, or B1 C1 C2 C3.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 58
    { hint: "Every room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 59
    { hint: "No room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 60
    { hint: "No room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[46,1]] },
    // 61
    { hint: "Every room that can hold E2 also holds F2: they share a room.",
      set: [[10,2]] },
    // 62
    { hint: "F3 has only these rooms left: B2 B3 C3 D3 E3 F3, or E2 F2 F3.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[17,1]] },
    // 63
    { hint: "Every room that can hold B3 also holds C3: they share a room.",
      set: [[13,2]] },
    // 64
    { hint: "C2 has only this room left: B1 C1 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[51,1]] },
    // 65
    { hint: "Every room that can hold D1 also holds D2: they share a room.",
      set: [[45,2]] },
    // 66
    { hint: "Every room that can hold B2 also holds B3: they share a room.",
      set: [[50,2]] },
    // 67
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB6 has only this room left: A5 A6 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[31,1]] },
    // 68
    { hint: "C6 has only this room left: C6 A7 B7 C7.\nEvery room that can hold C6 also holds C7: they share a room.",
      set: [[79,2]] },
    // 69
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF1 has only this room left: D1 E1 F1 G1 D2.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[47,1]] },
    // 70
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG1 has only this room left: D1 E1 F1 G1 D2.\nNo room that follows the rules can hold both G1 and G2: a wall goes between them.",
      set: [[48,1]] },
    // 71
    { hint: "G2 has only this room left: E2 F2 G2 G3.\nEvery room that can hold G2 also holds G3: they share a room.",
      set: [[55,2]] },
    // 72
    { hint: "G3 has only this room left: E2 F2 G2 G3.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[62,1]] },
    // 73
    { hint: "G4 has only this room left: D4 E4 F4 G4 G5.\nEvery room that can hold G4 also holds G5: they share a room.",
      set: [[69,2]] },
    // 74
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D1 E1 F1 G1 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 75
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: E2 F2 G2 G3.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[54,1]] },
    // 76
    { hint: "F2 has only this room left: E2 F2 G2 G3.\nEvery room that can hold F2 also holds G2: they share a room.",
      set: [[11,2]] },
    // 77
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF6 has only this room left: E5 F5 F6.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
