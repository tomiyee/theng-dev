import { useCallback, useEffect, useRef, useState } from 'react';
import Vector2D from './Vector2D.js';
import Boid from './Boid.js';
import { Button, Stack, Typography, styled } from '@mui/material';
import Pdf from '../../assets/tommy-heng-resume.pdf';

/**
 * The interactive banner on the home page of the portfolio. It has the flocking simulator.
 */
const Banner: React.FC = () => {
  const mousePos = useRef<Vector2D | undefined>(undefined);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Fall back to a typical desktop size when prerendering (no window on the server)
  const width = typeof window === 'undefined' ? 1280 : window.innerWidth;
  const height = typeof window === 'undefined' ? 800 : window.innerHeight;
  /** In units of boids per square pixel */
  const averageDensity = 2 / (100 * 100);
  const numBoids = width * height * averageDensity;
  const totalBoids = [];
  for (let i = 0; i < numBoids; i++) {
    totalBoids.push(
      new Boid(Math.random() * width, Math.random() * height, canvasRef),
    );
  }
  const [boids] = useState<Boid[]>(totalBoids);

  useEffect(() => {
    if (canvasRef.current === null) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvasRef.current.getContext('2d') as CanvasRenderingContext2D;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let stopAnimation = false;
    const update = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const gradient = ctx.createLinearGradient(0, 0, 0, window.innerHeight);
      gradient.addColorStop(0, 'hsl(204, 98%, 20%)');
      gradient.addColorStop(0.5, 'hsl(233, 21%, 25%)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      boids.forEach((boid) => {
        boid.update(boids, mousePos);
        boid.draw(canvas, ctx, mousePos);
      });
      if (stopAnimation) return;
      window.requestAnimationFrame(update);
    };
    window.requestAnimationFrame(update);
    return () => {
      stopAnimation = true;
    };
  }, [boids]);

  const updateMousePos: React.MouseEventHandler = useCallback((e) => {
    if (mousePos.current === undefined) mousePos.current = new Vector2D(0, 0);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect === undefined) return;
    mousePos.current.x = e.clientX - rect.left;
    mousePos.current.y = e.clientY - rect.top;
  }, []);

  return (
    <BannerSection id="banner">
      <Canvas
        ref={canvasRef}
        width="100%"
        height="100%"
        onMouseEnter={updateMousePos}
        onMouseLeave={() => (mousePos.current = undefined)}
        onMouseMove={updateMousePos}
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
      <Typography variant="h1" component="span" color="secondary.light">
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
  backgroundColor: theme.palette.primary.main,
  color: 'white',
}));
