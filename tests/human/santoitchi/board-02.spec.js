// Santoitchi, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('santoitchi', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2FudG9pdGNoaSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjEsMCwwLDAsMCwxLDEsMCwwLDAsMCwwLDAsMSwxLDEsMCwwLDIsMCwyLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "D1 has only these rooms left: none (it stays outside), or D1 D2 D3.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "D1 has only these rooms left: none (it stays outside), or D1 D2 D3.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 3
    { hint: "A2 has only this room left: A2 A3 B3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 4
    { hint: "A1 has only this room left: A1 B1 C1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 5
    { hint: "A5 has only these rooms left: B4 A5 B5, or A5 B5 C5.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 6
    { hint: "A1 has only this room left: A1 B1 C1.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 7
    { hint: "B1 has only this room left: A1 B1 C1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 8
    { hint: "B1 has only this room left: A1 B1 C1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 9
    { hint: "C1 has only this room left: A1 B1 C1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 10
    { hint: "A5 has only these rooms left: B4 A5 B5, or A5 B5 C5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 11
    { hint: "A2 has only this room left: A2 A3 B3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[25,2]] },
    // 12
    { hint: "A3 has only this room left: A2 A3 B3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 13
    { hint: "A3 has only this room left: A2 A3 B3.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[8,2]] },
    // 14
    { hint: "B3 has only this room left: A2 A3 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 15
    { hint: "B3 has only this room left: A2 A3 B3.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 16
    { hint: "B3 has only this room left: A2 A3 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 17
    { hint: "B2 has only these rooms left: B2 C2 C3, or B2 C2 D2.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[5,2]] },
    // 18
    { hint: "A4 has only this room left: A4 B4 C4.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[12,2]] },
    // 19
    { hint: "B4 has only this room left: A4 B4 C4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 20
    { hint: "B4 has only this room left: A4 B4 C4.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[13,2]] },
    // 21
    { hint: "D3 has only these rooms left: D1 D2 D3, or D2 E2 D3, or D2 C3 D3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 22
    { hint: "C4 has only this room left: A4 B4 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 23
    { hint: "C4 has only this room left: A4 B4 C4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 24
    { hint: "D3 has only these rooms left: D1 D2 D3, or D2 E2 D3, or D2 C3 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 25
    { hint: "C4 has only this room left: A4 B4 C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 26
    { hint: "B5 has only this room left: A5 B5 C5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[17,2]] },
    // 27
    { hint: "C5 has only this room left: A5 B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: B2 C2 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 29
    { hint: "C2 has only this room left: B2 C2 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[27,2]] },
    // 30
    { hint: "C3 has only this room left: B2 C2 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D1 D2 D3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 33
    { hint: "D4 has only these rooms left: D4 E4 D5, or D4 E4 E5.\nEvery room that can hold D4 also holds E4: they share a room.",
      set: [[15,2]] },
    // 34
    { hint: "E3 has only this room left: E1 E2 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D4 E4 E5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
