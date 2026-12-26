// Anraikumozaiku, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('anraikumozaiku', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYW5yYWlrdW1vemFpa3UiLCJkIjp7InIiOjcsImMiOjcsImciOiIwLDEsMCwwLDAsMCwxLDEsMSwxLDAsMCwxLDAsMCwwLDEsMCwxLDAsMCwxLDAsMCwwLDEsMCwxLDEsMCwwLDEsMSwxLDEsMSwxLDAsMSwwLDEsMCwwLDEsMSwwLDEsMCwxIiwieCI6IjAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAiLCJwcmVzZXQiOiIwMTAwMDAwMDAwMDEwMDAwMDAwMTEwMDAwMDAwMDAwMDAwMDAwMDAwMTEwMDAwMDAxMDAwMDAwMTAwMTAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMTAifX0',
  steps: [
    // 1
    { hint: "E5 has only these rooms left: E5, or E5 E6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[27,1]] },
    // 2
    { hint: "E5 has only these rooms left: E5, or E5 E6.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[28,1]] },
    // 3
    { hint: "G5 has only these rooms left: G5, or G5 G6.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[29,1]] },
    // 4
    { hint: "A6 has only these rooms left: A6, or A6 A7.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[30,1]] },
    // 5
    { hint: "B7 has only these rooms left: A7 B7, or B7.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[37,1]] },
    // 6
    { hint: "B1 has only these rooms left: A1 B1, or B1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[43,1]] },
    // 7
    { hint: "A5 has only these rooms left: A5, or A5 B5, or A5 B5 C5.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[63,1]] },
    // 8
    { hint: "E5 has only these rooms left: E5, or E5 E6.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
    // 9
    { hint: "G5 has only these rooms left: G5, or G5 G6.\nNo room that follows the rules can hold both G4 and G5: a wall goes between them.",
      set: [[69,1]] },
    // 10
    { hint: "A6 has only these rooms left: A6, or A6 A7.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[70,1]] },
    // 11
    { hint: "F5 has only these rooms left: F3 F4 F5, or F4 F5, or F5.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[75,1]] },
    // 12
    { hint: "B7 has only these rooms left: A7 B7, or B7.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[78,1]] },
    // 13
    { hint: "No room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 14
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 15
    { hint: "No room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[51,1]] },
    // 16
    { hint: "No room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[60,1]] },
    // 17
    { hint: "No room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA7 has only this room left: A6 A7.\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[36,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B2 B3 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: B5 C5 B6 C6.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 24
    { hint: "C5 has only these rooms left: B5 C5 B6 C6, or C5 C6 C7.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[72,2]] },
    // 25
    { hint: "C6 has only these rooms left: B5 C5 B6 C6, or C5 C6 C7.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[33,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: E5 E6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[34,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF6 has only this room left: F6.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[35,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[14,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D3 D4 D5.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 31
    { hint: "Every room that can hold D4 also holds D5: they share a room.",
      set: [[66,2]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: E4.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[22,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D3 D4 D5.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[15,1]] },
    // 34
    { hint: "D3 has only these rooms left: D1 D2 D3 D4 D5, or D2 D3 D4 D5, or D3 D4 D5.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[59,2]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: C1 D1 C2 D2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 36
    { hint: "C1 has only these rooms left: C1 C2, or C1 D1 C2 D2.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[44,2]] },
    // 37
    { hint: "D1 has only these rooms left: C1 D1 C2 D2, or D1 D2 D3 D4 D5.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[45,2]] },
    // 38
    { hint: "D2 has only these rooms left: C1 D1 C2 D2, or D1 D2 D3 D4 D5.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E2 E3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[10,1]] },
    // 40
    { hint: "E2 has only these rooms left: E1 E2 E3, or E2 E3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[53,2]] },
    // 41
    { hint: "E3 has only these rooms left: E1 E2 E3, or E2 E3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[16,1]] },
    // 42
    { hint: "G3 has only these rooms left: F3 G3 F4 G4, or G3 G4.\nEvery room that can hold G3 also holds G4: they share a room.",
      set: [[62,2]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: F3 F4 F5.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[17,1]] },
    // 44
    { hint: "G4 has only this room left: G3 G4.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[23,1]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD7 has only this room left: C7 D7.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[39,1]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[42,1]] },
    // 47
    { hint: "A1 has only this room left: A1 B1.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: E1 F1 G1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[46,1]] },
    // 49
    { hint: "E1 has only this room left: E1 F1 G1.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 50
    { hint: "F1 has only this room left: E1 F1 G1.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[47,1]] },
    // 51
    { hint: "F1 has only this room left: E1 F1 G1.\nEvery room that can hold F1 also holds G1: they share a room.",
      set: [[5,2]] },
    // 52
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[49,1]] },
    // 53
    { hint: "A3 has only this room left: A3 A4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[56,2]] },
    // 54
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: C1 D1 C2 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 55
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[54,1]] },
    // 56
    { hint: "F3 has only this room left: F3 F4 F5.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[61,2]] },
    // 57
    { hint: "F4 has only this room left: F3 F4 F5.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[68,2]] },
    // 58
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B2 B3 B4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[64,1]] },
    // 59
    { hint: "B5 has only these rooms left: B5 B6, or B5 C5 B6 C6.\nEvery room that can hold B5 also holds B6: they share a room.",
      set: [[71,2]] },
    // 60
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG5 has only this room left: G5.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
    // 61
    { hint: "G6 has only this room left: G6 G7.\nEvery room that can hold G6 also holds G7: they share a room.",
      set: [[83,2]] },
    // 62
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only this room left: B5 C5 B6 C6.\nNo room that follows the rules can hold both C6 and C7: a wall goes between them.",
      set: [[79,1]] },
    // 63
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: D6.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[80,1]] },
    // 64
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: E5 E6.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[81,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
