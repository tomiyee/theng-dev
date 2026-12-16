import React, { useEffect, useState } from 'react';
import './Navbar.css';
import {
  AppBar,
  Box,
  Button,
  Drawer,
  IconButton,
  Link,
  List,
  ListItem,
  ListItemText,
  Toolbar,
  Typography,
  styled,
  useScrollTrigger,
  useTheme,
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import useWindowSize from '../../hooks/useWindowSize';
import useIsMobile from '../../hooks/useIsMobile';
import { Menu } from '@mui/icons-material';

const homeLink = ['/#banner', 'Home'] as const;
const navbarLinks = [
  ['/#about', 'About'],
  ['/#experience', 'Experience'],
  ['/#projects', 'Projects'],
  ['/projects', 'All Projects'],
] as const;

/**
 *
 * Specifications
 * --------------
 * - When on mobile, shows a hamburger menu button that opens a dropdown
 */
const Navbar: React.FC = () => {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';
  const [, height] = useWindowSize();
  const isMobile = useIsMobile();
  // Transparent over the banner, solid once scrolled past 30% of it.
  const scrolled = useScrollTrigger({
    disableHysteresis: true,
    threshold: height * 0.3,
  });
  const alpha = isHomePage && !scrolled ? 0 : 1;

  // After navigating to a hash (e.g. from /projects to /#about), scroll to it.
  useEffect(() => {
    if (location.hash) scrollToHash(location.hash);
    else if (typeof window !== 'undefined') window.scrollTo(0, 0);
  }, [location.pathname, location.hash, location.key]);

  /**
   * Client-side navigation: `/#section` links scroll smoothly to the section,
   * plain routes (e.g. `/projects`) navigate and start at the top.
   */
  const onSectionClick =
    (href: string) => (event: React.MouseEvent<HTMLElement>) => {
      event.preventDefault();
      setDrawerOpen(false);
      const hashIndex = href.indexOf('#');
      if (hashIndex < 0) {
        navigate(href);
        return;
      }
      const hash = href.slice(hashIndex);
      if (isHomePage && location.hash === hash) scrollToHash(hash);
      else navigate(href);
    };

  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeDrawer = () => setDrawerOpen(false);
  return (
    <Box flexGrow={1}>
      <AppBar
        sx={{ background: `rgba(50, 53, 77, ${alpha})` }}
        elevation={alpha}
      >
        <Toolbar
          sx={{
            alignItems: 'center',
            justifyContent: 'center',
            display: 'flex',
            gap: 4,
          }}
        >
          <Button href={homeLink[0]} onClick={onSectionClick(homeLink[0])}>
            <NavbarTypography>{homeLink[1]}</NavbarTypography>
          </Button>

          {!isMobile &&
            navbarLinks.map(([href, label]) => (
              <Button href={href} key={label} onClick={onSectionClick(href)}>
                <NavbarTypography>{label}</NavbarTypography>
              </Button>
            ))}
          {!isMobile && (
            <Button
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              color="secondary"
              sx={{
                borderRadius: '999px',
                border: 2,
                borderColor: 'secondary.light',
                px: 2.5,
                '&:hover': { border: 2, borderColor: 'common.white' },
              }}
            >
              <NavbarTypography>Resume</NavbarTypography>
            </Button>
          )}
          {isMobile && (
            <>
              <Box flex={1} />
              <IconButton
                aria-label="Open menu"
                onClick={() => setDrawerOpen((old) => !old)}
              >
                <Typography color="white">
                  <Menu />
                </Typography>
              </IconButton>
            </>
          )}
        </Toolbar>
      </AppBar>
      <Drawer anchor="top" open={isMobile && drawerOpen} onClose={closeDrawer}>
        <List sx={{ background: theme.palette.primary.main }}>
          {[homeLink, ...navbarLinks].map(([href, label]) => (
            <Link href={href} onClick={onSectionClick(href)} key={label}>
              <ListItem>
                <ListItemText primaryTypographyProps={{ color: 'white' }}>
                  {label}
                </ListItemText>
              </ListItem>
            </Link>
          ))}
          <Link href="/resume.pdf" target="_blank" onClick={closeDrawer}>
            <ListItem>
              <ListItemText primaryTypographyProps={{ color: 'white' }}>
                Resume
              </ListItemText>
            </ListItem>
          </Link>
        </List>
      </Drawer>
    </Box>
  );
};

export default Navbar;

/** Smoothly scrolls to the element with the given `#id`, if it exists. */
const scrollToHash = (hash: string) => {
  const target = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!target) return;
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
};

const NavbarTypography = styled(Typography)({
  color: 'white',
  textTransform: 'uppercase',
  fontWeight: 'bold',
});
