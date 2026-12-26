// Tren, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tren', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidHJlbiIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjEsMSwwLDAsMCwwLDAsMSwzLDAsMywwLDAsMCwwLDAsMCwwLDMsMCwwLDMsMCwwLDAiLCJwcmVzZXQiOiIwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A1 has only this room left: A1 A2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "E1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 3
    { hint: "B3 has only these rooms left: B1 B2 B3, or none (it stays outside), or B3 B4 B5.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 4
    { hint: "E3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 5
    { hint: "E5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 6
    { hint: "E1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 7
    { hint: "E3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 8
    { hint: "E3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 9
    { hint: "E5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 10
    { hint: "A1 has only this room left: A1 A2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 11
    { hint: "A2 has only this room left: A1 A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 12
    { hint: "A4 has only these rooms left: A3 A4, or A3 A4 A5, or none (it stays outside).\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 13
    { hint: "A2 has only this room left: A1 A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 14
    { hint: "A3 has only these rooms left: A3 A4, or A3 A4 A5.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[30,2]] },
    // 15
    { hint: "No room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 16
    { hint: "No room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 17
    { hint: "No room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only these rooms left: B1 B2, or none (it stays outside).\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[16,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 E2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 E2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 26
    { hint: "D2 has only this room left: D2 E2.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[7,2]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 B2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 30
    { hint: "D1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 31
    { hint: "B1 has only this room left: B1 B2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[21,2]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 A4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C1 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 36
    { hint: "B5 has only this room left: B5 C5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[17,2]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D4 E4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
