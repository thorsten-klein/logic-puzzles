// Masyu, board 06 (size 7, Special rule: the loop visits every cell), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 6, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjcsImMiOjgsImsiOiIuLi5iLncuLi4uLi4uLi4uLi53Yi4udy4uLi53Li53Li4uLncuLi4uLi53Li4uLi4uLi4uLi4uLiIsIm4iOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCIsImYiOjF9fQ',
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
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[52,1],[60,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2],[10,2]] },
    // 7
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[4,1],[5,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 10
    { hint: "A black pearl turns, so it can not go straight on.",
      set: [[68,2]] },
    // 11
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[23,1],[24,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 13
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[30,1],[31,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 21
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[59,1]] },
    // 22
    { hint: "A white pearl goes straight through.",
      set: [[67,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2],[16,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2],[75,2]] },
    // 26
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[18,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2],[69,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 31
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[13,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 34
    { hint: "A white pearl goes straight through.",
      set: [[71,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2],[20,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 38
    { hint: "A white pearl goes straight through.",
      set: [[79,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2],[27,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 41
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[34,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 44
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[87,2]] },
    // 46
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[40,1],[95,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 48
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[46,1],[94,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2],[86,2]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 59
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2],[85,2]] },
    // 63
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[38,1],[93,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 65
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[44,1],[92,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 67
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[83,1],[91,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 72
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[28,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
