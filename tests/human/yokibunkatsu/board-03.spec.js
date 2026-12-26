// Yokibunkatsu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yokibunkatsu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoieW9raWJ1bmthdHN1IiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCwwLDAsMCwwLDAsMCwwLDEsMCwxLDAsMCwxLDAsMSwxLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDAsMSwwLDEsMSwwLDAsMCwwLDAsMCwwLDAsMCIsIngiOiIwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMTAxMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "F2 has only this room left: G1 F2 G2 F3 F4.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[10,1]] },
    // 2
    { hint: "F2 has only this room left: G1 F2 G2 F3 F4.\nEvery room that can hold F2 also holds G2: they share a room.",
      set: [[11,2]] },
    // 3
    { hint: "G2 has only this room left: G1 F2 G2 F3 F4.\nNo room that follows the rules can hold both G2 and G3: a wall goes between them.",
      set: [[55,1]] },
    // 4
    { hint: "G1 has only this room left: G1 F2 G2 F3 F4.\nEvery room that can hold G1 also holds G2: they share a room.",
      set: [[48,2]] },
    // 5
    { hint: "F2 has only this room left: G1 F2 G2 F3 F4.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[54,2]] },
    // 6
    { hint: "F3 has only this room left: G1 F2 G2 F3 F4.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[16,1]] },
    // 7
    { hint: "F3 has only this room left: G1 F2 G2 F3 F4.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[17,1]] },
    // 8
    { hint: "F3 has only this room left: G1 F2 G2 F3 F4.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[61,2]] },
    // 9
    { hint: "F4 has only this room left: G1 F2 G2 F3 F4.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[22,1]] },
    // 10
    { hint: "F4 has only this room left: G1 F2 G2 F3 F4.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[23,1]] },
    // 11
    { hint: "F4 has only this room left: G1 F2 G2 F3 F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[68,1]] },
    // 12
    { hint: "G3 has only this room left: G3 G4 F5 G5 G6.\nEvery room that can hold G3 also holds G4: they share a room.",
      set: [[62,2]] },
    // 13
    { hint: "G6 has only these rooms left: G3 G4 F5 G5 G6, or E4 E5 F5 G5 G6.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[83,1]] },
    // 14
    { hint: "G4 has only this room left: G3 G4 F5 G5 G6.\nEvery room that can hold G4 also holds G5: they share a room.",
      set: [[69,2]] },
    // 15
    { hint: "G5 has only this room left: G3 G4 F5 G5 G6.\nEvery room that can hold G5 also holds G6: they share a room.",
      set: [[76,2]] },
    // 16
    { hint: "No room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 17
    { hint: "No room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[33,1]] },
    // 18
    { hint: "No room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[50,1]] },
    // 19
    { hint: "Every room that can hold E6 also holds E7: they share a room.",
      set: [[81,2]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 A2 A3 B3 B4.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 21
    { hint: "B2 has only these rooms left: A1 B1 C1 D1 B2, or B1 C1 D1 E1 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 22
    { hint: "Every room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 23
    { hint: "No room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[44,1]] },
    // 24
    { hint: "Every room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 25
    { hint: "No room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[15,1]] },
    // 26
    { hint: "Every room that can hold A2 also holds A3: they share a room.",
      set: [[49,2]] },
    // 27
    { hint: "Every room that can hold A3 also holds B3: they share a room.",
      set: [[12,2]] },
    // 28
    { hint: "Every room that can hold A6 also holds B6: they share a room.",
      set: [[30,2]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2 A3 B3 B4.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 30
    { hint: "A1 has only these rooms left: A1 A2 A3 B3 A4, or A1 A2 A3 B3 B4.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[42,2]] },
    // 31
    { hint: "Every room that can hold A5 also holds A6: they share a room.",
      set: [[70,2]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C2 C3 D3 D4 D5.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[8,1]] },
    // 33
    { hint: "D3 has only these rooms left: C2 C3 D3 B4 C4, or C2 C3 D3 D4 D5, or C3 D3 A4 B4 C4.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 34
    { hint: "C2 has only these rooms left: C2 C3 D3 B4 C4, or C2 C3 B4 C4 D4, or C2 C3 D3 D4 D5.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[51,2]] },
    // 35
    { hint: "A4 has only these rooms left: A1 A2 A3 B3 A4, or A4 A5 A6 B6 B7.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 36
    { hint: "D4 has only these rooms left: C2 C3 B4 C4 D4, or C2 C3 D3 D4 D5.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 37
    { hint: "E3 has only these rooms left: E1 D2 E2 E3 E4, or D2 E2 E3 E4 E5, or E2 E3 E4 E5 F5.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[60,2]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: A1 A2 A3 B3 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[19,1]] },
    // 39
    { hint: "D4 has only this room left: C2 C3 D3 D4 D5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[20,1]] },
    // 40
    { hint: "C3 has only this room left: C2 C3 D3 D4 D5.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
    // 41
    { hint: "C3 has only this room left: C2 C3 D3 D4 D5.\nEvery room that can hold C3 also holds D3: they share a room.",
      set: [[14,2]] },
    // 42
    { hint: "D3 has only this room left: C2 C3 D3 D4 D5.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[59,2]] },
    // 43
    { hint: "C4 has only these rooms left: C4 C5 C6 D6 C7, or C4 C5 C6 D6 D7.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[65,2]] },
    // 44
    { hint: "C5 has only these rooms left: C4 C5 C6 D6 C7, or C4 C5 C6 D6 D7.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 45
    { hint: "D4 has only this room left: C2 C3 D3 D4 D5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[66,2]] },
    // 46
    { hint: "D5 has only this room left: C2 C3 D3 D4 D5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[27,1]] },
    // 47
    { hint: "D5 has only this room left: C2 C3 D3 D4 D5.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 48
    { hint: "C5 has only these rooms left: C4 C5 C6 D6 C7, or C4 C5 C6 D6 D7.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[72,2]] },
    // 49
    { hint: "B6 has only these rooms left: A4 A5 A6 B6 B7, or A5 A6 B6 B7 C7.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[31,1]] },
    // 50
    { hint: "C6 has only these rooms left: C4 C5 C6 D6 C7, or C4 C5 C6 D6 D7.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[32,2]] },
    // 51
    { hint: "B6 has only these rooms left: A4 A5 A6 B6 B7, or A5 A6 B6 B7 C7.\nEvery room that can hold B6 also holds B7: they share a room.",
      set: [[78,2]] },
    // 52
    { hint: "E7 has only these rooms left: E5 E6 D7 E7 F7, or E6 C7 D7 E7 F7, or E6 D7 E7 F7 G7.\nEvery room that can hold E7 also holds F7: they share a room.",
      set: [[40,2]] },
    // 53
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: D2 E2 E3 E4 E5.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[28,1]] },
    // 54
    { hint: "F5 has only this room left: G3 G4 F5 G5 G6.\nEvery room that can hold F5 also holds G5: they share a room.",
      set: [[29,2]] },
    // 55
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB7 has only this room left: A4 A5 A6 B6 B7.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[37,1]] },
    // 56
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC7 has only this room left: C4 C5 C6 D6 C7.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[38,1]] },
    // 57
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: B1 C1 D1 E1 B2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 58
    { hint: "D1 has only this room left: B1 C1 D1 E1 B2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 59
    { hint: "E1 has only this room left: B1 C1 D1 E1 B2.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[46,1]] },
    // 60
    { hint: "D2 has only this room left: D2 E2 E3 E4 E5.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[9,2]] },
    // 61
    { hint: "B1 has only this room left: B1 C1 D1 E1 B2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[43,2]] },
    // 62
    { hint: "E2 has only this room left: D2 E2 E3 E4 E5.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[53,2]] },
    // 63
    { hint: "E4 has only this room left: D2 E2 E3 E4 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[67,2]] },
    // 64
    { hint: "E5 has only this room left: D2 E2 E3 E4 E5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[74,1]] },
    // 65
    { hint: "F7 has only this room left: E6 D7 E7 F7 G7.\nEvery room that can hold F7 also holds G7: they share a room.",
      set: [[41,2]] },
    // 66
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A1 A2 A3 B3 B4.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[56,1]] },
    // 67
    { hint: "B3 has only this room left: A1 A2 A3 B3 B4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[57,2]] },
    // 68
    { hint: "A4 has only this room left: A4 A5 A6 B6 B7.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[63,2]] },
    // 69
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: C4 C5 C6 D6 C7.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[80,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
