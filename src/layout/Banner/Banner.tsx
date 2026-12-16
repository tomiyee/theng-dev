import { useCallback, useEffect, useRef } from 'react';
import Vector2D from './Vector2D.js';
import Boid, { FLOCK_RADIUS } from './Boid.js';
import { Button, Stack, Typography, styled, useTheme } from '@mui/material';
import Pdf from '../../assets/tommy-heng-resume.pdf';

/** In units of boids per square CSS pixel */
const AVERAGE_DENSITY = 2 / (100 * 100);
/** Neighbour search is near-linear, but keep huge screens bounded. */
const MAX_BOIDS = 400;
const RESIZE_DEBOUNCE_MS = 150;

const targetBoidCount = (width: number, height: number) =>
  Math.min(MAX_BOIDS, Math.round(width * height * AVERAGE_DENSITY));

const createBoid = (width: number, height: number) =>
  new Boid(Math.random() * width, Math.random() * height);

/**
 * Buckets boids into FLOCK_RADIUS-sized cells so each boid only checks the
 * 3x3 block of cells around it instead of every other boid.
 */
const buildGrid = (boids: Boid[], cols: number, rows: number) => {
  const grid: Boid[][] = Array.from({ length: cols * rows }, () => []);
  for (const boid of boids) {
    const cx = Math.min(
      cols - 1,
      Math.max(0, Math.floor(boid.x / FLOCK_RADIUS)),
    );
    const cy = Math.min(
      rows - 1,
      Math.max(0, Math.floor(boid.y / FLOCK_RADIUS)),
    );
    grid[cy * cols + cx].push(boid);
  }
  return grid;
};

const neighbourCandidates = (
  grid: Boid[][],
  cols: number,
  rows: number,
  boid: Boid,
) => {
  const cx = Math.min(cols - 1, Math.max(0, Math.floor(boid.x / FLOCK_RADIUS)));
  const cy = Math.min(rows - 1, Math.max(0, Math.floor(boid.y / FLOCK_RADIUS)));
  const result: Boid[] = [];
  for (let dy = -1; dy <= 1; dy++) {
    const y = cy + dy;
    if (y < 0 || y >= rows) continue;
    for (let dx = -1; dx <= 1; dx++) {
      const x = cx + dx;
      if (x < 0 || x >= cols) continue;
      result.push(...grid[y * cols + x]);
    }
  }
  return result;
};

/**
 * The interactive banner on the home page of the portfolio. It has the flocking simulator.
 */
const Banner: React.FC = () => {
  const mousePos = useRef<Vector2D | undefined>(undefined);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { banner } = useTheme().palette;
  const colors = useRef(banner);
  /** Repaints the current frame; set once the canvas is ready. */
  const redraw = useRef<() => void>(() => undefined);

  // Follow colour-mode changes without restarting the simulation.
  useEffect(() => {
    colors.current = banner;
    redraw.current();
  }, [banner]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas === null) return undefined;
    const ctx = canvas.getContext('2d');
    if (ctx === null) return undefined;

    let width = 0;
    let height = 0;
    let cols = 1;
    let rows = 1;
    let gradient: CanvasGradient | undefined;
    let gradientFor: typeof colors.current | undefined;
    const boids: Boid[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.max(1, Math.ceil(width / FLOCK_RADIUS));
      rows = Math.max(1, Math.ceil(height / FLOCK_RADIUS));
      gradientFor = undefined;

      const target = targetBoidCount(width, height);
      while (boids.length < target) boids.push(createBoid(width, height));
      boids.length = target;
      boids.forEach((boid) => boid.wrapInto(width, height));
    };

    const draw = () => {
      const palette = colors.current;
      if (gradient === undefined || gradientFor !== palette) {
        gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, palette.top);
        gradient.addColorStop(0.5, palette.bottom);
        gradientFor = palette;
      }
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      boids.forEach((boid) => boid.draw(ctx, mousePos.current, palette.boid));
    };
    redraw.current = draw;

    const step = () => {
      const grid = buildGrid(boids, cols, rows);
      boids.forEach((boid) =>
        boid.update(
          neighbourCandidates(grid, cols, rows, boid),
          mousePos.current,
          width,
          height,
        ),
      );
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId: number | undefined;
    let inView = true;

    const loop = () => {
      step();
      draw();
      frameId = window.requestAnimationFrame(loop);
    };
    const stop = () => {
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
      frameId = undefined;
    };
    /** Animate only when visible and motion is allowed; otherwise hold a still frame. */
    const sync = () => {
      const shouldRun = inView && !document.hidden && !reducedMotion.matches;
      if (shouldRun && frameId === undefined) {
        frameId = window.requestAnimationFrame(loop);
      } else if (!shouldRun) {
        stop();
        draw();
      }
    };

    resize();
    // Settle the random start into flocks so the static frame looks natural.
    if (reducedMotion.matches) for (let i = 0; i < 60; i++) step();
    draw();
    sync();

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        draw();
      }, RESIZE_DEBOUNCE_MS);
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', sync);
    reducedMotion.addEventListener('change', sync);

    return () => {
      redraw.current = () => undefined;
      stop();
      clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', sync);
      reducedMotion.removeEventListener('change', sync);
    };
  }, []);

  const updatePointerPos: React.PointerEventHandler = useCallback((e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect === undefined) return;
    if (mousePos.current === undefined) mousePos.current = new Vector2D(0, 0);
    mousePos.current.x = e.clientX - rect.left;
    mousePos.current.y = e.clientY - rect.top;
  }, []);

  const clearPointerPos = useCallback(() => {
    mousePos.current = undefined;
  }, []);

  return (
    <BannerSection id="banner">
      <Canvas
        ref={canvasRef}
        onPointerEnter={updatePointerPos}
        onPointerDown={updatePointerPos}
        onPointerMove={updatePointerPos}
        onPointerLeave={clearPointerPos}
        onPointerUp={(e) => {
          if (e.pointerType !== 'mouse') clearPointerPos();
        }}
        onPointerCancel={clearPointerPos}
      />
      <BannerText />
    </BannerSection>
  );
};
export default Banner;

const BannerText = () => {
  return (
    <Stack
      alignItems="center"
      spacing={3}
      px={2}
      sx={{ zIndex: 1, pointerEvents: 'none' }}
    >
      <BannerTitle />
      <Typography
        variant="h5"
        component="p"
        textAlign="center"
        sx={{ opacity: 0.9, fontSize: { xs: '1.1rem', md: '1.5rem' } }}
      >
        Frontend Engineer with a UX focus · Building research tools at Citadel
      </Typography>
      <Stack direction="row" spacing={2} sx={{ pointerEvents: 'auto' }}>
        <Button
          href="/#projects"
          variant="contained"
          color="secondary"
          size="large"
          sx={{ borderRadius: '999px', textTransform: 'none', px: 3 }}
        >
          View my work
        </Button>
        <Button
          href={Pdf}
          target="_blank"
          rel="noopener noreferrer"
          variant="outlined"
          color="inherit"
          size="large"
          sx={{ borderRadius: '999px', textTransform: 'none', px: 3 }}
        >
          Resume
        </Button>
      </Stack>
    </Stack>
  );
};

const BannerTitle = () => {
  return (
    <Typography
      variant="h1"
      textAlign="center"
      sx={{
        fontWeight: 'bold',
        letterSpacing: '0.3rem',
      }}
    >
      Hey, I&apos;m{' '}
      <Typography variant="h1" component="span" color="secondary.main">
        Tommy Heng
      </Typography>
    </Typography>
  );
};

const Canvas = styled('canvas')({
  position: 'absolute',
  zIndex: 0,
  width: '100%',
  height: '100%',
  top: 0,
  left: 0,
});

const BannerSection = styled('div')(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  height: 'calc(100vh)',
  margin: 0,
  padding: 0,
  backgroundColor: theme.palette.background.default,
  color: theme.palette.text.primary,
}));
