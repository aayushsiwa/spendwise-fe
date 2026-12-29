import {
  Box,
  Container,
  List,
  ListItem,
  ListItemText,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  alpha,
} from '@mui/material';
import type { ReactNode } from 'react';

import CodeBlock from '@/lib/components/CodeBlock/CodeBlock';
import PublicLayout from '@/lib/components/PublicLayout/PublicLayout';

type DocSectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

type TableSpec = {
  head: string[];
  rows: string[][];
};

const InlineCode = ({ children }: { children: ReactNode }) => {
  return (
    <Box
      component="code"
      sx={{
        fontFamily:
          'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
        fontSize: '0.85em',
        bgcolor: (theme) => alpha(theme.palette.text.primary, 0.06),
        borderRadius: 0.5,
        px: 0.5,
        py: 0.25,
      }}
    >
      {children}
    </Box>
  );
};

const DocSection = ({ id, title, children }: DocSectionProps) => {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        py: { xs: 4, md: 5 },
        scrollMarginTop: '80px',
        borderTop: '1px solid',
        borderColor: 'divider',
        '&:first-of-type': { borderTop: 'none' },
      }}
    >
      <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
};

const DocText = ({ children, sx }: { children: ReactNode; sx?: object }) => {
  return (
    <Typography
      variant="body2"
      color="text.secondary"
      sx={{ lineHeight: 1.7, mb: 1.5, ...sx }}
    >
      {children}
    </Typography>
  );
};

const DataTable = ({ head, rows }: TableSpec) => {
  return (
    <TableContainer component={Paper} variant="outlined" sx={{ mb: 2 }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            {head.map((label) => (
              <TableCell key={label} sx={{ fontWeight: 700 }}>
                {label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row[0]}>
              {row.map((cell, index) => (
                <TableCell
                  key={`${row[0]}-${index}`}
                  sx={
                    index === 0
                      ? { fontFamily: 'monospace', whiteSpace: 'nowrap' }
                      : undefined
                  }
                >
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

const Note = ({
  tone = 'info',
  children,
}: {
  tone?: 'info' | 'warning';
  children: ReactNode;
}) => {
  const color = tone === 'warning' ? 'warning.main' : 'primary.main';
  return (
    <Paper
      variant="outlined"
      sx={{
        borderLeft: `4px solid`,
        borderLeftColor: color,
        p: 2,
        mb: 2,
        bgcolor: (theme) => alpha(theme.palette.text.primary, 0.02),
      }}
    >
      <Typography variant="body2" color="text.secondary">
        {children}
      </Typography>
    </Paper>
  );
};

const architecture = `Browser
  ↓
spendwise-fe  ──→  spendwise-be  ──→  SQLite / Postgres / MySQL
                        ↑
AI assistant ──→ spendwise-mcp`;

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

const opencodeConfig = `{
  "mcp": {
    "servers": {
      "spendwise": {
        "type": "local",
        "command": ["/path/to/spendwise-mcp"],
        "environment": {
          "SPENDWISE_BACKEND_BASE_URL": "http://localhost:8090/api/v1"
        }
      }
    }
  }
}`;

const mcpToolGroups: { group: string; rows: string[][] }[] = [
  {
    group: 'Records',
    rows: [
      [
        'search_records',
        'Search records by date range, category, type, amount bounds, or text; group by category or month; paginate (limit defaults to 25, max 100).',
      ],
      ['get_record_details', 'Retrieve a single record by ID.'],
      [
        'create_spending_record',
        'Create an income, expense, or transfer (date, category, amount, record_type required; description, note, idempotency_key optional).',
      ],
      ['update_spending_record', 'Partially update a record by ID.'],
      ['delete_spending_record', 'Delete a record by ID.'],
    ],
  },
  {
    group: 'Summary',
    rows: [
      [
        'get_financial_summary',
        'Income, expense, net, opening/closing balances, and category breakdown for a date range.',
      ],
    ],
  },
  {
    group: 'Categories',
    rows: [
      ['list_categories', 'List all categories with name, icon, and color.'],
      [
        'create_category',
        'Create a category (name required; icon and color optional).',
      ],
      ['update_category', 'Rename a category and change its icon or color.'],
      ['delete_category', 'Delete a category by ID.'],
    ],
  },
  {
    group: 'Budgets',
    rows: [
      ['list_budgets', 'Budgets for a month and year.'],
      [
        'get_budget_progress',
        'Spent amount and percentage consumed per category for a month.',
      ],
      [
        'create_budget',
        'Set a budget for a category, month, year, and amount.',
      ],
      ['update_budget', 'Change a budget amount.'],
      ['delete_budget', 'Delete a budget by ID.'],
    ],
  },
  {
    group: 'Goals',
    rows: [
      ['list_goals', 'List savings goals with status and progress.'],
      ['get_goal_details', 'Retrieve a single goal by ID.'],
      [
        'create_goal',
        'Create a goal (name and target_amount required; target date, status, monthly contribution, and more optional).',
      ],
      ['update_goal', 'Partially update a goal.'],
      ['delete_goal', 'Delete a goal by ID.'],
      ['add_goal_progress', 'Add a contribution toward a goal.'],
    ],
  },
];

const Docs = () => {
  return (
    <PublicLayout
      navItems={[
        { label: 'Self-hosting', href: '#self-hosting' },
        { label: 'Environment', href: '#environment' },
        { label: 'Database', href: '#database' },
        { label: 'Docker', href: '#docker' },
        { label: 'API', href: '#api' },
        { label: 'MCP', href: '#mcp' },
        { label: 'Backup', href: '#backup' },
      ]}
      action={{ label: 'Dashboard', href: '/dashboard' }}
    >
      <Container
        maxWidth="md"
        sx={{ px: { xs: 2, md: 3 }, py: { xs: 3, md: 6 } }}
      >
        <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
          SpendWise documentation
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 4, maxWidth: 720 }}
        >
          Installation, environment configuration, databases, Docker, the HTTP
          API, the MCP server, and backup — derived from the current codebase.
          Everything below runs without any hosted SpendWise service.
        </Typography>

        <DocSection id="overview" title="Overview">
          <DocText>
            SpendWise is a self-hostable personal finance system made of three
            independently deployable projects. The backend owns the data, the
            dashboard is the interface for people, and the MCP server is the
            interface for AI assistants — both work against the same REST API.
          </DocText>
          <Paper
            variant="outlined"
            sx={{
              p: 2.5,
              bgcolor: 'background.default',
              mb: 2,
              overflowX: 'auto',
            }}
          >
            <Box
              component="pre"
              sx={{
                m: 0,
                fontFamily:
                  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                fontSize: 13,
                lineHeight: 1.8,
              }}
            >
              {architecture}
            </Box>
          </Paper>
          <DataTable
            head={['Project', 'Role', 'Default address', 'Run with']}
            rows={[
              [
                'spendwise-fe',
                'Next.js (Pages Router) + Material UI dashboard',
                'http://localhost:5173',
                'pnpm dev',
              ],
              [
                'spendwise-be',
                'Go + Gin REST API (all routes under /api/v1) and database',
                'http://localhost:8090',
                'make dev',
              ],
              [
                'spendwise-mcp',
                'MCP server over stdio; adapts the REST API for assistant clients',
                'spawned by your MCP client',
                'go run .',
              ],
            ]}
          />
          <Note>
            The dashboard never calls the backend directly: the browser requests
            same-origin <InlineCode>/api/*</InlineCode> paths, and Next.js
            rewrites them to the <InlineCode>API_URL</InlineCode> you configure.
          </Note>
        </DocSection>

        <DocSection id="modes" title="Deployment modes">
          <DocText>
            One frontend environment variable decides what serves{' '}
            <InlineCode>/</InlineCode>. It is optional — with no marketing
            configuration at all, the application works exactly as before.
          </DocText>
          <DataTable
            head={['Mode', 'LANDING_VIEW', '/', 'Dashboard', 'Docs']}
            rows={[
              [
                'Self-hosted (default)',
                'unset or any value except true',
                'Dashboard',
                'also available at /dashboard',
                '/docs',
              ],
              [
                'Public / marketing',
                'true',
                'Landing page',
                'at /dashboard',
                '/docs',
              ],
            ]}
          />
          <DocText>
            In both modes every other route keeps working: application pages
            such as <InlineCode>/transactions</InlineCode>,{' '}
            <InlineCode>/analytics</InlineCode>,{' '}
            <InlineCode>/budgets</InlineCode>,{' '}
            <InlineCode>/categories</InlineCode>,{' '}
            <InlineCode>/upload/csv</InlineCode>, and the{' '}
            <InlineCode>/api/*</InlineCode> rewrites. The landing page itself
            makes no backend requests, so it renders even when the API is down.
          </DocText>
        </DocSection>

        <DocSection id="self-hosting" title="Self-hosting">
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Backend
          </Typography>
          <DocText>
            Prerequisites: Go 1.26+ (per <InlineCode>go.mod</InlineCode>). The{' '}
            <InlineCode>sqlite3</InlineCode> CLI is only needed for the
            migration targets; Air is optional for hot reload.
          </DocText>
          <CodeBlock>{`cd spendwise-be
cp .env.example .env
make dev`}</CodeBlock>
          <DocText sx={{ mt: 1.5 }}>
            The API listens on port <InlineCode>8090</InlineCode> (override with{' '}
            <InlineCode>PORT</InlineCode>) with every route under{' '}
            <InlineCode>/api/v1</InlineCode>. GORM AutoMigrate creates the
            schema on startup, so a fresh checkout needs no separate migration
            step. Verify with <InlineCode>make test</InlineCode> and{' '}
            <InlineCode>make check</InlineCode>.
          </DocText>

          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 1, mt: 3 }}
          >
            Dashboard
          </Typography>
          <DocText>
            Prerequisites: Node.js with pnpm, and a running backend.
          </DocText>
          <CodeBlock>{`cd spendwise-fe
cp .env.example .env
# API_URL=http://localhost:8090/api/v1        (backend base, includes /api/v1)
# NEXT_PUBLIC_API_URL=http://localhost:5173   (frontend origin)
pnpm install
pnpm dev`}</CodeBlock>
          <DocText sx={{ mt: 1.5 }}>
            The dev server runs on port <InlineCode>5173</InlineCode> with
            Turbopack. Production checks: <InlineCode>pnpm lint</InlineCode>,{' '}
            <InlineCode>pnpm type-check</InlineCode>,{' '}
            <InlineCode>pnpm build</InlineCode>.
          </DocText>

          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 1, mt: 3 }}
          >
            MCP server (optional)
          </Typography>
          <DocText>Prerequisites: a running backend, Go 1.26+.</DocText>
          <CodeBlock>{`cd spendwise-mcp
go build -o spendwise-mcp .   # or run directly: go run .`}</CodeBlock>
          <Note>
            The MCP server reads configuration from the process environment only
            — it does <b>not</b> load <InlineCode>.env</InlineCode>{' '}
            automatically. Pass variables through your MCP client configuration
            (see the MCP section below) or export them before launching.
          </Note>
        </DocSection>

        <DocSection id="environment" title="Environment variables">
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Backend — spendwise-be/.env
          </Typography>
          <DataTable
            head={['Variable', 'Default', 'Description']}
            rows={[
              ['PORT', '8090', 'HTTP port the server binds.'],
              ['GIN_MODE', 'release', 'Gin mode; empty falls back to release.'],
              ['DB_TYPE', 'sqlite', 'One of: sqlite, postgres, mysql.'],
              [
                'DB_URL',
                '(empty)',
                'Connection string for postgres/mysql; SQLite falls back to records.db.',
              ],
            ]}
          />
          <DocText>
            <InlineCode>.env</InlineCode> is loaded automatically; if it is
            missing, system environment variables are used and a warning is
            logged.
          </DocText>

          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 1, mt: 3 }}
          >
            Frontend — spendwise-fe/.env
          </Typography>
          <DataTable
            head={['Variable', 'Required', 'Description']}
            rows={[
              [
                'API_URL',
                'yes',
                'Backend base including /api/v1 (e.g. http://localhost:8090/api/v1). Used by Next.js rewrites and browser-opened /api links such as CSV export. The fallback in next.config.ts (localhost:3001) is stale — always set this.',
              ],
              [
                'NEXT_PUBLIC_API_URL',
                'yes',
                'Frontend origin used as the Axios base URL (e.g. http://localhost:5173). Do not point this at the backend or append /api/v1.',
              ],
              [
                'LANDING_VIEW',
                'no (default: dashboard at /)',
                'Set to true to serve the landing page at / (dashboard then lives at /dashboard). Any other value keeps the dashboard at /.',
              ],
              ['NODE_ENV', 'set by Next.js', 'Standard Next.js build mode.'],
            ]}
          />

          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 1, mt: 3 }}
          >
            MCP server — spendwise-mcp
          </Typography>
          <DataTable
            head={['Variable', 'Default', 'Description']}
            rows={[
              [
                'SPENDWISE_BACKEND_BASE_URL',
                'http://localhost:8090/api/v1',
                'SpendWise REST API base the tools call.',
              ],
              [
                'SPENDWISE_BACKEND_TOKEN',
                '(empty)',
                'Bearer token forwarded to the backend (the backend does not validate it yet).',
              ],
              [
                'SPENDWISE_ACTOR_ID',
                'mcp-local',
                'Actor identifier included in audit headers.',
              ],
              [
                'SPENDWISE_CLIENT_NAME',
                'spendwise-mcp',
                'Client name included in audit headers.',
              ],
              ['MCP_SERVER_NAME', 'SpendWise MCP', 'MCP server name.'],
              ['MCP_SERVER_VERSION', '0.1.0', 'MCP server version.'],
            ]}
          />
        </DocSection>

        <DocSection id="database" title="Database setup">
          <DocText>
            SQLite is the default and needs no setup: the backend opens{' '}
            <InlineCode>records.db</InlineCode> next to the binary with WAL
            journaling and foreign keys enabled. For anything hosted or shared,
            point <InlineCode>DB_TYPE</InlineCode> and{' '}
            <InlineCode>DB_URL</InlineCode> at Postgres or MySQL instead.
          </DocText>
          <List dense sx={{ mb: 2 }}>
            {[
              'Categories — names, icons, and colors.',
              'Records — dated income/expense/transfer entries with amount, running balance, category reference, and notes.',
              'Summary and summary_details — per-month aggregates rebuilt on every record change.',
              'Budgets — per category, month, and year.',
              'Goals — savings targets with status and progress (created by AutoMigrate).',
            ].map((item) => (
              <ListItem key={item} sx={{ py: 0.5 }}>
                <ListItemText
                  primary={item}
                  slotProps={{ primary: { variant: 'body2' } }}
                />
              </ListItem>
            ))}
          </List>
          <Note>
            The live schema is owned by GORM{' '}
            <InlineCode>AutoMigrate</InlineCode>, which runs when the server
            starts. The files under <InlineCode>sql/</InlineCode> are manual
            SQLite reset scripts: <InlineCode>init.sql</InlineCode> covers
            categories, records, summary, summary_details, and budgets.
          </Note>
          <Note tone="warning">
            <b>Destructive targets.</b>{' '}
            <InlineCode>make migrationup</InlineCode> deletes{' '}
            <InlineCode>records.db</InlineCode> (and its WAL/SHM files) before
            applying <InlineCode>sql/init.sql</InlineCode>.
            <InlineCode> make migrationdown</InlineCode> applies{' '}
            <InlineCode>sql/dropData.sql</InlineCode>, clearing records,
            categories, summaries, and budgets while leaving goals intact. Both
            wipe data — back up first. Both need the{' '}
            <InlineCode>sqlite3</InlineCode> CLI.
          </Note>
        </DocSection>

        <DocSection id="docker" title="Docker deployment">
          <DocText>
            The backend ships a Dockerfile and make targets that wrap it:
          </DocText>
          <CodeBlock>{`cd spendwise-be
cp .env.example .env    # the image copies .env from the build context
make docker             # builds the expense-backend image (runs make build first)
make run                # runs it with ports 8080→8080 and mounts ./records.db`}</CodeBlock>
          <List dense sx={{ mb: 2 }}>
            {[
              'The Dockerfile copies both .env and records.db from the build context — create them before building (start the server once to generate records.db, or copy an existing backup).',
              'make run maps container port 8080, while the server listens on PORT (default 8090). Set PORT=8080 in .env when running through make run.',
              'The container mounts your local records.db at /root/records.db, so data survives --rm container removal.',
              'make build cross-compiles a linux/amd64 binary (CGO_ENABLED=0) if you prefer not to run the toolchain in Docker.',
            ].map((item) => (
              <ListItem key={item} sx={{ py: 0.5 }}>
                <ListItemText
                  primary={item}
                  slotProps={{ primary: { variant: 'body2' } }}
                />
              </ListItem>
            ))}
          </List>
          <Note>
            No Compose file is provided yet — each component starts
            independently (backend via Docker or{' '}
            <InlineCode>make dev</InlineCode>, dashboard via{' '}
            <InlineCode>pnpm</InlineCode>, MCP server through your MCP client).
          </Note>
        </DocSection>

        <DocSection id="api" title="HTTP API">
          <DocText>
            All endpoints live under <InlineCode>/api/v1</InlineCode> on the
            backend port.
          </DocText>
          <DataTable
            head={['Group', 'Endpoints']}
            rows={[
              ['Records', 'GET/POST /records · GET/PATCH/DELETE /records/:id'],
              ['Summary', 'GET /summary'],
              [
                'Import / Export',
                'POST /import/csv · POST /import/json · GET /export/csv',
              ],
              [
                'Categories',
                'GET/POST /categories · PATCH/DELETE /categories/:id',
              ],
              [
                'Budgets',
                'GET/POST /budgets · GET /budgets/progress · PATCH/DELETE /budgets/:id',
              ],
              [
                'Goals',
                'GET/POST /goals · GET/PATCH/DELETE /goals/:id · POST /goals/:id/progress',
              ],
              ['Maintenance', 'POST /refresh · GET /health'],
            ]}
          />
          <DocText>
            Full request and response schemas are in{' '}
            <InlineCode>spendwise-be/swagger.yml</InlineCode> (OpenAPI 3.0.3).
            Errors use the envelope{' '}
            <InlineCode>
              {`{"error": {"type", "message", "details"}}`}
            </InlineCode>
            ; CSV import failures and <InlineCode>/health</InlineCode> return
            simpler payloads.
          </DocText>
          <Note tone="warning">
            <b>There is no authentication.</b> The API accepts all origins (CORS{' '}
            <InlineCode>*</InlineCode>) and has no login or API key. Keep it on
            localhost or a private network; if you expose it publicly, put
            authentication, TLS, and rate limiting in front of it yourself.
          </Note>
        </DocSection>

        <DocSection id="mcp" title="MCP server">
          <DocText>
            The MCP server is a stateless adapter: it stores nothing, serves
            over stdio as a subprocess of your MCP client, and translates each
            of its 21 tools into an HTTP call against your backend. Every call
            carries <InlineCode>X-MCP-Client</InlineCode>,{' '}
            <InlineCode>X-MCP-Actor</InlineCode>, and{' '}
            <InlineCode>X-Request-ID</InlineCode> headers, and every result
            comes back as{' '}
            <InlineCode>{`{ "ok", "request_id", "data" | "error" }`}</InlineCode>
            .
          </DocText>

          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Client configuration
          </Typography>
          <DocText>
            Claude Desktop / Cursor (<InlineCode>mcpServers</InlineCode> shape,
            also available as{' '}
            <InlineCode>spendwise-mcp/example-mcp-config.json</InlineCode>):
          </DocText>
          <CodeBlock>{mcpClientConfig}</CodeBlock>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 1, mt: 3 }}
          >
            OpenCode
          </Typography>
          <CodeBlock>{opencodeConfig}</CodeBlock>

          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 1, mt: 3 }}
          >
            Tool reference
          </Typography>
          {mcpToolGroups.map((group) => (
            <Box key={group.group} sx={{ mb: 2 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontWeight: 700, textTransform: 'uppercase' }}
              >
                {group.group}
              </Typography>
              <DataTable head={['Tool', 'Description']} rows={group.rows} />
            </Box>
          ))}
          <Note>
            For <InlineCode>list_budgets</InlineCode> and{' '}
            <InlineCode>get_budget_progress</InlineCode>, the schema marks{' '}
            <InlineCode>month</InlineCode> and <InlineCode>year</InlineCode>{' '}
            optional, but you should always supply both.{' '}
            <InlineCode>create_spending_record</InlineCode> accepts an{' '}
            <InlineCode>idempotency_key</InlineCode>, though the value is
            currently not forwarded to the backend, so it does not yet prevent
            duplicates.
          </Note>
        </DocSection>

        <DocSection id="backup" title="Backup and restore">
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            SQLite (default)
          </Typography>
          <List dense sx={{ mb: 2 }}>
            {[
              'Back up: stop the backend, then copy records.db together with records.db-wal and records.db-shm (WAL mode keeps recent writes in the -wal file).',
              'Restore: stop the backend, put the three files back in the backend directory, and start it again.',
            ].map((item) => (
              <ListItem key={item} sx={{ py: 0.5 }}>
                <ListItemText
                  primary={item}
                  slotProps={{ primary: { variant: 'body2' } }}
                />
              </ListItem>
            ))}
          </List>

          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Postgres / MySQL
          </Typography>
          <DocText>
            Use your database’s native backup and restore tooling against the
            database named in <InlineCode>DB_URL</InlineCode>. Nothing
            SpendWise-specific is required — the data is ordinary tables.
          </DocText>

          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Portable copies
          </Typography>
          <DocText>
            Export any time from the dashboard sidebar (Export CSV) or{' '}
            <InlineCode>GET /api/v1/export/csv</InlineCode>, and bring data back
            in with <InlineCode>POST /api/v1/import/csv</InlineCode> or{' '}
            <InlineCode>POST /api/v1/import/json</InlineCode>. CSV import
            tolerates varied column names — only <InlineCode>date</InlineCode>{' '}
            and <InlineCode>amount</InlineCode> are required.
          </DocText>
          <Note tone="warning">
            Avoid <InlineCode>make migrationup</InlineCode> and{' '}
            <InlineCode>make migrationdown</InlineCode> on a database you care
            about without a backup — both are destructive by design.
          </Note>
        </DocSection>
      </Container>
    </PublicLayout>
  );
};

export default Docs;
