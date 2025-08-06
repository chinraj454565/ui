module.exports = {
  apps: [
    {
      name: 'beautybarn-ui',
      script: 'yarn',
      args: 'start',
      cwd: process.cwd(),
      
      // Instance configuration
    //   instances: 'max', // Use all available CPU cores
    //   exec_mode: 'cluster', // Enable cluster mode for bestter performance
      
      // Environment variables
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
      env_development: {
        NODE_ENV: 'development',
        PORT: 3001,
      },
      env_staging: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
      
      // Logging configuration
      log_file: './logs/combined.log',
      out_file: './logs/out.log',
      error_file: './logs/error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      
      // Auto-restart configuration
      autorestart: true,
      watch: false, // Set to true for development if needed
      max_memory_restart: '1G',
      
      // Restart policy
      restart_delay: 4000,
      max_restarts: 10,
      min_uptime: '10s',
      
      // Health monitoring
      kill_timeout: 5000,
      wait_ready: true,
      listen_timeout: 10000,
      
      // Performance optimization
      node_args: '--max-old-space-size=1024',
      
      // Advanced PM2 features
      ignore_watch: [
        'node_modules',
        'logs',
        '.next',
        '.git'
      ],
      
      // Error handling
      exp_backoff_restart_delay: 100,
      
      // Monitoring
      monitoring: false, // Set to true if using PM2 Plus
      
      // Instance variables for cluster mode
      instance_var: 'INSTANCE_ID',
      
      // Log rotation (requires pm2-logrotate module)
      log_type: 'json',
      
      // Graceful shutdown
      kill_retry_time: 100,
      
      // Custom environment specific settings
      increment_var: 'PORT',
      
      // Deployment configuration (optional)
      // deploy: {
      //   production: {
      //     user: 'deploy',
      //     host: 'your-server.com',
      //     ref: 'origin/main',
      //     repo: 'git@github.com:your-username/beautybarn.git',
      //     path: '/var/www/beautybarn/ui',
      //     'post-deploy': 'yarn install && yarn build && pm2 reload ecosystem.config.js --env production'
      //   }
      // }
    }
  ],
  
  // Global PM2 configuration
  deploy: {
    // You can add deployment configurations here if needed
  }
};
