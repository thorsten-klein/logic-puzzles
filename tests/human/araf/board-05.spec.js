// Araf, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('araf', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXJhZiIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMiw2LDQsMCw0LDQsNSwwLDAsMywxLDEsMCwyLDEsNSwwLDMsNiwwLDMsNywwLDQsMywwLDAsMCw1LDIsMCwzLDAsMiwwIn19',
  steps: [
    // 1
    { hint: "A5 has only this room left: A5 A6 B6.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 2
    { hint: "A5 has only this room left: A5 A6 B6.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[48,1]] },
    // 3
    { hint: "A6 has only this room left: A5 A6 B6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 4
    { hint: "B6 has only this room left: A5 A6 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 5
    { hint: "B6 has only this room left: A5 A6 B6.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 6
    { hint: "D1 has only these rooms left: C1 D1 E1 C2 D2, or D1 D2 D3.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[33,2]] },
    // 7
    { hint: "D2 has only these rooms left: C1 D1 E1 C2 D2, or D1 D2 D3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 8
    { hint: "F1 has only these rooms left: E1 F1 F2, or F1 F2, or F1 F2 F3.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 9
    { hint: "E2 has only these rooms left: E1 E2 E3 F3, or E2 E3 F3 F4.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 10
    { hint: "E2 has only these rooms left: E1 E2 E3 F3, or E2 E3 F3 F4.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[40,2]] },
    // 11
    { hint: "D3 has only these rooms left: D1 D2 D3, or D3 D4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 12
    { hint: "D3 has only these rooms left: D1 D2 D3, or D3 D4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 13
    { hint: "E3 has only these rooms left: E1 E2 E3 F3, or E2 E3 F3 F4.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 14
    { hint: "E3 has only these rooms left: E1 E2 E3 F3, or E2 E3 F3 F4.\nEvery room that can hold E3 also holds F3: they share a room.",
      set: [[14,2]] },
    // 15
    { hint: "F2 has only these rooms left: E1 F1 F2, or F1 F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 16
    { hint: "A5 has only this room left: A5 A6 B6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 17
    { hint: "No room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only these rooms left: A2 A3, or A3 A4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 21
    { hint: "Every room that can hold C1 also holds C2: they share a room.",
      set: [[32,2]] },
    // 22
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: C1 D1 E1 C2 D2.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: B4 C4 B5 C5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D3 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 26
    { hint: "Every room that can hold E4 also holds E5: they share a room.",
      set: [[52,2]] },
    // 27
    { hint: "D4 has only this room left: D3 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: E4 D5 E5 C6 D6.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: B4 C4 B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 30
    { hint: "Every room that can hold D5 also holds E5: they share a room.",
      set: [[23,2]] },
    // 31
    { hint: "Every room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E4 D5 E5 C6 D6.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: E4 D5 E5 C6 D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 35
    { hint: "A1 has only these rooms left: A1 B1 A2, or A1 A2 A3.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 36
    { hint: "B2 has only these rooms left: B2 B3 C3, or B2 B3 C3 C4.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 37
    { hint: "B3 has only these rooms left: B2 B3 C3, or B2 B3 C3 C4.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 38
    { hint: "B3 has only these rooms left: B2 B3 C3, or B2 B3 C3 C4.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[11,2]] },
    // 39
    { hint: "C2 has only this room left: C1 D1 E1 C2 D2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 40
    { hint: "C1 has only this room left: C1 D1 E1 C2 D2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 41
    { hint: "D2 has only this room left: C1 D1 E1 C2 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 42
    { hint: "D1 has only this room left: C1 D1 E1 C2 D2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 43
    { hint: "E1 has only this room left: C1 D1 E1 C2 D2.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 44
    { hint: "C2 has only this room left: C1 D1 E1 C2 D2.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[7,2]] },
    // 45
    { hint: "B4 has only these rooms left: B4 C4 B5 C5, or B4 C4 C5 C6, or B4 C4 C5 C6 D6.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[16,2]] },
    // 46
    { hint: "C3 has only this room left: B2 B3 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 47
    { hint: "B5 has only this room left: B4 C4 B5 C5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[21,2]] },
    // 48
    { hint: "C5 has only this room left: B4 C4 B5 C5.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 49
    { hint: "C6 has only this room left: E4 D5 E5 C6 D6.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[27,2]] },
    // 50
    { hint: "D3 has only this room left: D3 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[45,2]] },
    // 51
    { hint: "F3 has only this room left: E2 E3 F3 F4.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 52
    { hint: "F4 has only this room left: E2 E3 F3 F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 53
    { hint: "B4 has only this room left: B4 C4 B5 C5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 54
    { hint: "C4 has only this room left: B4 C4 B5 C5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 55
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 56
    { hint: "A1 has only this room left: A1 B1 A2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 57
    { hint: "A3 has only this room left: A3 A4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 58
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E4 D5 E5 C6 D6.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
