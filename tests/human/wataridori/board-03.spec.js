// Wataridori, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NSwiZyI6IjA0MDQwNDAzMDAwNDA0MDMwMzAwMDIwMzAzMDEwMTAyMDIwMzAxMDEwMjAyMDEwMTAxIiwibyI6Ii4uMDEuLjIwLi4uLjAuLjAuLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 3
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[23,1]] },
    // 4
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[24,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 6
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[29,2]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 8
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[22,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 11
    { hint: "This cell already has two lines.",
      set: [[21,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 15
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[26,1]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 17
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[27,2]] },
    // 18
    { hint: "This cell already has two lines.",
      set: [[28,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 21
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[12,2],[35,2]] },
    // 22
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[16,2]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
