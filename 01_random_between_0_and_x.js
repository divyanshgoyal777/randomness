const r = require("raylib");

const running = () => !r.WindowShouldClose();

const setup = () => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(800, 800, "Random");
  r.SetTargetFPS(60);
};

const update = () => {};

const generateRandom = (x) => Math.random() * x;

const createRandomLines = (x) => {
  for (let i = 0; i < 50; i++) {
    const randomX = generateRandom(x);
    r.DrawLineEx({ x: randomX, y: 0 }, { x: randomX, y: 800 }, 2, r.WHITE);
  }
};

const draw = () => {
  r.BeginDrawing();
  r.ClearBackground(r.BLUE);

  createRandomLines(800);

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
