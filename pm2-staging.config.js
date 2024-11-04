module.exports = {
    apps: [
      {
        name: 'bb2-ui-staging',
        script: 'yarn',
        args: 'run start --port 3025',
        instances: 1,
        autorestart: true,
        watch: false,
        max_memory_restart: '256M',
        env: {
          NODE_ENV: 'production',
        },
      },
    ],
  };
