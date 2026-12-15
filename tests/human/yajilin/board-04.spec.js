// Yajilin, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4ucjMuLnIyLi5sM2wzLi51MS4ubDEuLi4ubDFkM3UxLi4uLi4uLi4uLi4uLi5sMS4udTEuLi4uZDEuLi4udTEuLnIxLi4uLi4ubDEuLi4uLi5yMi4ucjEuLi4uLi4uLi4udTF1MnIwLi4uLi4uLi4uLi4uLi4uLi4ucjEuLmwxIn19',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[0,2],[1,2],[57,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 3
    { hint: "The loop never passes through an arrow cell.",
      set: [[2,2],[3,2],[59,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 5
    { hint: "The loop never passes through an arrow cell.",
      set: [[4,2],[5,2],[61,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 7
    { hint: "The loop never passes through an arrow cell.",
      set: [[6,2],[62,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 9
    { hint: "The loop never passes through an arrow cell.",
      set: [[7,2],[64,2]] },
    // 10
    { hint: "The loop never passes through an arrow cell.",
      set: [[8,2],[9,2],[66,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 12
    { hint: "The loop never passes through an arrow cell.",
      set: [[11,2],[12,2],[69,2]] },
    // 13
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[10,1],[68,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 15
    { hint: "The loop never passes through an arrow cell.",
      set: [[13,2],[70,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 17
    { hint: "The loop never passes through an arrow cell.",
      set: [[20,2],[79,2]] },
    // 18
    { hint: "The loop never passes through an arrow cell.",
      set: [[21,2],[22,2],[73,2],[81,2]] },
    // 19
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[14,1],[15,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 22
    { hint: "The loop never passes through an arrow cell.",
      set: [[24,2],[25,2],[76,2],[84,2]] },
    // 23
    { hint: "The loop never passes through an arrow cell.",
      set: [[27,2],[87,2]] },
    // 24
    { hint: "The loop never passes through an arrow cell.",
      set: [[28,2],[29,2],[89,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 26
    { hint: "The loop never passes through an arrow cell.",
      set: [[32,2],[33,2],[85,2],[93,2]] },
    // 27
    { hint: "The loop never passes through an arrow cell.",
      set: [[35,2],[36,2],[97,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 29
    { hint: "The loop never passes through an arrow cell.",
      set: [[37,2],[38,2],[91,2],[99,2]] },
    // 30
    { hint: "The loop never passes through an arrow cell.",
      set: [[42,2],[43,2],[105,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 34
    { hint: "The loop never passes through an arrow cell.",
      set: [[44,2],[98,2],[106,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[90,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 37
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[30,1],[82,1]] },
    // 38
    { hint: "The loop never passes through an arrow cell.",
      set: [[45,2],[107,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 40
    { hint: "The loop never passes through an arrow cell.",
      set: [[53,2],[54,2],[109,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 42
    { hint: "The loop never passes through an arrow cell.",
      set: [[55,2],[111,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 44
    { hint: "This arrow already sees its 0 black cells. The other cells that way are on the loop.",
      set: [[48,1],[103,1]] },
    // 45
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[17,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[92,2]] },
    // 54
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[39,1],[100,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 56
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[34,1],[95,1]] },
    // 57
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 58
    { hint: "This arrow already sees its 0 black cells. The other cells that way are on the loop.",
      set: [[47,1],[101,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[102,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 63
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
