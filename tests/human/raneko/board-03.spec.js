// Raneko, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('raneko', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmFuZWtvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMSwyLDAsMywyLDAsMCwwLDAsMCwwLDAsNSwyLDAsMCwwLDAsMywwLDEsMCwwLDUsMCwxLDAsMCw1LDAsMCwwLDEsMSwwLDAiLCJ4IjoiLi4uLi4uLi4uLi4uLi4uLjQuLi4uMy4uLi40Li4uLjMuLi4uIn19',
  steps: [
    // 1
    { hint: "A1 has only this room left: A1.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "E1 has only these rooms left: E1 E2, or E1 F1.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 3
    { hint: "E2 has only these rooms left: D1 D2 E2, or E1 E2.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 4
    { hint: "A3 has only these rooms left: C1 A2 B2 C2 A3, or A2 B2 C2 A3 C3, or A2 B2 C2 D2 A3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 5
    { hint: "D3 has only this room left: D1 D2 D3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 6
    { hint: "C4 has only this room left: C4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 7
    { hint: "B5 has only this room left: B5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 8
    { hint: "C6 has only this room left: C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 9
    { hint: "D6 has only this room left: D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 10
    { hint: "A1 has only this room left: A1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 11
    { hint: "A4 has only these rooms left: A4 B4 A5, or A4 A5 A6.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 12
    { hint: "C4 has only this room left: C4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 13
    { hint: "B5 has only this room left: B5.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 14
    { hint: "D6 has only this room left: D6.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 15
    { hint: "A2 has only these rooms left: C1 A2 B2 C2 A3, or A2 B2 C2 A3 C3, or A2 B2 C2 D2 A3.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 16
    { hint: "B1 has only this room left: B1 C1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 17
    { hint: "B3 has only these rooms left: B3 B4, or B3 C3.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 18
    { hint: "B1 has only this room left: B1 C1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 19
    { hint: "C1 has only this room left: B1 C1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 20
    { hint: "C1 has only this room left: B1 C1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 21
    { hint: "B2 has only these rooms left: A2 B2 C2 A3 C3, or A2 B2 C2 D2 A3.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[6,2]] },
    // 22
    { hint: "D1 has only these rooms left: D1 D2 D3, or D1 D2 E2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[33,2]] },
    // 23
    { hint: "C2 has only this room left: A2 B2 C2 A3 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 24
    { hint: "A2 has only this room left: A2 B2 C2 A3 C3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 25
    { hint: "C2 has only this room left: A2 B2 C2 A3 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 26
    { hint: "B3 has only this room left: B3 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 27
    { hint: "F2 has only these rooms left: F1 F2 F3 F4 F5, or F2 F3 F4 F5 F6.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 28
    { hint: "B3 has only this room left: B3 B4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[43,2]] },
    // 29
    { hint: "A4 has only this room left: A4 A5 A6.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 30
    { hint: "F3 has only these rooms left: F1 F2 F3 F4 F5, or F2 F3 F4 F5 F6.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 31
    { hint: "F4 has only these rooms left: F1 F2 F3 F4 F5, or F2 F3 F4 F5 F6.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 32
    { hint: "A4 has only this room left: A4 A5 A6.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 33
    { hint: "F4 has only these rooms left: F1 F2 F3 F4 F5, or F2 F3 F4 F5 F6.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 34
    { hint: "E5 has only this room left: E4 D5 E5 E6 F6.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 35
    { hint: "D5 has only this room left: E4 D5 E5 E6 F6.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[23,2]] },
    // 36
    { hint: "E6 has only this room left: E4 D5 E5 E6 F6.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 37
    { hint: "F5 has only this room left: F1 F2 F3 F4 F5.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 38
    { hint: "E4 has only this room left: E4 D5 E5 E6 F6.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[52,2]] },
    // 39
    { hint: "A5 has only this room left: A4 A5 A6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 40
    { hint: "E5 has only this room left: E4 D5 E5 E6 F6.\nEvery room that can hold E5 also holds E6: they share a room.",
      set: [[58,2]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: E1 E2.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 42
    { hint: "E1 has only this room left: E1 E2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 43
    { hint: "D2 has only this room left: D1 D2 D3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
