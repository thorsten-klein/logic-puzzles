// Yajilin, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uLi4uLi4ubDFsMS4ubDAuLi4uLi4uLi4ubDBkMS4uLi4uLi4ucjEuLi4ubDFsMS4uLi4uLi4ucjEuLnUwbDAuLi4udTB1MSJ9fQ',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[3,2],[4,2],[34,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 3
    { hint: "The loop never passes through an arrow cell.",
      set: [[5,2],[6,2],[31,2],[37,2]] },
    // 4
    { hint: "The loop never passes through an arrow cell.",
      set: [[10,2],[11,2],[43,2]] },
    // 5
    { hint: "The loop never passes through an arrow cell.",
      set: [[12,2],[38,2],[44,2]] },
    // 6
    { hint: "The loop never passes through an arrow cell.",
      set: [[15,2],[16,2],[49,2]] },
    // 7
    { hint: "The loop never passes through an arrow cell.",
      set: [[18,2],[19,2],[46,2],[52,2]] },
    // 8
    { hint: "The loop never passes through an arrow cell.",
      set: [[47,2],[53,2]] },
    // 9
    { hint: "The loop never passes through an arrow cell.",
      set: [[23,2],[24,2],[58,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 13
    { hint: "The loop never passes through an arrow cell.",
      set: [[25,2],[54,2]] },
    // 14
    { hint: "The loop never passes through an arrow cell.",
      set: [[26,2],[55,2]] },
    // 15
    { hint: "This arrow already sees its 0 black cells. The other cells that way are on the loop.",
      set: [[30,1],[36,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 22
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[14,1],[41,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[40,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 27
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[39,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 36
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[27,1],[56,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
