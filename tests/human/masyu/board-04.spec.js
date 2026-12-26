// Masyu, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjgsImMiOjgsImsiOiIudy5iLi4uLi53Li4ud3d3Li4uLi4uLi4udy4uLi4uYi53LmIuLi5iLncuLi4uLi4udy4uLncuLi4uLi4uLi5iIiwibiI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAiLCJwcmVzZXQiOiIwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[55,1],[111,1]] },
    // 2
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[0,1],[1,1]] },
    // 3
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 5
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[59,1],[67,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2],[10,2]] },
    // 7
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[7,1],[8,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 11
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[63,1],[71,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 14
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[62,1],[70,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 17
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[61,1],[69,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 20
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[26,1],[27,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2],[86,2]] },
    // 22
    { hint: "A black pearl goes straight through the next cell.",
      set: [[29,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2],[90,2]] },
    // 24
    { hint: "A white pearl goes straight through.",
      set: [[28,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2],[89,2]] },
    // 26
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[21,1],[22,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[73,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 31
    { hint: "A black pearl turns, so it can not go straight on.",
      set: [[31,2]] },
    // 32
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[95,1],[103,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 35
    { hint: "The black pearl leaves the other way.",
      set: [[87,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2],[77,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 41
    { hint: "A black pearl goes straight through the next cell.",
      set: [[33,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 43
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[35,1],[36,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2]] },
    // 46
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[42,1],[43,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 51
    { hint: "A black pearl goes straight through the next cell.",
      set: [[54,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 53
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[58,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[74,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 61
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[91,1],[99,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 63
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2],[38,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 65
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2],[106,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 67
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[75,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 71
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[25,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2],[93,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 76
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[107,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 79
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[108,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 81
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 82
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[46,1],[47,1]] },
    // 83
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[100,2]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 85
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
