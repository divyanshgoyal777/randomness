const r = require("raylib");

const running = () => !r.WindowShouldClose();

const setup = () => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(800, 800, "Random");
  r.SetTargetFPS(60);
};

const update = () => {};

const generateRandom = (x1, x2) => Math.random() * (x2 - x1) + x1;

const createRandomLines = (x1, x2) => {
  for (let i = 0; i < 50; i++) {
    const randomX = generateRandom(x1, x2);
    r.DrawLineEx({ x: randomX, y: 0 }, { x: randomX, y: 800 }, 2, r.WHITE);
  }
};

const draw = () => {
  r.BeginDrawing();
  r.ClearBackground(r.BLUE);

  createRandomLines(300, 570);

  r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
