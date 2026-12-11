const r = require("raylib");

const running = () => !r.WindowShouldClose();

const generateRandom = (max) => {
  const a = Math.random();
  const b = Math.random();
  const c = Math.random();

  return ((a + b + c) / 3) * max;
};

// const generateRandom = (max) => Math.random() * max;

// const generateRandom = (max) => Math.random() * Math.random() * max;

// const generateRandom = (max) => (1 - Math.random() * Math.random()) * max;

// const generateRandom = (max) => {
//   // const x = Math.random() * max;
//   // const y = Math.random() * max;
//   // return (x + y) / 2;

//   return Math.random() * max;
// };

const createRandomPoints = (world) => {
  const points = [];

  for (let i = 0; i < 100; i++) {
    const x = generateRandom(world.width);
    const y = Math.random() * world.height;

    points.push({ x, y });
  }

  return points;
};

const drawLine = (world) => {
  for (let i = 0; i < world.randomPoints.length; i++) {
    r.DrawLine(
      world.randomPoints[i].x,
      0,
      world.randomPoints[i].x,
      world.height,
      r.WHITE,
    );
  }
};

const setup = () => {
  const world = {
    width: 800,
    height: 800,
  };

  world.randomPoints = createRandomPoints(world);

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.width, world.height, "Random Distributions");
  r.SetTargetFPS(60);

  return world;
};

const update = () => {};

const drawPoints = (points) => {
  for (const point of points) {
    r.DrawCircle(point.x, point.y, 3, { r: 253, g: 249, b: 0, a: 200 });
  }
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLUE);

  drawPoints(world.randomPoints);
  drawLine(world);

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
