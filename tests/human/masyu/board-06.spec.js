// Masyu, board 06 (size 7, Special rule: the loop visits every cell), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 6, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjcsImMiOjgsImsiOiIuLi4udy4uLi5iLi4udy4uLi4udy4uLi4uLi4uLi4uLi5iLi5iLi4uLi4uLi4uLi4uLi4uLi4uLiIsIm4iOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCIsImYiOjF9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[49,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[56,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[42,1],[89,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[48,1],[96,1]] },
    // 5
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[3,1],[4,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 7
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[58,1],[66,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2],[15,2]] },
    // 9
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[57,1],[65,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 11
    { hint: "The black pearl leaves the other way.",
      set: [[50,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 14
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[9,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2],[59,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[16,1],[67,1]] },
    // 19
    { hint: "A white pearl goes straight through.",
      set: [[17,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2],[68,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 22
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[29,1],[30,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2],[83,2]] },
    // 24
    { hint: "The black pearl leaves the other way.",
      set: [[28,2]] },
    // 25
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[73,1],[81,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 28
    { hint: "Suppose F1–G1 gets a line.\nNow the loop does not turn before or after the white pearl at E1. So F1–G1 gets a cross.",
      set: [[5,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 31
    { hint: "A white pearl goes straight through.",
      set: [[62,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2],[12,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2],[69,2]] },
    // 35
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[85,1],[93,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2],[39,2]] },
    // 37
    { hint: "The black pearl leaves the other way.",
      set: [[77,2]] },
    // 38
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[24,1],[25,1]] },
    // 39
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[13,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 42
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[20,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 44
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 49
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[90,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 51
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[44,1],[91,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 53
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[84,1],[92,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 58
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[33,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2],[86,2]] },
    // 60
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[40,1],[94,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 63
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2],[87,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 65
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[34,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 69
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[70,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[71,2]] },
    // 72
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
