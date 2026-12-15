import {
  Box,
  BoxProps,
  Stack,
  StackProps,
  Typography,
  alpha,
  styled,
} from '@mui/material';
import { PropsWithChildren } from 'react';

interface HomePageSectionProps {
  title: string;
  /** Small uppercase label rendered above the title */
  eyebrow?: string;
  subtitle?: string;
  stackProps?: StackProps;
  id?: string;
  componentProps?: BoxProps;
  /** Renders with light font */
  light?: boolean;
}

const HomePageSection: React.FC<PropsWithChildren<HomePageSectionProps>> = ({
  children,
  title,
  eyebrow,
  subtitle,
  id,
  light,
  stackProps,
  componentProps,
}) => {
  return (
    <Box width="100%" id={id} pt={{ xs: 2, md: 4 }} {...componentProps}>
      <Stack
        component="section"
        alignItems="center"
        maxWidth="lg"
        px={{ xs: 2.5, sm: 4, md: 6 }}
        py={{ xs: 6, md: 10 }}
        m="auto"
        {...stackProps}
      >
        {eyebrow && (
          <Typography
            variant="overline"
            color="secondary.light"
            fontWeight={700}
            letterSpacing="0.2em"
            mb={1}
          >
            {eyebrow}
          </Typography>
        )}
        <Typography
          variant="h2"
          textTransform={'uppercase'}
          textAlign="center"
          mb="2.5rem"
          fontSize={{ xs: '2rem', md: '2.6rem' }}
          color={light ? 'white' : undefined}
        >
          <StyledSectionHeader>{title}</StyledSectionHeader>
        </Typography>
        {subtitle && (
          <Typography
            variant="body1"
            pb={{ xs: '2rem', md: '3rem' }}
            maxWidth="40rem"
            textAlign="center"
            fontSize={{ xs: '1rem', md: '1.15rem' }}
            sx={(theme) => ({
              color: light
                ? alpha(theme.palette.common.white, 0.75)
                : 'inherit',
            })}
          >
            {subtitle}
          </Typography>
        )}
        {children}
      </Stack>
    </Box>
  );
};

export default HomePageSection;

const StyledSectionHeader = styled('span')(({ theme }) => ({
  position: 'relative',
  '&::after': {
    position: 'absolute',
    content: "''",
    width: '3rem',
    height: '5px',
    borderRadius: '5px',
    top: 'calc(100% + 0.75rem)',
    left: '50%',
    transform: 'translateX(-50%)',
    background: theme.palette.secondary.main,
  },
}));
