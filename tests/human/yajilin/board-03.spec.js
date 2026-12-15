// Yajilin, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6NywiYyI6NywiZyI6ImQycjJyMi4uLi4uLi4uZDJkMC4uLi4uLi4uLi5kMnIxLi4uLi4uLi4uLi4ubDEuLnUxZDF1MS4uZDFyMC4uLi5kMXUxLi51MS4uLi4uLi4udTEuLi4uLi4uLi4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[0,2],[42,2]] },
    // 2
    { hint: "The loop never passes through an arrow cell.",
      set: [[1,2],[43,2]] },
    // 3
    { hint: "The loop never passes through an arrow cell.",
      set: [[2,2],[44,2]] },
    // 4
    { hint: "The loop never passes through an arrow cell.",
      set: [[6,2],[49,2]] },
    // 5
    { hint: "The loop never passes through an arrow cell.",
      set: [[7,2],[50,2]] },
    // 6
    { hint: "The loop never passes through an arrow cell.",
      set: [[12,2],[56,2]] },
    // 7
    { hint: "The loop never passes through an arrow cell.",
      set: [[13,2],[57,2]] },
    // 8
    { hint: "The loop never passes through an arrow cell.",
      set: [[18,2],[19,2],[64,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 10
    { hint: "The loop never passes through an arrow cell.",
      set: [[20,2],[21,2],[59,2],[66,2]] },
    // 11
    { hint: "The loop never passes through an arrow cell.",
      set: [[22,2],[60,2],[67,2]] },
    // 12
    { hint: "The loop never passes through an arrow cell.",
      set: [[23,2],[61,2],[68,2]] },
    // 13
    { hint: "The loop never passes through an arrow cell.",
      set: [[24,2],[70,2]] },
    // 14
    { hint: "The loop never passes through an arrow cell.",
      set: [[25,2],[71,2]] },
    // 15
    { hint: "The loop never passes through an arrow cell.",
      set: [[27,2],[28,2],[74,2]] },
    // 16
    { hint: "The loop never passes through an arrow cell.",
      set: [[29,2],[75,2]] },
    // 17
    { hint: "The loop never passes through an arrow cell.",
      set: [[30,2],[77,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 19
    { hint: "The loop never passes through an arrow cell.",
      set: [[34,2],[35,2],[82,2]] },
    // 20
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[37,1],[78,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 22
    { hint: "This arrow already sees its 0 black cells. The other cells that way are on the loop.",
      set: [[26,1],[73,1]] },
    // 23
    { hint: "This arrow already sees its 0 black cells. The other cells that way are on the loop.",
      set: [[69,1],[76,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 28
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[79,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[32,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2],[80,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 37
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[4,1]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 41
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 44
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[11,1],[55,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2],[54,2]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 48
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[15,1],[53,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 50
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[8,1],[52,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
