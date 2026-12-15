// Hashiwokakero, board 05 (size 12), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hashiwokakero', 5, {
  size: 12,
  id: 'eyJ2IjoxLCJnIjoiaGFzaGl3b2tha2VybyIsImQiOnsiciI6MTIsImMiOjEyLCJpIjoiMTA2LjMsMTA0LjMsNDYuNSw0MS41LDEwLjIsMTQwLjMsMTcuMyw2LjQsMTQuMiw4MC40LDEzNi4zLDEzNC4zLDg5LjIsMzcuNCw3Ni4xLDEzMi4yLDYxLjUsMTQzLjIsMTI1LjEsMTA4LjIsOTcuMiwxLjEsODQuMSwzMC4yLDc0LjEsNzguMiw0LjIsMzIuMSw1Ni4xLDYzLjEsMTE5LjIsODMuMSJ9fQ',
  steps: [
    // 1
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[0,1],[2,1]] },
    // 2
    { hint: "This 5 can only reach its number if these bridges are built.",
      set: [[3,1],[5,1]] },
    // 3
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[7,1],[10,1]] },
    // 4
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[9,1],[36,1]] },
    // 5
    { hint: "This 5 can only reach its number if these bridges are built.",
      set: [[18,1],[22,1],[23,1]] },
    // 6
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[16,1]] },
    // 7
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[17,1]] },
    // 8
    { hint: "This 5 needs every bridge it can still get.",
      set: [[18,2],[23,2]] },
    // 9
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[13,1],[35,1]] },
    // 10
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[41,1]] },
    // 11
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[6,1]] },
    // 12
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[31,1]] },
    // 13
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[8,1]] },
    // 14
    { hint: "This 5 needs every bridge it can still get.",
      set: [[2,2],[3,2]] },
    // 15
    { hint: "This 4 needs every bridge it can still get.",
      set: [[36,2]] },
    // 16
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[28,1]] },
    // 17
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[39,1]] },
    // 18
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[25,1]] },
    // 19
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[15,1]] },
    // 20
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[40,1]] },
    // 21
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[14,1]] },
    // 22
    { hint: "This 2 needs every bridge it can still get.",
      set: [[10,2]] },
    // 23
    { hint: "This 5 can only reach its number if these bridges are built.",
      set: [[4,1]] },
    // 24
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[30,1]] },
    // 25
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[21,1]] },
    // 26
    { hint: "This 2 needs every bridge it can still get.",
      set: [[35,2]] },
    // 27
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[1,1]] },
    // 28
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[20,1]] },
    // 29
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
