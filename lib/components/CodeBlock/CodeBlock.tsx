import { Box, Paper, Typography } from '@mui/material';

type CodeBlockProps = {
  children: string;
  caption?: string;
};

const CodeBlock = ({ children, caption }: CodeBlockProps) => {
  return (
    <Box>
      <Paper
        variant="outlined"
        sx={{ p: 2, bgcolor: 'background.default', overflowX: 'auto' }}
      >
        <Box
          component="code"
          sx={{
            display: 'block',
            fontFamily:
              'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
            fontSize: 13,
            lineHeight: 1.7,
            whiteSpace: 'pre',
          }}
        >
          {children}
        </Box>
      </Paper>
      {caption && (
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ mt: 0.5, display: 'block' }}
        >
          {caption}
        </Typography>
      )}
    </Box>
  );
};

export default CodeBlock;
