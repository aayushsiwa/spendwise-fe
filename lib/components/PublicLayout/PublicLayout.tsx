import { Box, Button, Container, Typography } from '@mui/material';
import Link from 'next/link';
import type { ReactNode } from 'react';

import ThemeToggle from '@/lib/components/ThemeToggle/ThemeToggle';

export type PublicNavItem = {
  label: string;
  href: string;
};

type PublicLayoutProps = {
  children: ReactNode;
  navItems?: PublicNavItem[];
  action?: PublicNavItem;
};

const footerLinks: PublicNavItem[] = [
  { label: 'Documentation', href: '/docs' },
  { label: 'Dashboard', href: '/dashboard' },
];

const PublicLayout = ({
  children,
  navItems = [],
  action,
}: PublicLayoutProps) => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: (theme) => theme.zIndex.appBar,
          bgcolor: 'background.default',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container
          maxWidth="lg"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            py: 1.5,
            flexWrap: 'wrap',
          }}
        >
          <Typography
            component={Link}
            href="/"
            sx={{
              fontWeight: 800,
              letterSpacing: 0.5,
              color: 'text.primary',
              textDecoration: 'none',
              mr: 1,
            }}
          >
            SPENDWISE
          </Typography>

          <Box
            sx={{
              flexGrow: 1,
              display: { xs: 'none', md: 'flex' },
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 0.5,
            }}
          >
            {navItems.map((item) => (
              <Button
                key={`${item.label}-${item.href}`}
                href={item.href}
                color="inherit"
                size="small"
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {action && (
            <Button
              component={Link}
              href={action.href}
              variant="outlined"
              size="small"
            >
              {action.label}
            </Button>
          )}

          <ThemeToggle />
        </Container>
      </Box>

      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>

      <Box
        component="footer"
        sx={{ borderTop: '1px solid', borderColor: 'divider' }}
      >
        <Container
          maxWidth="lg"
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
            py: 3,
          }}
        >
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              SpendWise
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Your financial data should stay with you.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            {footerLinks.map((item) => (
              <Typography
                key={item.href}
                component={Link}
                href={item.href}
                variant="body2"
                color="text.secondary"
                sx={{
                  textDecoration: 'none',
                  '&:hover': { color: 'text.primary' },
                }}
              >
                {item.label}
              </Typography>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default PublicLayout;
