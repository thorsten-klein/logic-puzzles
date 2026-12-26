// Square Jam, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('square-jam', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJlLWphbSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwwLDAsMCwwLDMsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDIsMCwwLDAsMCwzLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "A2 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 2
    { hint: "B2 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[6,2]] },
    // 3
    { hint: "C1 has only these rooms left: A1 B1 C1 A2 B2 C2 A3 B3 C3, or C1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 4
    { hint: "C2 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 5
    { hint: "A4 has only these rooms left: A3 B3 A4 B4, or A4 B4 A5 B5.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[15,2]] },
    // 6
    { hint: "B4 has only these rooms left: A3 B3 A4 B4, or A4 B4 A5 B5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 7
    { hint: "A2 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 8
    { hint: "A3 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 9
    { hint: "B4 has only this room left: A4 B4 A5 B5.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 10
    { hint: "A3 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[10,2]] },
    // 11
    { hint: "B3 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[11,2]] },
    // 12
    { hint: "C3 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 13
    { hint: "C3 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 14
    { hint: "B2 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 15
    { hint: "C2 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 16
    { hint: "A4 has only this room left: A4 B4 A5 B5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 17
    { hint: "A6 has only this room left: A6.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 18
    { hint: "A5 has only this room left: A4 B4 A5 B5.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 19
    { hint: "A5 has only this room left: A4 B4 A5 B5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[20,2]] },
    // 20
    { hint: "B5 has only this room left: A4 B4 A5 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 21
    { hint: "B6 has only this room left: B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 22
    { hint: "B5 has only this room left: A4 B4 A5 B5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 23
    { hint: "B4 has only this room left: A4 B4 A5 B5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 25
    { hint: "C4 has only this room left: C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: C5 D5 C6 D6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 27
    { hint: "D6 has only these rooms left: C5 D5 C6 D6, or D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 28
    { hint: "D5 has only these rooms left: C5 D5 C6 D6, or D5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 29
    { hint: "E5 has only these rooms left: E5, or E5 F5 E6 F6.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 30
    { hint: "F4 has only this room left: D2 E2 F2 D3 E3 F3 D4 E4 F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: D1.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 32
    { hint: "D1 has only this room left: D1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: E1.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 34
    { hint: "E1 has only this room left: E1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 35
    { hint: "F1 has only this room left: F1.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
