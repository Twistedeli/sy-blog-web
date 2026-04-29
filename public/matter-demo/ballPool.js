var Example = Example || {};

Example.ballPool = function () {
  try {
    if (typeof MatterWrap !== 'undefined') {
      Matter.use('matter-wrap');
    } else if (typeof require !== 'undefined') {
      Matter.use(require('matter-wrap'));
    }
  } catch (e) {
    // 浏览器未打包 matter-wrap 时忽略；边界环绕效果可能不可用
  }

  let { 
    Engine,
    Render,
    Runner,
    Composite,
    Composites,
    Common,
    MouseConstraint,
    Mouse,
    Bodies
  } = Matter;

  let engine = Engine.create(),
    world = engine.world;

  let mount = document.getElementById('matter-root') || document.body;

  let render = Render.create({
    element: mount,
    engine: engine,
    options: {
      width: 800,
      height: 600,
      showAngleIndicator: false,
    },
  });

  Render.run(render);

  var runner = Runner.create();
  Runner.run(runner, engine);

  Composite.add(world, [Bodies.rectangle(400, 600, 1200, 50.5, { isStatic: true, render: { fillStyle: '#060a19' } })]);

  var stack = Composites.stack(100, 0, 10, 8, 10, 10, function (x, y) {
    return Bodies.circle(x, y, Common.random(15, 30), { restitution: 0.6, friction: 0.1 });
  });

  Composite.add(world, [
    stack,
    Bodies.polygon(200, 460, 3, 60),
    Bodies.polygon(400, 460, 5, 60),
    Bodies.rectangle(600, 460, 80, 80),
  ]);

  var mouse = Mouse.create(render.canvas),
    mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: {
          visible: false,
        },
      },
    });

  Composite.add(world, mouseConstraint);

  render.mouse = mouse;

  Render.lookAt(render, {
    min: { x: 0, y: 0 },
    max: { x: 800, y: 600 },
  });

  var allBodies = Composite.allBodies(world);

  for (var i = 0; i < allBodies.length; i += 1) {
    allBodies[i].plugin.wrap = {
      min: { x: render.bounds.min.x - 100, y: render.bounds.min.y },
      max: { x: render.bounds.max.x + 100, y: render.bounds.max.y },
    };
  }

  return {
    engine: engine,
    runner: runner,
    render: render,
    canvas: render.canvas,
    stop: function () {
      Matter.Render.stop(render);
      Matter.Runner.stop(runner);
    },
  };
};

Example.ballPool.title = 'Ball Pool';
Example.ballPool.for = '>=0.14.2';

if (typeof module !== 'undefined') {
  module.exports = Example.ballPool;
}
