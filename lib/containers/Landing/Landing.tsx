import {
  AccountBalanceWallet,
  AddCircleOutlined,
  ArrowDownward,
  ArrowUpward,
  Balance,
  Category,
  Flag,
  ImportExport,
  Insights,
  Palette,
  Receipt,
  Savings,
  TrackChanges,
} from '@mui/icons-material';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
  alpha,
  useTheme,
} from '@mui/material';
import Link from 'next/link';
import type { ReactNode } from 'react';

import CodeBlock from '@/lib/components/CodeBlock/CodeBlock';
import PublicLayout from '@/lib/components/PublicLayout/PublicLayout';

type SectionProps = {
  id: string;
  title: string;
  lead?: string;
  children: ReactNode;
};

const Section = ({ id, title, lead, children }: SectionProps) => {
  return (
    <Box
      component="section"
      id={id}
      sx={{ py: { xs: 5, md: 8 }, scrollMarginTop: '80px' }}
    >
      <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 1 }}>
        {title}
      </Typography>
      {lead && (
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ maxWidth: 720, mb: 4 }}
        >
          {lead}
        </Typography>
      )}
      {children}
    </Box>
  );
};

const features = [
  {
    icon: <Receipt />,
    title: 'Records',
    description:
      'Track income, expenses, and transfers with powerful search and filtering.',
  },
  {
    icon: <Category />,
    title: 'Categories',
    description:
      'Organize transactions with customizable icons, colors, and categories.',
  },
  {
    icon: <AccountBalanceWallet />,
    title: 'Budgets',
    description:
      'Set monthly spending limits and monitor progress by category.',
  },
  {
    icon: <TrackChanges />,
    title: 'Analytics',
    description:
      'Understand spending patterns through trends, heatmaps, and comparisons.',
  },
  {
    icon: <Savings />,
    title: 'Savings goals',
    description: 'Set financial targets and track contributions over time.',
  },
  {
    icon: <ImportExport />,
    title: 'Import & export',
    description:
      'Import transaction history from CSV and export your records whenever needed.',
  },
];

const howItWorks = [
  {
    icon: <AddCircleOutlined />,
    title: 'Track your money',
    description:
      'Record income, expenses, and transfers. Organize transactions into categories and keep your financial activity in one place.',
  },
  {
    icon: <Insights />,
    title: 'Understand your finances',
    description:
      'Explore spending patterns, monitor budgets, and see where your money goes through clear summaries and analytics.',
  },
  {
    icon: <Flag />,
    title: 'Reach your goals',
    description:
      'Set savings targets, track your progress, and make more informed decisions about your money.',
  },
];

const mcpToolGroups = [
  {
    group: 'Records',
    tools: [
      'search_records',
      'get_record_details',
      'create_spending_record',
      'update_spending_record',
      'delete_spending_record',
    ],
  },
  {
    group: 'Summary',
    tools: ['get_financial_summary'],
  },
  {
    group: 'Categories',
    tools: [
      'list_categories',
      'create_category',
      'update_category',
      'delete_category',
    ],
  },
  {
    group: 'Budgets',
    tools: [
      'list_budgets',
      'get_budget_progress',
      'create_budget',
      'update_budget',
      'delete_budget',
    ],
  },
  {
    group: 'Goals',
    tools: [
      'list_goals',
      'get_goal_details',
      'create_goal',
      'update_goal',
      'delete_goal',
      'add_goal_progress',
    ],
  },
];

const mcpClientConfig = `{
  "mcpServers": {
    "spendwise": {
      "command": "/path/to/spendwise-mcp",
      "env": {
        "SPENDWISE_BACKEND_BASE_URL": "http://localhost:8090/api/v1"
      }
    }
  }
}`;

const backendCommand = `# API server — http://localhost:8090/api/v1
cd spendwise-be
cp .env.example .env
make dev`;

const frontendCommand = `# Dashboard — http://localhost:5173
cd spendwise-fe
cp .env.example .env   # set API_URL and NEXT_PUBLIC_API_URL
pnpm install
pnpm dev`;

const mcpCommand = `# MCP server (optional) — stdio, spawned by your MCP client
cd spendwise-mcp
go run .`;

const Landing = () => {
  const theme = useTheme();
  const metrics = [
    {
      label: 'Income',
      value: '₹84,500',
      color: theme.palette.success.main,
      icon: <ArrowUpward fontSize="large" />,
    },
    {
      label: 'Expenses',
      value: '₹52,800',
      color: theme.palette.error.main,
      icon: <ArrowDownward fontSize="large" />,
    },
    {
      label: 'Net',
      value: '+₹31,700',
      color: theme.palette.success.main,
      icon: <Savings fontSize="large" />,
    },
    {
      label: 'Balance',
      value: '₹2,48,900',
      color: theme.palette.primary.main,
      icon: <Balance fontSize="large" />,
    },
  ];

  return (
    <PublicLayout
      navItems={[
        { label: 'Features', href: '#features' },
        { label: 'How it works', href: '#how-it-works' },
        { label: 'MCP', href: '#mcp' },
        { label: 'Self-hosting', href: '#self-hosting' },
      ]}
      action={{ label: 'Read the docs', href: '/docs' }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
        <Grid
          container
          spacing={4}
          sx={{
            mb: { xs: 2, md: 4 },
            alignItems: 'center',
            pt: { xs: 4, md: 8 },
          }}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="caption"
              color="primary.main"
              sx={{
                display: 'block',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                mb: 2,
              }}
            >
              Self-hosted personal finance system
            </Typography>
            <Typography variant="h1" component="h1">
              Your money.
              <Box component="span" sx={{ color: 'primary.main' }}>
                {' '}
                Your data.
              </Box>
              <br />
              Your control.
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ maxWidth: 540, lineHeight: 1.8, pt: 1 }}
            >
              A personal finance platform you own and operate. Track spending,
              manage budgets, analyze your finances, and connect AI assistants —
              all backed by your own database.
            </Typography>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              sx={{ my: 3 }}
            >
              <Button href="#get-started" variant="contained" size="large">
                Get started
              </Button>
              <Button href="#how-it-works" variant="outlined" size="large">
                See how it works
              </Button>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              variant="outlined"
              sx={{ p: { xs: 2, md: 3 }, borderRadius: 2 }}
            >
              <Stack
                direction="row"
                sx={{
                  mb: 2,
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Monthly summary
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    A sample view of your finances
                  </Typography>
                </Box>
              </Stack>
              <Grid container spacing={2}>
                {metrics.map((metric) => (
                  <Grid key={metric.label} size={{ xs: 12, sm: 6 }}>
                    <Card
                      sx={{
                        borderLeft: `4px solid ${metric.color}`,
                        bgcolor: alpha(metric.color, 0.03),
                        height: '100%',
                        boxShadow: 'none',
                      }}
                    >
                      <CardContent
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.5,
                          p: 1.5,
                          '&:last-child': { pb: 1.5 },
                        }}
                      >
                        <Box
                          sx={{
                            color: metric.color,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 40,
                            height: 40,
                            borderRadius: 1.5,
                            bgcolor: alpha(metric.color, 0.1),
                            flexShrink: 0,
                          }}
                        >
                          {metric.icon}
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontWeight: 700 }}
                          >
                            {metric.label}
                          </Typography>
                          <Typography
                            variant="h6"
                            sx={{
                              color: metric.color,
                              fontWeight: 700,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {metric.value}
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Grid>
        </Grid>

        <Divider />

        <Section
          id="why"
          title="Why self-host a personal finance system?"
          lead="Most personal finance apps ask you to hand over your history and trust that it stays yours. SpendWise inverts that: the software runs on your infrastructure and the data never leaves the database you configured."
        >
          <Grid container spacing={3}>
            {[
              [
                'Your database, your backups',
                'The backend reads and writes only the database you point it at. There is no hosted service in the loop and no vendor account holding your records.',
              ],
              [
                'Portable by default',
                'Import existing history from CSV, or JSON through the API, and export everything back to CSV at any time — from the sidebar or the export endpoint.',
              ],
              [
                'Small, inspectable components',
                'A Next.js dashboard, a Go API, and a Go MCP server. Run all three on one machine, deploy them separately, or point them at different infrastructure.',
              ],
            ].map(([title, description]) => (
              <Grid key={title} size={{ xs: 12, md: 4 }}>
                <Paper variant="outlined" sx={{ p: 3, height: '100%' }}>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 600, mb: 1 }}
                  >
                    {title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Section>

        <Section
          id="features"
          title="What SpendWise does"
          lead="Every feature below is part of the current application — no add-ons, no paid tiers."
        >
          <Grid container spacing={3}>
            {features.map((feature) => (
              <Grid key={feature.title} size={{ xs: 12, md: 6 }}>
                <Paper variant="outlined" sx={{ p: 3, height: '100%' }}>
                  <Box
                    sx={{
                      color: 'primary.main',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 40,
                      height: 40,
                      borderRadius: 1.5,
                      bgcolor: (t) => alpha(t.palette.primary.main, 0.1),
                      mb: 1.5,
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 600, mb: 0.75 }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Section>

        <Section
          id="how-it-works"
          title="Take control of your finances"
          lead="From tracking everyday spending to reaching long-term savings goals, SpendWise helps you make sense of your money."
        >
          <Grid container spacing={3}>
            {howItWorks.map((step, index) => (
              <Grid key={step.title} size={{ xs: 12, md: 4 }}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 3,
                    height: '100%',
                    borderRadius: 2,
                  }}
                >
                  <Stack spacing={2}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Typography
                        variant="h4"
                        color="text.disabled"
                        sx={{ fontWeight: 700 }}
                      >
                        {index + 1}.
                      </Typography>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 44,
                          height: 44,
                          borderRadius: 2,
                          color: 'primary.main',
                          bgcolor: (t) => alpha(t.palette.primary.main, 0.1),
                        }}
                      >
                        {step.icon}
                      </Box>
                    </Box>

                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                        {step.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        lineHeight={1.8}
                      >
                        {step.description}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Section>

        <Section
          id="mcp"
          title="How AI assistants interact with SpendWise"
          lead="SpendWise ships a Model Context Protocol server, so a compatible client — Claude Desktop, Cursor, or any MCP-capable assistant — works with your finances through the same REST API, validation, and summaries the dashboard uses. Assistants are clients of the system, not a separate AI layer."
        >
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Stack spacing={2}>
                <Paper variant="outlined" sx={{ p: 2.5 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, mb: 1 }}
                  >
                    21 tools, grouped by capability
                  </Typography>
                  <Stack spacing={1.25}>
                    {mcpToolGroups.map((group) => (
                      <Box key={group.group}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ fontWeight: 700, textTransform: 'uppercase' }}
                        >
                          {group.group}
                        </Typography>
                        <Stack
                          direction="row"
                          useFlexGap
                          spacing={1}
                          sx={{ mt: 0.5, flexWrap: 'wrap' }}
                        >
                          {group.tools.map((tool) => (
                            <Chip
                              key={tool}
                              label={tool}
                              size="small"
                              variant="outlined"
                              sx={{
                                fontFamily:
                                  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                              }}
                            />
                          ))}
                        </Stack>
                      </Box>
                    ))}
                  </Stack>
                </Paper>
                <Paper variant="outlined" sx={{ p: 2.5 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, mb: 0.5 }}
                  >
                    What that looks like
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Ask “how much did I spend on groceries last month?” and the
                    client calls <b>search_records</b> with a date range and
                    category filter, then <b>get_financial_summary</b> for the
                    totals. Ask it to “log yesterday’s salary” and it creates a
                    record with <b>create_spending_record</b>. Budgets and
                    savings goals are read and updated the same way, including
                    <b> add_goal_progress</b> for contributions.
                  </Typography>
                </Paper>
                <Paper variant="outlined" sx={{ p: 2.5 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, mb: 1 }}
                  >
                    Connect any MCP client
                  </Typography>
                  <CodeBlock>{mcpClientConfig}</CodeBlock>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ mt: 1, display: 'block' }}
                  >
                    The server runs as a local subprocess over stdio — there is
                    no extra network service to expose. As with any assistant
                    integration, messages you share with the model are processed
                    by your AI provider under its own terms; SpendWise itself
                    only talks to the backend URL you configure.
                  </Typography>
                </Paper>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Stack spacing={2}>
                <Paper variant="outlined" sx={{ p: 2.5, height: '100%' }}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, mb: 1 }}
                  >
                    Direct, not scraped
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1.5 }}
                  >
                    Tool calls go straight from your client to your own API. The
                    MCP server stores nothing: every call is an HTTP request
                    against your SpendWise backend, so permissions, validation,
                    and summaries stay consistent with the dashboard.
                  </Typography>
                  <Divider sx={{ my: 1.5 }} />
                  <Typography variant="body2" color="text.secondary">
                    Each invocation carries client, actor, and request-ID
                    headers, so activity through an assistant is attributable in
                    backend logs.
                  </Typography>
                </Paper>
                <Button
                  component={Link}
                  href="/docs#mcp"
                  variant="outlined"
                  fullWidth
                >
                  MCP setup &amp; full tool reference
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Section>

        <Section
          id="self-hosting"
          title="Self-hosting and data ownership"
          lead="SpendWise is meant to be deployed by you — on a laptop, a homelab, a VPS, or behind your own reverse proxy."
        >
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Stack spacing={2}>
                <Paper variant="outlined" sx={{ p: 2.5 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, mb: 1 }}
                  >
                    Choose your database
                  </Typography>
                  <Stack spacing={1}>
                    {[
                      [
                        'SQLite (default)',
                        'Zero-setup file database (records.db) with WAL journaling and foreign keys — ideal for local and single-user use.',
                      ],
                      [
                        'Postgres',
                        'Set DB_TYPE=postgres and DB_URL for a hosted, backed-up deployment.',
                      ],
                      [
                        'MySQL',
                        'Set DB_TYPE=mysql and DB_URL to run against MySQL instead.',
                      ],
                    ].map(([label, description]) => (
                      <Box key={label}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {label}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {description}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Paper>
                <Paper variant="outlined" sx={{ p: 2.5 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, mb: 0.5 }}
                  >
                    You own the operational side too
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    There is no built-in authentication yet. Keep a deployment
                    on localhost or a private network; if you expose it
                    publicly, authentication, TLS, database backups, and server
                    hardening are on you — exactly as they would be for any
                    service you run yourself.
                  </Typography>
                </Paper>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper
                variant="outlined"
                sx={{
                  p: 3,
                  bgcolor: (t) => alpha(t.palette.primary.main, 0.04),
                  height: '100%',
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
                  What “yours” means here
                </Typography>
                <Stack spacing={1.25}>
                  {[
                    'The backend touches only the database you configure — no third-party storage.',
                    'The dashboard talks only to the backend URL you set in its environment.',
                    'The MCP server talks only to the backend URL you set — no hosted bridge.',
                    'CSV export means your full history is always one request away.',
                    'Each component can be stopped, replaced, or upgraded independently.',
                  ].map((line) => (
                    <Stack key={line} direction="row" spacing={1.5}>
                      <Box
                        component="span"
                        sx={{
                          color: 'primary.main',
                          fontWeight: 700,
                          lineHeight: 1.6,
                        }}
                      >
                        ✓
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        {line}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </Section>

        <Section
          id="get-started"
          title="Get started"
          lead="Three terminals, three components. Full environment, database, and Docker instructions live in the documentation."
        >
          <Grid container spacing={3}>
            {[
              ['1. Backend', backendCommand],
              ['2. Dashboard', frontendCommand],
              ['3. MCP server (optional)', mcpCommand],
            ].map(([label, command]) => (
              <Grid key={label} size={{ xs: 12, md: 4 }}>
                <Stack spacing={1.5}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {label}
                  </Typography>
                  <CodeBlock>{command}</CodeBlock>
                </Stack>
              </Grid>
            ))}
          </Grid>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ mt: 4, alignItems: { sm: 'center' } }}
          >
            <Button
              component={Link}
              href="/docs"
              variant="contained"
              size="large"
            >
              Read the documentation
            </Button>
            <Typography variant="body2" color="text.secondary">
              Installation · environment reference · Docker · databases · MCP ·
              backup &amp; restore
            </Typography>
          </Stack>
        </Section>
      </Container>
    </PublicLayout>
  );
};

export default Landing;
