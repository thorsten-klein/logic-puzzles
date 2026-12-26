// Yokibunkatsu, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yokibunkatsu', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieW9raWJ1bmthdHN1IiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMCwwLDAsMCwwLDAsMCwxLDEsMCwxLDAsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDAsMCwwLDAsMSwxLDAsMSwwLDAsMCwwLDAiLCJ4IjoiMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "B4 has only this room left: B3 B4 B5 A6 B6.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 2
    { hint: "B4 has only this room left: B3 B4 B5 A6 B6.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 3
    { hint: "A5 has only this room left: A2 B2 A3 A4 A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 4
    { hint: "B5 has only this room left: B3 B4 B5 A6 B6.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 5
    { hint: "A5 has only this room left: A2 B2 A3 A4 A5.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 6
    { hint: "A6 has only this room left: B3 B4 B5 A6 B6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 7
    { hint: "B6 has only this room left: B3 B4 B5 A6 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 8
    { hint: "B4 has only this room left: B3 B4 B5 A6 B6.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 9
    { hint: "B5 has only this room left: B3 B4 B5 A6 B6.\nEvery room that can hold B5 also holds B6: they share a room.",
      set: [[55,2]] },
    // 10
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 11
    { hint: "No room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 12
    { hint: "No room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 13
    { hint: "Every room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: A1 B1 C1 D1 C2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 15
    { hint: "Every room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 16
    { hint: "F1 has only this room left: E1 F1 E2 D3 E3.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 F1 E2 D3 E3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 18
    { hint: "E2 has only these rooms left: E1 F1 E2 D3 E3, or E1 E2 D3 E3 F3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[40,2]] },
    // 19
    { hint: "E3 has only these rooms left: E1 F1 E2 D3 E3, or E1 E2 D3 E3 F3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 20
    { hint: "F2 has only this room left: F2 F3 F4 E5 F5.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 21
    { hint: "E3 has only this room left: E1 F1 E2 D3 E3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 22
    { hint: "E1 has only this room left: E1 F1 E2 D3 E3.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 23
    { hint: "F3 has only this room left: F2 F3 F4 E5 F5.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 24
    { hint: "F4 has only this room left: F2 F3 F4 E5 F5.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 25
    { hint: "F5 has only these rooms left: F2 F3 F4 E5 F5, or E4 E5 F5 D6 E6, or E5 F5 C6 D6 E6.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 26
    { hint: "F4 has only this room left: F2 F3 F4 E5 F5.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 27
    { hint: "Every room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A2 B2 A3 A4 A5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 B4 B5 A6 B6.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C3 C4 D4 E4 C5.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: C3 C4 D4 E4 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 32
    { hint: "D6 has only these rooms left: E4 E5 D6 E6 F6, or D5 C6 D6 E6 F6, or E5 C6 D6 E6 F6.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 33
    { hint: "E6 has only these rooms left: E4 E5 D6 E6 F6, or D5 C6 D6 E6 F6, or E5 C6 D6 E6 F6.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 34
    { hint: "D5 has only this room left: D5 C6 D6 E6 F6.\nEvery room that can hold D5 also holds D6: they share a room.",
      set: [[57,2]] },
    // 35
    { hint: "E5 has only this room left: F2 F3 F4 E5 F5.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 36
    { hint: "E5 has only this room left: F2 F3 F4 E5 F5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 37
    { hint: "E5 has only this room left: F2 F3 F4 E5 F5.\nEvery room that can hold E5 also holds F5: they share a room.",
      set: [[24,2]] },
    // 38
    { hint: "Every room that can hold C4 also holds D4: they share a room.",
      set: [[17,2]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1 C1 D1 C2.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 40
    { hint: "A1 has only this room left: A1 B1 C1 D1 C2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 41
    { hint: "B1 has only this room left: A1 B1 C1 D1 C2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 42
    { hint: "B2 has only this room left: A2 B2 A3 A4 A5.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 43
    { hint: "C2 has only this room left: A1 B1 C1 D1 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 44
    { hint: "B1 has only this room left: A1 B1 C1 D1 C2.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 45
    { hint: "C1 has only this room left: A1 B1 C1 D1 C2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 46
    { hint: "C1 has only this room left: A1 B1 C1 D1 C2.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[32,2]] },
    // 47
    { hint: "A2 has only this room left: A2 B2 A3 A4 A5.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 48
    { hint: "A3 has only this room left: A2 B2 A3 A4 A5.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 49
    { hint: "B3 has only this room left: B3 B4 B5 A6 B6.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[43,2]] },
    // 50
    { hint: "C3 has only these rooms left: C3 C4 D4 C5 C6, or C3 C4 D4 E4 C5.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[44,2]] },
    // 51
    { hint: "D3 has only this room left: E1 F1 E2 D3 E3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 52
    { hint: "D3 has only this room left: E1 F1 E2 D3 E3.\nEvery room that can hold D3 also holds E3: they share a room.",
      set: [[13,2]] },
    // 53
    { hint: "A4 has only this room left: A2 B2 A3 A4 A5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 54
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: C3 C4 D4 E4 C5.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
