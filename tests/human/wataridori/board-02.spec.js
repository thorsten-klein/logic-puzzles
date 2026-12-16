// Wataridori, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NSwiZyI6IjAyMDEwNDA0MDQwMjAwMDQwNDA0MDIwMDAwMDAwMDAwMDAwMDAwMDMwMzAzMDMwMzAzIiwibyI6Ii4uLi4uLjEuLi4yLi4wLi4uLjAuLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 3
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[20,2]] },
    // 4
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[25,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 6
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[21,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[26,1]] },
    // 9
    { hint: "A line here would join two different numbers.",
      set: [[8,2]] },
    // 10
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[30,1]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 14
    { hint: "This cell already has two lines.",
      set: [[35,2]] },
    // 15
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[16,2]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 17
    { hint: "This cell already has two lines.",
      set: [[36,2]] },
    // 18
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[17,2]] },
    // 19
    { hint: "A line here would join two different numbers.",
      set: [[32,2]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 21
    { hint: "This cell already has two lines.",
      set: [[27,2]] },
    // 22
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[11,2],[28,2],[33,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 24
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[22,2]] },
    // 25
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[6,2]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 27
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[23,2]] },
    // 28
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[24,2]] },
    // 29
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[7,2]] },
    // 30
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[29,2]] },
    // 31
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[34,2]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
