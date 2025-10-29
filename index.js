#!/usr/bin/env node

// MCP Midscene Server Entry Point
// This is a wrapper that delegates to the @midscene/mcp package

const { spawn } = require('child_process');
const path = require('path');

// Get the @midscene/mcp package path and use the correct bin entry
const midsceneMcpPath = require.resolve('@midscene/mcp');
const midsceneMcpDir = path.dirname(midsceneMcpPath);
const mcpServerPath = path.join(midsceneMcpDir, 'index.cjs');

// Run the MCP server
const child = spawn('node', [mcpServerPath, ...process.argv.slice(2)], {
    stdio: 'inherit',
    env: process.env
});

child.on('exit', (code) => {
    process.exit(code || 0);
});

child.on('error', (err) => {
    console.error('Failed to start MCP Midscene server:', err.message);
    process.exit(1);
});