// Raneko, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('raneko', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicmFuZWtvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCwwLDMsMCwxLDUsMCwwLDAsMiwxLDAsMCwwLDQsMywwLDEsMSwwLDQsMCwwLDEsMywxLDAsMCwxLDAsMiwwLDAsMCwwLDQsMCwwLDAsMCwwLDAsMCwwLDAsMiw0LDAsMCIsIngiOiIuLi4uLi4uLjQuLjQuMi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4zMi4uLjMuLi4uIn19',
  steps: [
    // 1
    { hint: "D1 has only this room left: B1 C1 D1.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "E1 has only this room left: E1.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "C2 has only this room left: C2 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[8,1]] },
    // 4
    { hint: "A3 has only these rooms left: A1 A2 A3 A4, or A2 A3 A4 B4, or A3 A4 B4 B5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 5
    { hint: "D3 has only this room left: D3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[14,1]] },
    // 6
    { hint: "D3 has only this room left: D3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[15,1]] },
    // 7
    { hint: "E3 has only this room left: E3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[16,1]] },
    // 8
    { hint: "C4 has only this room left: C4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[19,1]] },
    // 9
    { hint: "C4 has only this room left: C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[20,1]] },
    // 10
    { hint: "E4 has only this room left: E4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 11
    { hint: "E4 has only this room left: E4.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[22,1]] },
    // 12
    { hint: "A5 has only this room left: A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 13
    { hint: "E5 has only this room left: D4 D5 E5.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[28,1]] },
    // 14
    { hint: "D7 has only this room left: D6 D7.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[39,1]] },
    // 15
    { hint: "C2 has only this room left: C2 C3.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[44,1]] },
    // 16
    { hint: "D1 has only this room left: B1 C1 D1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 17
    { hint: "D2 has only this room left: D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 18
    { hint: "C4 has only this room left: C4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
    // 19
    { hint: "D3 has only this room left: D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[59,1]] },
    // 20
    { hint: "E3 has only this room left: E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[60,1]] },
    // 21
    { hint: "A5 has only this room left: A5.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[63,1]] },
    // 22
    { hint: "C4 has only this room left: C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[65,1]] },
    // 23
    { hint: "E4 has only this room left: E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
    // 24
    { hint: "A5 has only this room left: A5.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[70,1]] },
    // 25
    { hint: "B1 has only these rooms left: A1 B1 C1, or B1 C1 D1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 26
    { hint: "E7 has only this room left: G6 E7 F7 G7.\nEvery room that can hold E7 also holds F7: they share a room.",
      set: [[40,2]] },
    // 27
    { hint: "F7 has only this room left: G6 E7 F7 G7.\nEvery room that can hold F7 also holds G7: they share a room.",
      set: [[41,2]] },
    // 28
    { hint: "F1 has only these rooms left: F1 G1 F2 F3 F4, or F1 F2 F3 F4 F5, or F1 F2 F3 F4 G4.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[47,2]] },
    // 29
    { hint: "A2 has only these rooms left: A1 A2 A3 A4, or A2 A3 A4 B4.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[49,2]] },
    // 30
    { hint: "C2 has only this room left: C2 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[51,2]] },
    // 31
    { hint: "C3 has only this room left: C2 C3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 32
    { hint: "F2 has only these rooms left: F1 G1 F2 F3 F4, or F1 F2 F3 F4 F5, or F1 F2 F3 F4 G4.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[54,2]] },
    // 33
    { hint: "F3 has only these rooms left: F1 G1 F2 F3 F4, or F1 F2 F3 F4 F5, or F1 F2 F3 F4 G4.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[17,1]] },
    // 34
    { hint: "A3 has only these rooms left: A1 A2 A3 A4, or A2 A3 A4 B4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[56,2]] },
    // 35
    { hint: "B3 has only this room left: B3 B4 B5.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[57,2]] },
    // 36
    { hint: "A4 has only this room left: A1 A2 A3 A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 37
    { hint: "F3 has only these rooms left: F1 G1 F2 F3 F4, or F1 F2 F3 F4 F5, or F1 F2 F3 F4 G4.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[61,2]] },
    // 38
    { hint: "G3 has only these rooms left: G3 G4 G5 G6, or G3 G4 F5 G5.\nEvery room that can hold G3 also holds G4: they share a room.",
      set: [[62,2]] },
    // 39
    { hint: "F4 has only these rooms left: F1 G1 F2 F3 F4, or F1 F2 F3 F4 F5.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[23,1]] },
    // 40
    { hint: "B4 has only this room left: B3 B4 B5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[64,2]] },
    // 41
    { hint: "B5 has only this room left: B3 B4 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[25,1]] },
    // 42
    { hint: "B5 has only this room left: B3 B4 B5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 43
    { hint: "A6 has only these rooms left: A6 B6 A7 B7, or A6 B6 C6 A7, or A6 B6 C6 D6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[30,2]] },
    // 44
    { hint: "D4 has only these rooms left: D4 D5 D6, or D4 D5 E5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[66,2]] },
    // 45
    { hint: "C5 has only this room left: C5 C6.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 46
    { hint: "G4 has only these rooms left: G3 G4 G5 G6, or G3 G4 F5 G5.\nEvery room that can hold G4 also holds G5: they share a room.",
      set: [[69,2]] },
    // 47
    { hint: "C5 has only this room left: C5 C6.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[72,2]] },
    // 48
    { hint: "B6 has only this room left: A6 B6 A7 B7.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[31,1]] },
    // 49
    { hint: "C6 has only this room left: C5 C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 50
    { hint: "A7 has only this room left: A6 B6 A7 B7.\nEvery room that can hold A7 also holds B7: they share a room.",
      set: [[36,2]] },
    // 51
    { hint: "A6 has only this room left: A6 B6 A7 B7.\nEvery room that can hold A6 also holds A7: they share a room.",
      set: [[77,2]] },
    // 52
    { hint: "B6 has only this room left: A6 B6 A7 B7.\nEvery room that can hold B6 also holds B7: they share a room.",
      set: [[78,2]] },
    // 53
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2 A3 A4.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 54
    { hint: "C1 has only this room left: B1 C1 D1.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 55
    { hint: "A1 has only this room left: A1 A2 A3 A4.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[42,2]] },
    // 56
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only this room left: F1 G1 F2 F3 F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[68,1]] },
    // 57
    { hint: "F1 has only this room left: F1 G1 F2 F3 F4.\nEvery room that can hold F1 also holds G1: they share a room.",
      set: [[5,2]] },
    // 58
    { hint: "F5 has only this room left: G3 G4 F5 G5.\nEvery room that can hold F5 also holds G5: they share a room.",
      set: [[29,2]] },
    // 59
    { hint: "G5 has only this room left: G3 G4 F5 G5.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
    // 60
    { hint: "G6 has only this room left: G6 E7 F7 G7.\nEvery room that can hold G6 also holds G7: they share a room.",
      set: [[83,2]] },
    // 61
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D4 D5 E5.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
