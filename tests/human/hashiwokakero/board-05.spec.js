// Hashiwokakero, board 05 (size 12), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hashiwokakero', 5, {
  size: 12,
  id: 'eyJ2IjoxLCJnIjoiaGFzaGl3b2tha2VybyIsImQiOnsiciI6MTIsImMiOjEyLCJpIjoiNDkuMyw1My4zLDI5LjMsMzEuMyw1LjQsMTAxLjQsOC40LDg1LjMsMjUuMSwzMy4yLDk5LjEsNTcuNCw5My4zLDIuNSwxMS4zLDM1LjEsMTE3LjIsMTA5LjUsODguMyw1OS4xLDEzMy4yLDkxLjEsMzguMywxMTIuMywxMDQuMiw0MC4xLDEzNi4xLDY4LjEsMTI1LjEsMTQxLjEsMC4yLDY0LjIifX0',
  steps: [
    // 1
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[20,1]] },
    // 2
    { hint: "This 5 can only reach its number if these bridges are built.",
      set: [[24,1],[25,1],[41,1]] },
    // 3
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[12,1],[26,1]] },
    // 4
    { hint: "This 3 needs every bridge it can still get.",
      set: [[12,2]] },
    // 5
    { hint: "This 5 can only reach its number if these bridges are built.",
      set: [[15,1],[29,1],[30,1]] },
    // 6
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[21,1]] },
    // 7
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[35,1]] },
    // 8
    { hint: "This 3 needs every bridge it can still get.",
      set: [[25,2]] },
    // 9
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[8,1]] },
    // 10
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[10,1]] },
    // 11
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[11,1]] },
    // 12
    { hint: "This 2 needs every bridge it can still get.",
      set: [[41,2]] },
    // 13
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[9,1]] },
    // 14
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[43,1]] },
    // 15
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[23,1]] },
    // 16
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[37,1]] },
    // 17
    { hint: "This 2 needs every bridge it can still get.",
      set: [[30,2]] },
    // 18
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[28,1]] },
    // 19
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[22,1]] },
    // 20
    { hint: "This 3 needs every bridge it can still get.",
      set: [[29,2]] },
    // 21
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[17,1]] },
    // 22
    { hint: "No simple step is left. These islands are joined here.",
      set: [[0,1]] },
    // 23
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[14,1]] },
    // 24
    { hint: "No simple step is left. These islands are joined here.",
      set: [[1,1]] },
    // 25
    { hint: "No simple step is left. These islands are joined here.",
      set: [[3,1]] },
    // 26
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[40,1]] },
    // 27
    { hint: "This 4 needs every bridge it can still get.",
      set: [[8,2]] },
    // 28
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[4,1]] },
    // 29
    { hint: "This 2 needs every bridge it can still get.",
      set: [[43,2]] },
    // 30
    { hint: "This 3 needs every bridge it can still get.",
      set: [[22,2]] },
    // 31
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[6,1]] },
    // 32
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[7,1]] },
    // 33
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[5,1]] },
    // 34
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
