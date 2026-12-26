// Snake Pit, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake-pit', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic25ha2UtcGl0IiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMSwyLDEsMCwxNCwxLDAsMTYsMCwwLDEsMSwyLDAsMCwxNCwwLDEyLDAsMSwwLDE2LDAsMCwxNSwwLDEsMCwwLDAsMSwyLDE0LDEsMTUsMCJ9fQ',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 2
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only these rooms left: A2 A3 A4 A5 A6, or A2 A3 A4 A5 B5.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 3
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: F2 F3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 4
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only these rooms left: A2 A3 A4 A5 A6, or A2 A3 A4 A5 B5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 5
    { hint: "Every room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: F2 F3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only these rooms left: A2 A3 A4 A5 A6, or A2 A3 A4 A5 B5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only these rooms left: A2 A3 A4 A5 B5, or B5 B6 C6 D6.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: C5 D5 E5 E6 F6.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: B5 B6 C6 D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only these rooms left: A1 B1 B2 C2 D2 E2, or A1 B1 C1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 12
    { hint: "A2 has only these rooms left: A2 A3 A4, or A2 A3 A4 A5 A6, or A2 A3 A4 A5 B5.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 13
    { hint: "Every room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: A1 B1 B2 C2 D2 E2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: C1 D1 E1 F1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 B2 C2 D2 E2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 17
    { hint: "C1 has only these rooms left: C1 D1, or C1 D1 E1 E2, or C1 D1 E1 F1.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 18
    { hint: "B1 has only these rooms left: A1 B1 B2 B3 C3 C4, or A1 B1 B2 C2 C3 C4, or A1 B1 B2 C2 D2 E2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[31,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA6 has only this room left: A2 A3 A4 A5 A6.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 20
    { hint: "C6 has only these rooms left: B4 B5 B6 C6, or B5 B6 C6 D6.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 21
    { hint: "B6 has only these rooms left: B4 B5 B6 C6, or B5 B6 C6 D6.\nEvery room that can hold B6 also holds C6: they share a room.",
      set: [[26,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A2 A3 A4 A5 A6.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 23
    { hint: "A5 has only this room left: A2 A3 A4 A5 A6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: C1 D1 E1 F1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 25
    { hint: "E1 has only this room left: C1 D1 E1 F1.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 26
    { hint: "F1 has only this room left: C1 D1 E1 F1.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 27
    { hint: "F2 has only this room left: F2 F3.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 28
    { hint: "F3 has only this room left: F2 F3.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 B1 B2 C2 D2 E2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 30
    { hint: "B2 has only these rooms left: A1 B1 B2 C2 C3 C4, or A1 B1 B2 C2 D2 E2.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[6,2]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: A1 B1 B2 C2 D2 E2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 32
    { hint: "C2 has only this room left: A1 B1 B2 C2 D2 E2.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[7,2]] },
    // 33
    { hint: "D2 has only this room left: A1 B1 B2 C2 D2 E2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 34
    { hint: "D2 has only this room left: A1 B1 B2 C2 D2 E2.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[8,2]] },
    // 35
    { hint: "E2 has only this room left: A1 B1 B2 C2 D2 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 36
    { hint: "Every room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B3 C3 D3 E3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 38
    { hint: "Every room that can hold D4 also holds E4: they share a room.",
      set: [[18,2]] },
    // 39
    { hint: "E3 has only this room left: B3 C3 D3 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 40
    { hint: "F6 has only this room left: C5 D5 E5 E6 F6.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 41
    { hint: "No room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 42
    { hint: "Every room that can hold E4 also holds F4: they share a room.",
      set: [[19,2]] },
    // 43
    { hint: "Every room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 C3 D3 E3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 45
    { hint: "B3 has only these rooms left: B3 C3, or B3 C3 D3 E3.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[11,2]] },
    // 46
    { hint: "D3 has only this room left: B3 C3 D3 E3.\nEvery room that can hold D3 also holds E3: they share a room.",
      set: [[13,2]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B4 C4 D4 E4 F4 F5.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 48
    { hint: "B4 has only these rooms left: B4 C4, or B4 C4 C5, or B4 C4 D4 E4 F4 F5.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[16,2]] },
    // 49
    { hint: "C6 has only this room left: B5 B6 C6 D6.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[27,2]] },
    // 50
    { hint: "D6 has only this room left: B5 B6 C6 D6.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 51
    { hint: "B5 has only this room left: B5 B6 C6 D6.\nEvery room that can hold B5 also holds B6: they share a room.",
      set: [[55,2]] },
    // 52
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: B4 C4 D4 E4 F4 F5.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 53
    { hint: "Every room that can hold C5 also holds D5: they share a room.",
      set: [[22,2]] },
    // 54
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: B4 C4 D4 E4 F4 F5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
