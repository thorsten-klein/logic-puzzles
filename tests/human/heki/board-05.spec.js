// Heki, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heki', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGVraSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwwLDAsNCwzLDMsMywwLDAsMCwwLDMsMCwwLDAsMiwyLDMsMCwwLDAsMCwwLDAsNCwwLDAsMywwLDAsMywwLDAsMCwyIn19',
  steps: [
    // 1
    { hint: "F2 has only these rooms left: C1 D1 E1 F1 E2 F2, or D1 E1 F1 D2 E2 F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 2
    { hint: "E1 has only these rooms left: C1 D1 E1 F1 E2 F2, or D1 E1 F1 D2 E2 F2.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 3
    { hint: "E1 has only these rooms left: C1 D1 E1 F1 E2 F2, or D1 E1 F1 D2 E2 F2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 4
    { hint: "E2 has only these rooms left: C1 D1 E1 F1 E2 F2, or D1 E1 F1 D2 E2 F2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 5
    { hint: "E2 has only these rooms left: C1 D1 E1 F1 E2 F2, or D1 E1 F1 D2 E2 F2.\nEvery room that can hold E2 also holds F2: they share a room.",
      set: [[9,2]] },
    // 6
    { hint: "F1 has only these rooms left: C1 D1 E1 F1 E2 F2, or D1 E1 F1 D2 E2 F2.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 7
    { hint: "No room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 8
    { hint: "Every room that can hold A3 also holds B3: they share a room.",
      set: [[10,2]] },
    // 9
    { hint: "No room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 10
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 11
    { hint: "Every room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2 A3 B3 C3 C4.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 13
    { hint: "B1 has only these rooms left: B1 B2 C2 C3 D3 E3, or B1 B2 C2 D2 D3 E3.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 14
    { hint: "B1 has only these rooms left: B1 B2 C2 C3 D3 E3, or B1 B2 C2 D2 D3 E3.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[31,2]] },
    // 15
    { hint: "B2 has only these rooms left: B1 B2 C2 C3 D3 E3, or B1 B2 C2 D2 D3 E3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 16
    { hint: "C1 has only this room left: C1 D1 E1 F1 E2 F2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 17
    { hint: "C1 has only this room left: C1 D1 E1 F1 E2 F2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 18
    { hint: "D2 has only this room left: B1 B2 C2 D2 D3 E3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 19
    { hint: "D1 has only this room left: C1 D1 E1 F1 E2 F2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 20
    { hint: "D1 has only this room left: C1 D1 E1 F1 E2 F2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 21
    { hint: "B2 has only these rooms left: B1 B2 C2 C3 D3 E3, or B1 B2 C2 D2 D3 E3.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[6,2]] },
    // 22
    { hint: "D2 has only this room left: B1 B2 C2 D2 D3 E3.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 23
    { hint: "D3 has only this room left: B1 B2 C2 D2 D3 E3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 24
    { hint: "C2 has only this room left: B1 B2 C2 D2 D3 E3.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 25
    { hint: "D3 has only this room left: B1 B2 C2 D2 D3 E3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 26
    { hint: "C2 has only this room left: B1 B2 C2 D2 D3 E3.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[7,2]] },
    // 27
    { hint: "D3 has only this room left: B1 B2 C2 D2 D3 E3.\nEvery room that can hold D3 also holds E3: they share a room.",
      set: [[13,2]] },
    // 28
    { hint: "E3 has only this room left: B1 B2 C2 D2 D3 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 29
    { hint: "A2 has only these rooms left: A1 A2 A3 B3 C3 B4, or A1 A2 A3 B3 B4 C4, or A1 A2 A3 B3 C3 C4.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 30
    { hint: "A3 has only these rooms left: A1 A2 A3 B3 C3 B4, or A1 A2 A3 B3 B4 C4, or A1 A2 A3 B3 C3 C4.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 31
    { hint: "Every room that can hold A4 also holds B4: they share a room.",
      set: [[15,2]] },
    // 32
    { hint: "B3 has only this room left: A1 A2 A3 B3 C3 C4.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 33
    { hint: "B3 has only this room left: A1 A2 A3 B3 C3 C4.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[11,2]] },
    // 34
    { hint: "C3 has only this room left: A1 A2 A3 B3 C3 C4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[44,2]] },
    // 35
    { hint: "C4 has only this room left: A1 A2 A3 B3 C3 C4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 36
    { hint: "C4 has only this room left: A1 A2 A3 B3 C3 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 37
    { hint: "C4 has only this room left: A1 A2 A3 B3 C3 C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 38
    { hint: "Every room that can hold B5 also holds C5: they share a room.",
      set: [[21,2]] },
    // 39
    { hint: "Every room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 40
    { hint: "B6 has only these rooms left: A4 B4 A5 A6 B6 C6, or A6 B6 C6 D6 E6 F6.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 41
    { hint: "B6 has only these rooms left: A4 B4 A5 A6 B6 C6, or A6 B6 C6 D6 E6 F6.\nEvery room that can hold B6 also holds C6: they share a room.",
      set: [[26,2]] },
    // 42
    { hint: "C5 has only these rooms left: A4 B4 A5 B5 C5 A6, or A4 B4 A5 B5 C5 D5.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: A4 B4 A5 B5 C5 D5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 44
    { hint: "D5 has only this room left: A4 B4 A5 B5 C5 D5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 45
    { hint: "D5 has only this room left: A4 B4 A5 B5 C5 D5.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 46
    { hint: "Every room that can hold D4 also holds E4: they share a room.",
      set: [[18,2]] },
    // 47
    { hint: "D6 has only these rooms left: F3 F4 E5 F5 D6 E6, or D4 E4 E5 D6 E6 F6, or A6 B6 C6 D6 E6 F6.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 48
    { hint: "F4 has only these rooms left: F3 D4 E4 F4 F5 F6, or F3 D4 E4 F4 E5 F5, or F3 F4 E5 F5 D6 E6.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 49
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A4 B4 A5 B5 C5 D5.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 50
    { hint: "A5 has only this room left: A4 B4 A5 B5 C5 D5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[20,2]] },
    // 51
    { hint: "C5 has only this room left: A4 B4 A5 B5 C5 D5.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[22,2]] },
    // 52
    { hint: "A6 has only this room left: A6 B6 C6 D6 E6 F6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 53
    { hint: "C6 has only this room left: A6 B6 C6 D6 E6 F6.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[27,2]] },
    // 54
    { hint: "E5 has only this room left: F3 D4 E4 F4 E5 F5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 55
    { hint: "E4 has only these rooms left: F3 D4 E4 F4 F5 F6, or F3 D4 E4 F4 E5 F5.\nEvery room that can hold E4 also holds F4: they share a room.",
      set: [[19,2]] },
    // 56
    { hint: "E5 has only this room left: F3 D4 E4 F4 E5 F5.\nEvery room that can hold E5 also holds F5: they share a room.",
      set: [[24,2]] },
    // 57
    { hint: "F5 has only this room left: F3 D4 E4 F4 E5 F5.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
