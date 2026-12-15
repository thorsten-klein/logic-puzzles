// Line Segment, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('line-segment', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGluZS1zZWdtZW50IiwiZCI6eyJuIjo2LCJnIjoiMDAwMTAyMDAwMjAwMDEwMDAwMDAwMDAwMDAwMDAwMjAwMDAwIn19',
  steps: [
    // 1
    { hint: "Every segment that can still cover D1 runs across.",
      set: [[3,1]] },
    // 2
    { hint: "Every segment that can still cover F1 runs down.",
      set: [[5,2]] },
    // 3
    { hint: "Every segment that can still cover D2 runs down.",
      set: [[9,2]] },
    // 4
    { hint: "Every segment that can still cover B3 runs across.",
      set: [[13,1]] },
    // 5
    { hint: "Every segment that can still cover A6 runs down.",
      set: [[30,2]] },
    // 6
    { hint: "Suppose A1–C1 is one segment, across. Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose A1–A4 is one segment, down. Then:\nNow no segment can cover A6.\nSo it is not.\nSuppose A1–C3 is one segment, diagonal (\\). Then:\nNow no segment can cover B3.\nSo it is not.\nSuppose A1–D4 is one segment, diagonal (\\). Then:\nNow no segment can cover D2.\nSo it is not.\nSuppose B1–D3 is one segment, diagonal (\\). Then:\nOnly one segment can cover A1: A1–A3, down.\nOnly one segment can cover C1: C1–E1, across.\nNow no segment can cover D2.\nSo it is not.\nSuppose B1–E4 is one segment, diagonal (\\). Then:\nOnly one segment can cover A1: A1–A3, down.\nOnly one segment can cover C1: C1–E1, across.\nNow no segment can cover D2.\nSo it is not.\nSo every segment that can still cover B1 runs across.",
      set: [[1,1]] },
    // 7
    { hint: "Suppose A1–C1 is one segment, across. Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose A1–A4 is one segment, down. Then:\nNow no segment can cover A6.\nSo it is not.\nSuppose A1–C3 is one segment, diagonal (\\). Then:\nNow no segment can cover B3.\nSo it is not.\nSuppose A1–D4 is one segment, diagonal (\\). Then:\nNow no segment can cover D2.\nSo it is not.\nSuppose C1–E1 is one segment, across. Then:\nOnly one segment can cover A1: A1–A3, down.\nNow no segment can cover B1.\nSo it is not.\nSuppose C1–C3 is one segment, down. Then:\nOnly one segment can cover A1: A1–A3, down.\nNow no segment can cover B1.\nSo it is not.\nSuppose C1–C4 is one segment, down. Then:\nOnly one segment can cover A1: A1–A3, down.\nNow no segment can cover B1.\nSo it is not.\nSuppose C1–A3 is one segment, diagonal (/). Then:\nNow no segment can cover A1.\nSo it is not.\nSo every segment that can still cover C1 runs across.",
      set: [[2,1]] },
    // 8
    { hint: "Suppose A1–C1 is one segment, across. Then:\nNow no segment can cover D1.\nSo it is not.\nSuppose A1–A4 is one segment, down. Then:\nNow no segment can cover A6.\nSo it is not.\nSuppose A1–C3 is one segment, diagonal (\\). Then:\nNow no segment can cover B3.\nSo it is not.\nSuppose A1–D4 is one segment, diagonal (\\). Then:\nNow no segment can cover D2.\nSo it is not.\nSuppose C1–E1 is one segment, across. Then:\nOnly one segment can cover A1: A1–A3, down.\nNow no segment can cover B1.\nSo it is not.\nSuppose A1–A3 is one segment, down. Then:\nOnly one segment can cover B2: B2–E5, diagonal (\\).\nNow no segment can cover D2.\nSo it is not.\nOnly one segment can cover A1: A1–D1, across.\nSo every segment that can still cover A1 runs across.",
      set: [[0,1]] },
    // 9
    { hint: "Every segment that can still cover E1 runs down.",
      set: [[4,2]] },
    // 10
    { hint: "Suppose A2–A4 is one segment, down. Then:\nNow no segment can cover A6.\nSo it is not.\nSuppose A2–A5 is one segment, down. Then:\nNow no segment can cover A6.\nSo it is not.\nOnly one segment can cover A2: A2–C2, across.\nSo every segment that can still cover A2 runs across.",
      set: [[6,1]] },
    // 11
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover B2 runs across.",
      set: [[7,1]] },
    // 12
    { hint: "Only one segment can cover A2: A2–C2, across.\nSo every segment that can still cover C2 runs across.",
      set: [[8,1]] },
    // 13
    { hint: "Suppose E2–E4 is one segment, down. Then:\nNow no segment can cover E1.\nSo it is not.\nSuppose E2–E5 is one segment, down. Then:\nNow no segment can cover E1.\nSo it is not.\nSuppose E2–C4 is one segment, diagonal (/). Then:\nNow no segment can cover E1.\nSo it is not.\nSuppose E2–B5 is one segment, diagonal (/). Then:\nNow no segment can cover E1.\nSo it is not.\nSo every segment that can still cover E2 runs down.",
      set: [[10,2]] },
    // 14
    { hint: "Suppose F2–F4 is one segment, down. Then:\nNow no segment can cover F1.\nSo it is not.\nSuppose F2–F5 is one segment, down. Then:\nNow no segment can cover F1.\nSo it is not.\nSuppose F2–D4 is one segment, diagonal (/). Then:\nNow no segment can cover E1.\nSo it is not.\nSuppose F2–C5 is one segment, diagonal (/). Then:\nNow no segment can cover E1.\nSo it is not.\nSo every segment that can still cover F2 runs down.",
      set: [[11,2]] },
    // 15
    { hint: "Suppose A3–D3 is one segment, across. Then:\nNow no segment can cover D2.\nSo it is not.\nSuppose A3–A5 is one segment, down. Then:\nNow no segment can cover A6.\nSo it is not.\nSuppose A3–C5 is one segment, diagonal (\\). Then:\nOnly one segment can cover A5: A4–A6, down.\nOnly one segment can cover B5: D3–B5, diagonal (/).\nNow no segment can cover D2.\nSo it is not.\nSuppose A3–D6 is one segment, diagonal (\\). Then:\nOnly one segment can cover A5: A4–A6, down.\nOnly one segment can cover B5: D3–B5, diagonal (/).\nNow no segment can cover B6.\nSo it is not.\nSuppose B3–D3 is one segment, across. Then:\nNow no segment can cover D2.\nSo it is not.\nSuppose A3–A6 is one segment, down. Then:\nOnly one segment can cover B3: B3–E3, across.\nNow no segment can cover E1.\nSo it is not.\nOnly one segment can cover A3: A3–C3, across.\nSo every segment that can still cover A3 runs across.",
      set: [[12,1]] },
    // 16
    { hint: "Only one segment can cover A6: A4–A6, down.\nSo every segment that can still cover A4 runs down.",
      set: [[18,2]] },
    // 17
    { hint: "Only one segment can cover A4: A4–A6, down.\nSo every segment that can still cover A5 runs down.",
      set: [[24,2]] },
    // 18
    { hint: "Suppose A3–D3 is one segment, across. Then:\nNow no segment can cover D2.\nSo it is not.\nOnly one segment can cover A3: A3–C3, across.\nSo every segment that can still cover C3 runs across.",
      set: [[14,1]] },
    // 19
    { hint: "Suppose A3–D3 is one segment, across. Then:\nNow no segment can cover D2.\nSo it is not.\nSuppose D3–F3 is one segment, across. Then:\nNow no segment can cover E1.\nSo it is not.\nSuppose D3–D5 is one segment, down. Then:\nNow no segment can cover D2.\nSo it is not.\nSuppose D3–D6 is one segment, down. Then:\nNow no segment can cover D2.\nSo it is not.\nSuppose D3–F5 is one segment, diagonal (\\). Then:\nOnly one segment can cover E1: E1–E3, down.\nNow no segment can cover D2.\nSo it is not.\nSuppose D3–B5 is one segment, diagonal (/). Then:\nNow no segment can cover D2.\nSo it is not.\nSo every segment that can still cover D3 runs down.",
      set: [[15,2]] },
    // 20
    { hint: "Suppose E2–E4 is one segment, down. Then:\nNow no segment can cover E1.\nSo it is not.\nSuppose E2–E5 is one segment, down. Then:\nNow no segment can cover E1.\nSo it is not.\nSuppose E3–E5 is one segment, down. Then:\nNow no segment can cover E1.\nSo it is not.\nSuppose E3–E6 is one segment, down. Then:\nNow no segment can cover E1.\nSo it is not.\nSuppose E3–C5 is one segment, diagonal (/). Then:\nNow no segment can cover E1.\nSo it is not.\nSuppose E3–B6 is one segment, diagonal (/). Then:\nNow no segment can cover E1.\nSo it is not.\nSo every segment that can still cover E3 runs down.",
      set: [[16,2]] },
    // 21
    { hint: "Suppose D3–D5 is one segment, down. Then:\nNow no segment can cover D2.\nSo it is not.\nSuppose D3–D6 is one segment, down. Then:\nNow no segment can cover D2.\nSo it is not.\nSuppose D2–D5 is one segment, down. Then:\nOnly one segment can cover C4: C4–C6, down.\nOnly one segment can cover F5: F4–F6, down.\nNow no segment can cover D6.\nSo it is not.\nOnly one segment can cover D2: D2–D4, down.\nSo every segment that can still cover D4 runs down.",
      set: [[21,2]] },
    // 22
    { hint: "Suppose F2–F4 is one segment, down. Then:\nNow no segment can cover F1.\nSo it is not.\nSuppose F2–F5 is one segment, down. Then:\nNow no segment can cover F1.\nSo it is not.\nSuppose F3–F5 is one segment, down. Then:\nNow no segment can cover F1.\nSo it is not.\nSuppose F3–F6 is one segment, down. Then:\nNow no segment can cover F1.\nSo it is not.\nSuppose F3–D5 is one segment, diagonal (/). Then:\nNow no segment can cover F1.\nSo it is not.\nSuppose F3–C6 is one segment, diagonal (/). Then:\nNow no segment can cover F1.\nSo it is not.\nSo every segment that can still cover F3 runs down.",
      set: [[17,2]] },
    // 23
    { hint: "Suppose B4–D6 is one segment, diagonal (\\). Then:\nOnly one segment can cover C4: C4–E6, diagonal (\\).\nOnly one segment can cover E4: E1–E4, down.\nNow no segment can cover B5.\nSo it is not.\nOnly one segment can cover B4: B4–B6, down.\nSo every segment that can still cover B4 runs down.",
      set: [[19,2]] },
    // 24
    { hint: "Only one segment can cover B4: B4–B6, down.\nSo every segment that can still cover B5 runs down.",
      set: [[25,2]] },
    // 25
    { hint: "Only one segment can cover B4: B4–B6, down.\nSo every segment that can still cover B6 runs down.",
      set: [[31,2]] },
    // 26
    { hint: "Suppose C4–E6 is one segment, diagonal (\\). Then:\nOnly one segment can cover E4: E1–E4, down.\nNow no segment can cover C5.\nSo it is not.\nOnly one segment can cover C4: C4–C6, down.\nSo every segment that can still cover C4 runs down.",
      set: [[20,2]] },
    // 27
    { hint: "Every segment that can still cover E4 runs down.",
      set: [[22,2]] },
    // 28
    { hint: "Only one segment can cover C4: C4–C6, down.\nSo every segment that can still cover C5 runs down.",
      set: [[26,2]] },
    // 29
    { hint: "Only one segment can cover C4: C4–C6, down.\nSo every segment that can still cover C6 runs down.",
      set: [[32,2]] },
    // 30
    { hint: "Suppose D3–D6 is one segment, down. Then:\nNow no segment can cover D2.\nSo it is not.\nSo every segment that can still cover E6 runs across.",
      set: [[34,1]] },
    // 31
    { hint: "Every segment that can still cover F4 runs down.",
      set: [[23,2]] },
    // 32
    { hint: "Only one segment can cover E6: D6–F6, across.\nSo every segment that can still cover D6 runs across.",
      set: [[33,1]] },
    // 33
    { hint: "Only one segment can cover D6: D6–F6, across.\nSo every segment that can still cover F6 runs across.",
      set: [[35,1]] },
    // 34
    { hint: "Every segment that can still cover E5 runs across.",
      set: [[28,1]] },
    // 35
    { hint: "Only one segment can cover E5: D5–F5, across.\nSo every segment that can still cover D5 runs across.",
      set: [[27,1]] },
    // 36
    { hint: "Only one segment can cover D5: D5–F5, across.\nSo every segment that can still cover F5 runs across.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
