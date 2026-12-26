// Yokibunkatsu, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yokibunkatsu', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoieW9raWJ1bmthdHN1IiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMCwwLDAsMCwwLDAsMCwwLDAsMSwxLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDAsMSwxLDAsMCwwLDAsMCwxLDAsMSwwLDEsMCwwLDAsMCwwLDAsMCwwLDEsMCIsIngiOiIxMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMTAwIn19',
  steps: [
    // 1
    { hint: "E2 has only this room left: E2 E3 E4 E5 F5.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[10,1]] },
    // 2
    { hint: "E2 has only this room left: E2 E3 E4 E5 F5.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[11,1]] },
    // 3
    { hint: "A4 has only this room left: A4 A5 A6 A7 B7.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 4
    { hint: "H6 has only these rooms left: G3 H3 H4 H5 H6, or H5 H6 H7 G8 H8.\nNo room that follows the rules can hold both G6 and H6: a wall goes between them.",
      set: [[41,1]] },
    // 5
    { hint: "H7 has only this room left: H5 H6 H7 G8 H8.\nNo room that follows the rules can hold both G7 and H7: a wall goes between them.",
      set: [[48,1]] },
    // 6
    { hint: "E2 has only this room left: E2 E3 E4 E5 F5.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[60,1]] },
    // 7
    { hint: "A4 has only this room left: A4 A5 A6 A7 B7.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[72,1]] },
    // 8
    { hint: "G8 has only this room left: H5 H6 H7 G8 H8.\nNo room that follows the rules can hold both G7 and G8: a wall goes between them.",
      set: [[110,1]] },
    // 9
    { hint: "G8 has only this room left: H5 H6 H7 G8 H8.\nEvery room that can hold G8 also holds H8: they share a room.",
      set: [[55,2]] },
    // 10
    { hint: "E2 has only this room left: E2 E3 E4 E5 F5.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[68,2]] },
    // 11
    { hint: "E3 has only this room left: E2 E3 E4 E5 F5.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[17,1]] },
    // 12
    { hint: "E3 has only this room left: E2 E3 E4 E5 F5.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[18,1]] },
    // 13
    { hint: "E3 has only this room left: E2 E3 E4 E5 F5.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[76,2]] },
    // 14
    { hint: "E4 has only this room left: E2 E3 E4 E5 F5.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[24,1]] },
    // 15
    { hint: "E4 has only this room left: E2 E3 E4 E5 F5.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[25,1]] },
    // 16
    { hint: "A4 has only this room left: A4 A5 A6 A7 B7.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[80,2]] },
    // 17
    { hint: "A5 has only this room left: A4 A5 A6 A7 B7.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[28,1]] },
    // 18
    { hint: "E4 has only this room left: E2 E3 E4 E5 F5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[84,2]] },
    // 19
    { hint: "E5 has only this room left: E2 E3 E4 E5 F5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[31,1]] },
    // 20
    { hint: "G5 has only these rooms left: F4 F5 G5 G6 G7, or G4 F5 G5 G6 G7, or G4 G5 G6 F7 G7.\nNo room that follows the rules can hold both G5 and H5: a wall goes between them.",
      set: [[34,1]] },
    // 21
    { hint: "D6 has only these rooms left: B5 C5 D5 D6 E6, or C5 D5 D6 E6 E7, or D5 D6 E6 E7 E8.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[37,1]] },
    // 22
    { hint: "E5 has only this room left: E2 E3 E4 E5 F5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[92,1]] },
    // 23
    { hint: "D6 has only these rooms left: B5 C5 D5 D6 E6, or C5 D5 D6 E6 E7, or D5 D6 E6 E7 E8.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[99,1]] },
    // 24
    { hint: "E5 has only this room left: E2 E3 E4 E5 F5.\nEvery room that can hold E5 also holds F5: they share a room.",
      set: [[32,2]] },
    // 25
    { hint: "F5 has only this room left: E2 E3 E4 E5 F5.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[33,1]] },
    // 26
    { hint: "F5 has only this room left: E2 E3 E4 E5 F5.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[85,1]] },
    // 27
    { hint: "D6 has only these rooms left: B5 C5 D5 D6 E6, or C5 D5 D6 E6 E7, or D5 D6 E6 E7 E8.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[38,2]] },
    // 28
    { hint: "D7 has only these rooms left: D7 E7 B8 C8 D8, or D7 B8 C8 D8 E8, or D7 A8 B8 C8 D8.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[44,1]] },
    // 29
    { hint: "F7 has only these rooms left: G4 G5 G6 F7 G7, or G6 E7 F7 G7 E8.\nEvery room that can hold F7 also holds G7: they share a room.",
      set: [[47,2]] },
    // 30
    { hint: "A5 has only this room left: A4 A5 A6 A7 B7.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[88,2]] },
    // 31
    { hint: "A6 has only this room left: A4 A5 A6 A7 B7.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[35,1]] },
    // 32
    { hint: "G5 has only this room left: G4 G5 G6 F7 G7.\nEvery room that can hold G5 also holds G6: they share a room.",
      set: [[94,2]] },
    // 33
    { hint: "F7 has only this room left: G4 G5 G6 F7 G7.\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.",
      set: [[46,1]] },
    // 34
    { hint: "A6 has only this room left: A4 A5 A6 A7 B7.\nEvery room that can hold A6 also holds A7: they share a room.",
      set: [[96,2]] },
    // 35
    { hint: "A7 has only this room left: A4 A5 A6 A7 B7.\nNo room that follows the rules can hold both A7 and A8: a wall goes between them.",
      set: [[104,1]] },
    // 36
    { hint: "A7 has only this room left: A4 A5 A6 A7 B7.\nEvery room that can hold A7 also holds B7: they share a room.",
      set: [[42,2]] },
    // 37
    { hint: "B7 has only this room left: A4 A5 A6 A7 B7.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[43,1]] },
    // 38
    { hint: "B7 has only this room left: A4 A5 A6 A7 B7.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[97,1]] },
    // 39
    { hint: "B7 has only this room left: A4 A5 A6 A7 B7.\nNo room that follows the rules can hold both B7 and B8: a wall goes between them.",
      set: [[105,1]] },
    // 40
    { hint: "C7 has only these rooms left: B4 B5 B6 C6 C7, or B5 C5 D5 C6 C7, or C5 D5 B6 C6 C7.\nNo room that follows the rules can hold both C7 and C8: a wall goes between them.",
      set: [[106,1]] },
    // 41
    { hint: "A8 has only this room left: D7 A8 B8 C8 D8.\nEvery room that can hold A8 also holds B8: they share a room.",
      set: [[49,2]] },
    // 42
    { hint: "D7 has only this room left: D7 A8 B8 C8 D8.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[45,1]] },
    // 43
    { hint: "D8 has only this room left: D7 A8 B8 C8 D8.\nNo room that follows the rules can hold both D8 and E8: a wall goes between them.",
      set: [[52,1]] },
    // 44
    { hint: "B8 has only this room left: D7 A8 B8 C8 D8.\nEvery room that can hold B8 also holds C8: they share a room.",
      set: [[50,2]] },
    // 45
    { hint: "C8 has only this room left: D7 A8 B8 C8 D8.\nEvery room that can hold C8 also holds D8: they share a room.",
      set: [[51,2]] },
    // 46
    { hint: "G6 has only this room left: G4 G5 G6 F7 G7.\nEvery room that can hold G6 also holds G7: they share a room.",
      set: [[102,2]] },
    // 47
    { hint: "D7 has only this room left: D7 A8 B8 C8 D8.\nEvery room that can hold D7 also holds D8: they share a room.",
      set: [[107,2]] },
    // 48
    { hint: "H7 has only this room left: H5 H6 H7 G8 H8.\nEvery room that can hold H7 also holds H8: they share a room.",
      set: [[111,2]] },
    // 49
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[8,1]] },
    // 50
    { hint: "No room that follows the rules can hold both G2 and G3: a wall goes between them.",
      set: [[70,1]] },
    // 51
    { hint: "Every room that can hold A3 also holds B3: they share a room.",
      set: [[14,2]] },
    // 52
    { hint: "C6 has only these rooms left: B4 B5 B6 C6 C7, or B5 C5 D5 C6 C7, or C5 D5 B6 C6 C7.\nEvery room that can hold C6 also holds C7: they share a room.",
      set: [[98,2]] },
    // 53
    { hint: "No room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[73,1]] },
    // 54
    { hint: "Every room that can hold G1 also holds G2: they share a room.",
      set: [[62,2]] },
    // 55
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 B2 A3 B3 C3.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 56
    { hint: "B1 has only this room left: B1 B2 A3 B3 C3.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[57,2]] },
    // 57
    { hint: "C1 has only these rooms left: C1 D1 E1 F1 C2, or C1 C2 D2 D3 D4.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[58,2]] },
    // 58
    { hint: "C2 has only these rooms left: C1 D1 E1 F1 C2, or C1 C2 D2 D3 D4.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[66,1]] },
    // 59
    { hint: "B3 has only these rooms left: B1 B2 A3 B3 C3, or A3 B3 C3 D3 C4, or A3 B3 C3 C4 D4.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[15,2]] },
    // 60
    { hint: "B6 has only these rooms left: B4 B5 B6 C6 C7, or C5 D5 B6 C6 C7.\nEvery room that can hold B6 also holds C6: they share a room.",
      set: [[36,2]] },
    // 61
    { hint: "B2 has only this room left: B1 B2 A3 B3 C3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[65,2]] },
    // 62
    { hint: "C3 has only this room left: B1 B2 A3 B3 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[16,1]] },
    // 63
    { hint: "C3 has only this room left: B1 B2 A3 B3 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[74,1]] },
    // 64
    { hint: "Every room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 65
    { hint: "No room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[61,1]] },
    // 66
    { hint: "Every room that can hold C4 also holds D4: they share a room.",
      set: [[23,2]] },
    // 67
    { hint: "C2 has only this room left: C1 D1 E1 F1 C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[9,1]] },
    // 68
    { hint: "C1 has only this room left: C1 D1 E1 F1 C2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 69
    { hint: "D1 has only this room left: C1 D1 E1 F1 C2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[59,1]] },
    // 70
    { hint: "D1 has only this room left: C1 D1 E1 F1 C2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 71
    { hint: "F1 has only this room left: C1 D1 E1 F1 C2.\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 72
    { hint: "D2 has only these rooms left: D2 D3 C4 D4 D5, or D2 D3 C4 D4 C5.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[67,2]] },
    // 73
    { hint: "B4 has only this room left: B4 B5 B6 C6 C7.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 74
    { hint: "D3 has only these rooms left: D2 D3 C4 D4 D5, or D2 D3 C4 D4 C5.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[75,2]] },
    // 75
    { hint: "B4 has only this room left: B4 B5 B6 C6 C7.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[81,2]] },
    // 76
    { hint: "B5 has only this room left: B4 B5 B6 C6 C7.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[29,1]] },
    // 77
    { hint: "B5 has only this room left: B4 B5 B6 C6 C7.\nEvery room that can hold B5 also holds B6: they share a room.",
      set: [[89,2]] },
    // 78
    { hint: "C6 has only this room left: B4 B5 B6 C6 C7.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[90,1]] },
    // 79
    { hint: "E6 has only these rooms left: C5 D5 D6 E6 E7, or D5 D6 E6 E7 E8.\nEvery room that can hold E6 also holds E7: they share a room.",
      set: [[100,2]] },
    // 80
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG1 has only this room left: G1 F2 G2 F3 F4.\nNo room that follows the rules can hold both G1 and H1: a wall goes between them.",
      set: [[6,1]] },
    // 81
    { hint: "H1 has only these rooms left: H1 H2 G3 H3 H4, or H1 H2 G3 H3 G4.\nEvery room that can hold H1 also holds H2: they share a room.",
      set: [[63,2]] },
    // 82
    { hint: "G2 has only this room left: G1 F2 G2 F3 F4.\nNo room that follows the rules can hold both G2 and H2: a wall goes between them.",
      set: [[13,1]] },
    // 83
    { hint: "F4 has only these rooms left: G1 F2 G2 F3 F4, or F2 F3 G3 H3 F4.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[26,1]] },
    // 84
    { hint: "H2 has only these rooms left: H1 H2 G3 H3 H4, or H1 H2 G3 H3 G4.\nEvery room that can hold H2 also holds H3: they share a room.",
      set: [[71,2]] },
    // 85
    { hint: "H5 has only this room left: H5 H6 H7 G8 H8.\nNo room that follows the rules can hold both H4 and H5: a wall goes between them.",
      set: [[87,1]] },
    // 86
    { hint: "F2 has only these rooms left: G1 F2 G2 F3 F4, or F2 F3 G3 G4 H4.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[69,2]] },
    // 87
    { hint: "H5 has only this room left: H5 H6 H7 G8 H8.\nEvery room that can hold H5 also holds H6: they share a room.",
      set: [[95,2]] },
    // 88
    { hint: "H6 has only this room left: H5 H6 H7 G8 H8.\nEvery room that can hold H6 also holds H7: they share a room.",
      set: [[103,2]] },
    // 89
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: G1 F2 G2 F3 F4.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[19,1]] },
    // 90
    { hint: "H4 has only this room left: H1 H2 G3 H3 H4.\nNo room that follows the rules can hold both G4 and H4: a wall goes between them.",
      set: [[27,1]] },
    // 91
    { hint: "F2 has only this room left: G1 F2 G2 F3 F4.\nEvery room that can hold F2 also holds G2: they share a room.",
      set: [[12,2]] },
    // 92
    { hint: "G3 has only these rooms left: H1 H2 G3 H3 H4, or H1 H2 G3 H3 G4.\nEvery room that can hold G3 also holds H3: they share a room.",
      set: [[20,2]] },
    // 93
    { hint: "F3 has only this room left: G1 F2 G2 F3 F4.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[77,2]] },
    // 94
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: D2 D3 C4 D4 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[30,1]] },
    // 95
    { hint: "E7 has only this room left: D5 D6 E6 E7 E8.\nEvery room that can hold E7 also holds E8: they share a room.",
      set: [[108,2]] },
    // 96
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG3 has only this room left: H1 H2 G3 H3 H4.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[78,1]] },
    // 97
    { hint: "H3 has only this room left: H1 H2 G3 H3 H4.\nEvery room that can hold H3 also holds H4: they share a room.",
      set: [[79,2]] },
    // 98
    { hint: "G4 has only this room left: G4 G5 G6 F7 G7.\nEvery room that can hold G4 also holds G5: they share a room.",
      set: [[86,2]] },
    // 99
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D2 D3 C4 D4 C5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[83,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
