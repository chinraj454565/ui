module.exports = {
  apps: [
    {
      name: 'beautybarn-ui-dev',
      script: 'yarn',
      args: 'dev',
      cwd: '/Volumes/Lexar/Projects/superlabs/beautybarn/ui',
      
      // Development specific settings
      instances: 1, // Single instance for development
      exec_mode: 'fork',
      
      // Environment
      env: {
        NODE_ENV: 'development',
        PORT: 3001,
      },
      
      // Logging
      log_file: './logs/dev-combined.log',
      out_file: './logs/dev-out.log',
      error_file: './logs/dev-error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      
      // Development features
      autorestart: true,
      watch: true, // Enable file watching for development
      ignore_watch: [
        'node_modules',
        'logs',
        '.next',
        '.git',
        'public'
      ],
      
      // Restart configuration
      restart_delay: 1000,
      max_restarts: 5,
      min_uptime: '5s',
      
      // Memory limit
      max_memory_restart: '500M',
      
      // Kill timeout
      kill_timeout: 3000,
    }
  ]
};
