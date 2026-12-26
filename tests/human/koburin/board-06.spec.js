// Koburin, board 06 (size 7, Special rule: numbers also count diagonal neighbours), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('koburin', 6, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia29idXJpbiIsImQiOnsiciI6NywiYyI6NywiZyI6IjExMTEuMi4yLjIyLi4yLi4uLi4uLi4uLi4uLjEuLjIyLi4uLjEyLjMuLi4uLi4uLi4iLCJkIjoxfX0',
  steps: [
    // 1
    { hint: "The loop never enters a numbered cell.",
      set: [[0,2],[42,2]] },
    // 2
    { hint: "The loop never enters a numbered cell.",
      set: [[1,2],[43,2]] },
    // 3
    { hint: "The loop never enters a numbered cell.",
      set: [[2,2],[44,2]] },
    // 4
    { hint: "The loop never enters a numbered cell.",
      set: [[3,2],[45,2]] },
    // 5
    { hint: "The loop never enters a numbered cell.",
      set: [[4,2],[5,2],[47,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 8
    { hint: "The loop never enters a numbered cell.",
      set: [[6,2],[49,2]] },
    // 9
    { hint: "The loop never enters a numbered cell.",
      set: [[7,2],[8,2],[51,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 11
    { hint: "The loop never enters a numbered cell.",
      set: [[9,2],[52,2]] },
    // 12
    { hint: "The loop never enters a numbered cell.",
      set: [[11,2],[55,2]] },
    // 13
    { hint: "The loop never enters a numbered cell.",
      set: [[23,2],[62,2],[69,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 15
    { hint: "The loop never enters a numbered cell.",
      set: [[25,2],[26,2],[65,2],[72,2]] },
    // 16
    { hint: "The loop never enters a numbered cell.",
      set: [[27,2],[66,2],[73,2]] },
    // 17
    { hint: "The loop never enters a numbered cell.",
      set: [[30,2],[31,2],[71,2],[78,2]] },
    // 18
    { hint: "The loop never enters a numbered cell.",
      set: [[32,2],[79,2]] },
    // 19
    { hint: "The loop never enters a numbered cell.",
      set: [[33,2],[34,2],[74,2],[81,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 21
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[10,1],[53,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 23
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[38,1],[39,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 29
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[29,1],[76,1]] },
    // 30
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[24,2],[64,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 32
    { hint: "This 3 needs all of these neighbours shaded.",
      set: [[28,2],[67,2]] },
    // 33
    { hint: "This 3 needs all of these neighbours shaded.",
      set: [[35,2],[75,2],[82,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 37
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[16,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 40
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[21,1],[60,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 42
    { hint: "Suppose A3–A4 gets a line.\nThen B3–B4, A3–B3 and B3–C3 get a cross: this 2 needs all of these neighbours shaded.\nNow the line can not go on from the cell at A3. So A3–A4 gets a cross.",
      set: [[56,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 45
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[13,1],[57,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 47
    { hint: "This 2 needs all of these neighbours shaded.",
      set: [[14,2],[59,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
