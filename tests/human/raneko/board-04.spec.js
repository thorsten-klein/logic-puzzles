// Raneko, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('raneko', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmFuZWtvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMSwwLDAsNSwwLDAsMCwwLDAsMywyLDIsMCw1LDAsMCwxLDEsMCwwLDAsMCwwLDAsMCwwLDQsMCw0LDAsMSwwLDAsMSwxLDEiLCJ4IjoiLjIuLi4uLi4uLi4uLi4uLi4uLi40Li4uMy4uLi4uLjIuLi4uIn19',
  steps: [
    // 1
    { hint: "E2 has only this room left: E1 E2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 2
    { hint: "E2 has only this room left: E1 E2.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 3
    { hint: "E3 has only this room left: E3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 4
    { hint: "E3 has only this room left: E3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 5
    { hint: "C6 has only this room left: B5 C5 D5 C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 6
    { hint: "D6 has only this room left: D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 7
    { hint: "E6 has only this room left: E6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 8
    { hint: "A1 has only this room left: A1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 9
    { hint: "E2 has only this room left: E1 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 10
    { hint: "F2 has only this room left: F1 F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 11
    { hint: "E3 has only this room left: E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 12
    { hint: "F3 has only this room left: F3.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 13
    { hint: "D6 has only this room left: D6.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 14
    { hint: "E6 has only this room left: E6.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 15
    { hint: "F6 has only this room left: F6.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 16
    { hint: "C5 has only this room left: B5 C5 D5 C6.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[22,2]] },
    // 17
    { hint: "D5 has only this room left: B5 C5 D5 C6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 18
    { hint: "D5 has only this room left: B5 C5 D5 C6.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 19
    { hint: "C5 has only this room left: B5 C5 D5 C6.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[56,2]] },
    // 20
    { hint: "No room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 21
    { hint: "Every room that can hold A3 also holds B3: they share a room.",
      set: [[10,2]] },
    // 22
    { hint: "Every room that can hold C1 also holds C2: they share a room.",
      set: [[32,2]] },
    // 23
    { hint: "Every room that can hold E4 also holds E5: they share a room.",
      set: [[52,2]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: C1 D1 B2 C2 C3.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 25
    { hint: "E1 has only this room left: E1 E2.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 26
    { hint: "E1 has only this room left: E1 E2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 27
    { hint: "F1 has only this room left: F1 F2.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A2 A3 B3 A4 B4.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 29
    { hint: "Every room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 30
    { hint: "B2 has only this room left: C1 D1 B2 C2 C3.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 31
    { hint: "B2 has only this room left: C1 D1 B2 C2 C3.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[6,2]] },
    // 32
    { hint: "C2 has only this room left: C1 D1 B2 C2 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 33
    { hint: "C1 has only this room left: C1 D1 B2 C2 C3.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 34
    { hint: "C2 has only this room left: C1 D1 B2 C2 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 35
    { hint: "C3 has only this room left: C1 D1 B2 C2 C3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 36
    { hint: "C3 has only this room left: C1 D1 B2 C2 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 37
    { hint: "A4 has only this room left: A2 A3 B3 A4 B4.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[15,2]] },
    // 38
    { hint: "B4 has only this room left: A2 A3 B3 A4 B4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 39
    { hint: "B5 has only this room left: B5 C5 D5 C6.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[21,2]] },
    // 40
    { hint: "D2 has only this room left: D2 D3 D4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 41
    { hint: "A3 has only this room left: A2 A3 B3 A4 B4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 42
    { hint: "B3 has only this room left: A2 A3 B3 A4 B4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[43,2]] },
    // 43
    { hint: "D3 has only this room left: D2 D3 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[45,2]] },
    // 44
    { hint: "D4 has only this room left: D2 D3 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
