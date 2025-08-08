module.exports = {
    apps: [
      {
        name: 'rhadconference-client',
        script: 'npx',
        args: 'serve out -l 30019', // Serve the static files on port 3000
        cwd: '.',
        env: {
          NODE_ENV: 'production',
        },
      },
    ],
  };