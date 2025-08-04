# PM2 Configuration for BeautyBarn UI

This directory contains PM2 configuration files and management scripts for running the BeautyBarn UI Next.js application in production.

## Files Overview

- `ecosystem.config.js` - Production PM2 configuration
- `ecosystem.dev.config.js` - Development PM2 configuration  
- `pm2.sh` - Management script for easy PM2 operations
- `logs/` - Directory for application logs

## Quick Start

### 1. Install PM2 globally (if not already installed)
```bash
npm install -g pm2
```

### 2. Setup PM2 environment
```bash
./pm2.sh setup
```

### 3. Start the application
```bash
# Production mode
./pm2.sh start production

# Development mode  
./pm2.sh start development

# Staging mode
./pm2.sh start staging
```

## PM2 Management Commands

### Using the management script (Recommended)
```bash
# Start application
./pm2.sh start [production|development|staging]

# Stop application
./pm2.sh stop

# Restart application
./pm2.sh restart [production|development|staging]

# Reload application (zero-downtime)
./pm2.sh reload

# Show application status
./pm2.sh status

# Show logs
./pm2.sh logs [number_of_lines]

# Open monitoring dashboard
./pm2.sh monitor

# Setup environment
./pm2.sh setup
```

### Using PM2 directly
```bash
# Start with production config
pm2 start ecosystem.config.js --env production

# Start with development config
pm2 start ecosystem.dev.config.js --env development

# View logs
pm2 logs beautybarn-ui

# Monitor
pm2 monit

# Restart
pm2 restart beautybarn-ui

# Stop
pm2 stop beautybarn-ui

# Delete
pm2 delete beautybarn-ui
```

## Configuration Details

### Production Configuration (`ecosystem.config.js`)
- **Cluster Mode**: Uses all available CPU cores
- **Memory Limit**: 1GB auto-restart
- **Logging**: Comprehensive logging with rotation
- **Auto-restart**: Enabled with intelligent restart policies
- **Health Monitoring**: Built-in health checks

### Development Configuration (`ecosystem.dev.config.js`)
- **Fork Mode**: Single instance for easier debugging
- **File Watching**: Automatic restart on file changes
- **Lower Memory Limit**: 500MB for development
- **Fast Restart**: Quicker restart delays for development

## Logging

Logs are stored in the `logs/` directory:
- `combined.log` - All application output
- `out.log` - Standard output only
- `error.log` - Error output only
- `dev-*.log` - Development mode logs

### Log Rotation
PM2 log rotation is automatically configured to:
- Maximum file size: 10MB
- Retain: 30 log files
- Compression: Enabled
- Date format: YYYY-MM-DD_HH-mm-ss

## Environment Variables

The application supports multiple environments:

### Production
```bash
NODE_ENV=production
PORT=3001
```

### Development
```bash
NODE_ENV=development
PORT=3001
```

### Staging
```bash
NODE_ENV=production
PORT=3001
```

## Monitoring and Health Checks

### Built-in Monitoring
- Memory usage monitoring with auto-restart
- CPU usage tracking
- Restart count and uptime tracking
- Health check endpoints

### PM2 Plus Integration (Optional)
To enable advanced monitoring with PM2 Plus:
1. Set `monitoring: true` in ecosystem.config.js
2. Configure PM2 Plus: `pm2 plus`

## Production Deployment

### Auto-startup on System Boot
```bash
# Generate startup script
pm2 startup

# Save current PM2 processes
pm2 save
```

### Process Management
```bash
# List all processes
pm2 list

# Show detailed process info
pm2 show beautybarn-ui

# Reload all processes
pm2 reload all

# Stop all processes
pm2 stop all

# Delete all processes
pm2 delete all
```

## Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Check what's using port 3001
   lsof -i :3001
   
   # Kill process using the port
   kill -9 <PID>
   ```

2. **Permission issues**
   ```bash
   # Fix PM2 permissions
   pm2 kill
   pm2 start ecosystem.config.js
   ```

3. **Memory issues**
   ```bash
   # Check memory usage
   pm2 monit
   
   # Restart if needed
   ./pm2.sh restart
   ```

4. **Log issues**
   ```bash
   # Clear logs
   pm2 flush
   
   # Recreate log directory
   mkdir -p logs
   ```

### Debugging
```bash
# View real-time logs
pm2 logs beautybarn-ui --lines 0

# View specific log files
tail -f logs/error.log
tail -f logs/out.log

# Check PM2 status
pm2 status
pm2 info beautybarn-ui
```

## Performance Optimization

The configuration includes several performance optimizations:
- Cluster mode for multi-core utilization
- Memory limits to prevent memory leaks
- Intelligent restart policies
- Log rotation to prevent disk space issues
- Node.js memory optimization flags

## Security Considerations

- Process runs with limited privileges
- Log files are properly secured
- Environment variables are isolated
- Graceful shutdown handling
- Error recovery mechanisms

For more information, visit the [PM2 documentation](https://pm2.keymetrics.io/).
