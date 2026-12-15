// Masyu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjcsImMiOjcsImsiOiIudy4uLi4uLnd3Li53dy4uLi4uLi4uLi4uLi4udy4ud3cuLi53Li4udy4uLi4uYi4uIiwibiI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[0,1],[1,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 4
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[6,1],[7,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 7
    { hint: "A white pearl goes straight through.",
      set: [[8,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2],[51,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 10
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[48,1],[55,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 13
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[47,1],[54,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 16
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[63,1],[70,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 18
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[74,1],[81,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2],[34,2]] },
    // 20
    { hint: "A white pearl goes straight through.",
      set: [[67,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2],[28,2]] },
    // 22
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[66,1],[73,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 24
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[75,1],[82,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 26
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[38,1],[39,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 33
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[17,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 35
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[29,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 39
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[45,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 42
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 45
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 46
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[61,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 54
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[71,1],[78,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2]] },
    // 59
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[59,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 62
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[58,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2],[64,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
