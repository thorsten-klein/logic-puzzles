// Line Segment, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('line-segment', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGluZS1zZWdtZW50IiwiZCI6eyJuIjo1LCJnIjoiMDAwMDAwMDAwMjAwMDAwMTAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Every segment that can still cover E2 runs down.",
      set: [[9,2]] },
    // 2
    { hint: "Every segment that can still cover A4 runs across.",
      set: [[15,1]] },
    // 3
    { hint: "(14 steps before)\nSuppose D2–B4 is one segment, diagonal (/). Then:\nOnly one segment can cover C2: A2–C2, across.\nNow no segment can cover A3.\nSo it is not.\nSuppose D2–A5 is one segment, diagonal (/). Then:\nOnly one segment can cover C2: A2–C2, across.\nNow no segment can cover A3.\nSo it is not.\nSuppose A3–C5 is one segment, diagonal (\\). Then:\nNow no segment can cover A4.\nSo it is not.\nSuppose B3–B5 is one segment, down. Then:\nOnly one segment can cover A3: A1–A3, down.\nNow no segment can cover A4.\nSo it is not.\nSuppose B3–D5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A3: A1–A3, down.\nNow no segment can cover A4.\nSo it is not.\nSuppose C3–C5 is one segment, down. Then:\nOnly one segment can cover A3: A1–A3, down.\nOnly one segment can cover B3: B1–B3, down.\nNow no segment can cover A4.\nSo it is not.\nSuppose C3–E5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A3: A1–A3, down.\nOnly one segment can cover B3: B1–B3, down.\nOnly one segment can cover A4: A4–C4, across.\nNow no segment can cover C1.\nSo it is not.\nSuppose C3–A5 is one segment, diagonal (/). Then:\nOnly one segment can cover A3: A1–A3, down.\nOnly one segment can cover B3: B1–B3, down.\nNow no segment can cover A4.\nSo it is not.\nSo every segment that can still cover B4 runs across.",
      set: [[16,1]] },
    // 4
    { hint: "Every segment that can still cover A5 runs across.",
      set: [[20,1]] },
    // 5
    { hint: "(6 steps before)\nSuppose B2–E5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A2: A1–A3, down.\nOnly one segment can cover C2: C2–E4, diagonal (\\).\nNow no segment can cover D2.\nSo it is not.\nSuppose C2–C4 is one segment, down. Then:\nOnly one segment can cover A2: A1–A3, down.\nOnly one segment can cover B2: B1–B3, down.\nNow no segment can cover A4.\nSo it is not.\nSuppose C2–C5 is one segment, down. Then:\nOnly one segment can cover A2: A1–A3, down.\nOnly one segment can cover B2: B1–B3, down.\nNow no segment can cover A4.\nSo it is not.\nSuppose C2–E4 is one segment, diagonal (\\). Then:\nOnly one segment can cover A2: A1–A3, down.\nOnly one segment can cover B2: B1–B3, down.\nNow no segment can cover D2.\nSo it is not.\nSuppose B3–D5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A3: A1–A3, down.\nNow no segment can cover A4.\nSo it is not.\nSuppose C3–C5 is one segment, down. Then:\nOnly one segment can cover A3: A1–A3, down.\nOnly one segment can cover B3: B1–B3, down.\nNow no segment can cover A4.\nSo it is not.\nSuppose C3–E5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A3: A1–A3, down.\nOnly one segment can cover B3: B1–B3, down.\nOnly one segment can cover A4: A4–C4, across.\nNow no segment can cover C1.\nSo it is not.\nSuppose D3–B5 is one segment, diagonal (/). Then:\nNow no segment can cover A4.\nSo it is not.\nSo every segment that can still cover C4 runs across.",
      set: [[17,1]] },
    // 6
    { hint: "Every segment that can still cover B5 runs across.",
      set: [[21,1]] },
    // 7
    { hint: "Suppose B2–E5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A2: A1–A3, down.\nOnly one segment can cover C2: C2–E4, diagonal (\\).\nNow no segment can cover D2.\nSo it is not.\nSuppose C3–E5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A3: A1–A3, down.\nOnly one segment can cover B3: B1–B3, down.\nNow no segment can cover C1.\nSo it is not.\nSuppose E3–E5 is one segment, down. Then:\nOnly one segment can cover E1: B1–E1, across.\nNow no segment can cover E2.\nSo it is not.\nSuppose D2–D5 is one segment, down. Then:\nOnly one segment can cover E5: E2–E5, down.\nOnly one segment can cover E1: B1–E1, across.\nOnly one segment can cover B2: A2–C2, across.\nNow no segment can cover A1.\nSo it is not.\nSuppose D3–D5 is one segment, down. Then:\nOnly one segment can cover E5: E2–E5, down.\nOnly one segment can cover E1: B1–E1, across.\nOnly one segment can cover B3: A3–C3, across.\nNow no segment can cover A1.\nSo it is not.\nSo every segment that can still cover D5 runs across.",
      set: [[23,1]] },
    // 8
    { hint: "(3 steps before)\nSuppose E1–C3 is one segment, diagonal (/). Then:\nOnly one segment can cover A3: A1–A3, down.\nOnly one segment can cover B3: B1–B3, down.\nOnly one segment can cover D3: C2–E4, diagonal (\\).\nOnly one segment can cover E3: E3–C5, diagonal (/).\nNow no segment can cover A5.\nSo it is not.\nSuppose B2–E5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A2: A1–A3, down.\nOnly one segment can cover C2: C2–E4, diagonal (\\).\nNow no segment can cover D2.\nSo it is not.\nSuppose C2–E4 is one segment, diagonal (\\). Then:\nOnly one segment can cover A2: A1–A3, down.\nOnly one segment can cover B2: B1–B3, down.\nNow no segment can cover D2.\nSo it is not.\nSuppose B3–E3 is one segment, across. Then:\nOnly one segment can cover E1: B1–E1, across.\nNow no segment can cover E2.\nSo it is not.\nSuppose C3–E3 is one segment, across. Then:\nOnly one segment can cover E1: B1–E1, across.\nNow no segment can cover E2.\nSo it is not.\nSuppose C3–E5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A3: A1–A3, down.\nOnly one segment can cover B3: B1–B3, down.\nNow no segment can cover C1.\nSo it is not.\nSuppose E3–E5 is one segment, down. Then:\nOnly one segment can cover E1: B1–E1, across.\nNow no segment can cover E2.\nSo it is not.\nSuppose E3–C5 is one segment, diagonal (/). Then:\nOnly one segment can cover E1: B1–E1, across.\nNow no segment can cover E2.\nSo it is not.\nSo every segment that can still cover E3 runs down.",
      set: [[14,2]] },
    // 9
    { hint: "Every segment that can still cover C5 runs across.",
      set: [[22,1]] },
    // 10
    { hint: "(2 steps before)\nSuppose E1–C3 is one segment, diagonal (/). Then:\nOnly one segment can cover A3: A1–A3, down.\nOnly one segment can cover B3: B1–B3, down.\nOnly one segment can cover D3: C2–E4, diagonal (\\).\nNow no segment can cover E3.\nSo it is not.\nSuppose B2–E5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A2: A1–A3, down.\nOnly one segment can cover C2: C2–E4, diagonal (\\).\nNow no segment can cover D2.\nSo it is not.\nSuppose C2–E4 is one segment, diagonal (\\). Then:\nOnly one segment can cover A2: A1–A3, down.\nOnly one segment can cover B2: B1–B3, down.\nNow no segment can cover D2.\nSo it is not.\nSuppose C3–E5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A3: A1–A3, down.\nOnly one segment can cover B3: B1–B3, down.\nNow no segment can cover C1.\nSo it is not.\nSuppose E3–E5 is one segment, down. Then:\nOnly one segment can cover E1: B1–E1, across.\nNow no segment can cover E2.\nSo it is not.\nSuppose B4–E4 is one segment, across. Then:\nOnly one segment can cover E2: E1–E3, down.\nNow no segment can cover A4.\nSo it is not.\nSuppose E1–E3 is one segment, down. Then:\nOnly one segment can cover E4: C4–E4, across.\nNow no segment can cover A4.\nSo it is not.\nSuppose C4–E4 is one segment, across. Then:\nOnly one segment can cover E1: B1–E1, across.\nNow no segment can cover E2.\nSo it is not.\nSo every segment that can still cover E4 runs down.",
      set: [[19,2]] },
    // 11
    { hint: "Suppose E1–E3 is one segment, down. Then:\nNow no segment can cover E4.\nSo it is not.\nSuppose B2–E5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A2: A1–A3, down.\nNow no segment can cover C2.\nSo it is not.\nSuppose C3–E5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A3: A1–A3, down.\nOnly one segment can cover B3: B1–B3, down.\nNow no segment can cover C1.\nSo it is not.\nSuppose E3–E5 is one segment, down. Then:\nOnly one segment can cover E1: B1–E1, across.\nNow no segment can cover E2.\nSo it is not.\nSo every segment that can still cover E5 runs down.",
      set: [[24,2]] },
    // 12
    { hint: "(1 steps before)\nSuppose A1–D4 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose B1–D3 is one segment, diagonal (\\). Then:\nOnly one segment can cover A1: A1–A3, down.\nOnly one segment can cover C1: C1–E1, across.\nOnly one segment can cover B2: B2–D4, diagonal (\\).\nNow no segment can cover D2.\nSo it is not.\nSuppose C1–E1 is one segment, across. Then:\nOnly one segment can cover A1: A1–A3, down.\nOnly one segment can cover B1: B1–B3, down.\nNow no segment can cover C2.\nSo it is not.\nSuppose C1–A3 is one segment, diagonal (/). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose D1–B3 is one segment, diagonal (/). Then:\nOnly one segment can cover B1: A1–C1, across.\nNow no segment can cover A2.\nSo it is not.\nSuppose E1–E3 is one segment, down. Then:\nNow no segment can cover E4.\nSo it is not.\nSuppose B1–D1 is one segment, across. Then:\nOnly one segment can cover A1: A1–A3, down.\nOnly one segment can cover C2: B2–D2, across.\nOnly one segment can cover E1: E1–E4, down.\nNow no segment can cover E5.\nSo it is not.\nSuppose B1–B3 is one segment, down. Then:\nOnly one segment can cover C1: C1–C3, down.\nOnly one segment can cover E1: E1–E4, down.\nNow no segment can cover E5.\nSo it is not.\nSo every segment that can still cover B1 runs across.",
      set: [[1,1]] },
    // 13
    { hint: "Suppose A1–C3 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A1–D4 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose C1–E1 is one segment, across. Then:\nOnly one segment can cover A1: A1–A3, down.\nNow no segment can cover B1.\nSo it is not.\nSuppose C1–C3 is one segment, down. Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose C1–A3 is one segment, diagonal (/). Then:\nNow no segment can cover A1.\nSo it is not.\nSo every segment that can still cover C1 runs across.",
      set: [[2,1]] },
    // 14
    { hint: "Suppose A1–C3 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A1–D4 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose D1–B3 is one segment, diagonal (/). Then:\nOnly one segment can cover B1: A1–C1, across.\nNow no segment can cover A2.\nSo it is not.\nSo every segment that can still cover C2 runs across.",
      set: [[7,1]] },
    // 15
    { hint: "Every segment that can still cover B3 runs across.",
      set: [[11,1]] },
    // 16
    { hint: "Suppose A1–C3 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A1–D4 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose C1–E1 is one segment, across. Then:\nOnly one segment can cover A1: A1–A3, down.\nNow no segment can cover B1.\nSo it is not.\nSuppose E1–E3 is one segment, down. Then:\nNow no segment can cover E4.\nSo it is not.\nSuppose B1–D1 is one segment, across. Then:\nOnly one segment can cover A1: A1–A3, down.\nOnly one segment can cover C2: B2–D2, across.\nOnly one segment can cover E1: E1–E4, down.\nNow no segment can cover E5.\nSo it is not.\nSuppose D1–D3 is one segment, down. Then:\nOnly one segment can cover B1: A1–C1, across.\nOnly one segment can cover E1: E1–E4, down.\nOnly one segment can cover A2: A2–C2, across.\nNow no segment can cover E5.\nSo it is not.\nSuppose A1–C1 is one segment, across. Then:\nOnly one segment can cover D1: D1–D4, down.\nOnly one segment can cover E1: E1–E4, down.\nNow no segment can cover E5.\nSo it is not.\nSuppose D1–D4 is one segment, down. Then:\nOnly one segment can cover A1: A1–A3, down.\nNow no segment can cover B1.\nSo it is not.\nSo every segment that can still cover D1 runs across.",
      set: [[3,1]] },
    // 17
    { hint: "Suppose A1–C1 is one segment, across. Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose A1–C3 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A1–D4 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A1–D1 is one segment, across. Then:\nOnly one segment can cover E1: E1–C3, diagonal (/).\nNow no segment can cover A3.\nSo it is not.\nOnly one segment can cover A1: A1–A3, down.\nSo every segment that can still cover A1 runs down.",
      set: [[0,2]] },
    // 18
    { hint: "Only one segment can cover A1: A1–A3, down.\nSo every segment that can still cover A2 runs down.",
      set: [[5,2]] },
    // 19
    { hint: "Only one segment can cover A1: A1–A3, down.\nSo every segment that can still cover A3 runs down.",
      set: [[10,2]] },
    // 20
    { hint: "Only one segment can cover C2: B2–D2, across.\nSo every segment that can still cover B2 runs across.",
      set: [[6,1]] },
    // 21
    { hint: "Only one segment can cover B2: B2–D2, across.\nSo every segment that can still cover D2 runs across.",
      set: [[8,1]] },
    // 22
    { hint: "Every segment that can still cover C3 runs across.",
      set: [[12,1]] },
    // 23
    { hint: "Every segment that can still cover D3 runs across.",
      set: [[13,1]] },
    // 24
    { hint: "Every segment that can still cover D4 runs across.",
      set: [[18,1]] },
    // 25
    { hint: "Suppose C1–E1 is one segment, across. Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose E1–E3 is one segment, down. Then:\nNow no segment can cover E4.\nSo it is not.\nSuppose B1–D1 is one segment, across. Then:\nOnly one segment can cover E1: E1–E4, down.\nNow no segment can cover E5.\nSo it is not.\nOnly one segment can cover B1: B1–E1, across.\nSo every segment that can still cover E1 runs across.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
