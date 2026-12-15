// Yajilin, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4uLi4uLnIyLi5sMi4uLi4uLnUxZDAuLi4udTEuLi4uLi4uLi4uLi4uLi4uLi5sMWwxLi4uLi4uLi51MXUxLi4uLi4udTEuLi4ucjEuLnUyLi5sMi4uLi4uLi4udTJ1MXUxIn19',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[2,2],[3,2],[45,2]] },
    // 2
    { hint: "The loop never passes through an arrow cell.",
      set: [[4,2],[5,2],[47,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 5
    { hint: "The loop never passes through an arrow cell.",
      set: [[7,2],[8,2],[44,2],[51,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 7
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[0,1],[43,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 9
    { hint: "The loop never passes through an arrow cell.",
      set: [[9,2],[52,2]] },
    // 10
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[10,1],[53,1]] },
    // 11
    { hint: "The loop never passes through an arrow cell.",
      set: [[11,2],[55,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 13
    { hint: "The loop never passes through an arrow cell.",
      set: [[19,2],[20,2],[58,2],[65,2]] },
    // 14
    { hint: "The loop never passes through an arrow cell.",
      set: [[21,2],[59,2],[66,2]] },
    // 15
    { hint: "The loop never passes through an arrow cell.",
      set: [[24,2],[25,2],[64,2],[71,2]] },
    // 16
    { hint: "The loop never passes through an arrow cell.",
      set: [[26,2],[72,2]] },
    // 17
    { hint: "The loop never passes through an arrow cell.",
      set: [[29,2],[69,2],[76,2]] },
    // 18
    { hint: "The loop never passes through an arrow cell.",
      set: [[31,2],[32,2],[79,2]] },
    // 19
    { hint: "The loop never passes through an arrow cell.",
      set: [[33,2],[34,2],[74,2],[81,2]] },
    // 20
    { hint: "The loop never passes through an arrow cell.",
      set: [[35,2],[83,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 22
    { hint: "The loop never passes through an arrow cell.",
      set: [[39,2],[40,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 25
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[28,1],[68,1]] },
    // 26
    { hint: "This arrow already sees its 0 black cells. The other cells that way are on the loop.",
      set: [[14,1],[15,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[60,2]] },
    // 29
    { hint: "This arrow already sees its 0 black cells. The other cells that way are on the loop.",
      set: [[27,1],[73,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 35
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[23,1],[62,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 38
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[6,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2],[57,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
