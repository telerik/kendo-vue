#!/usr/bin/env node

const path = require('path');
const { execFileSync } = require('child_process');
const { readdirSync } = require('fs');

const projectsDir = path.resolve(__dirname, '../projects');

const projects = readdirSync(projectsDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name);

projects.forEach(name => {
  console.log(`Building ${name}`);

  const dir = path.join(projectsDir, name);
  execFileSync(process.execPath, ['--max_old_space_size=8192', 'build', '--no-progress', name], {
    stdio: 'inherit',
    windowsHide: true,
    cwd: dir
  });

  console.log('Success.\n');
});
