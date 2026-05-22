#!/bin/bash

# PM2 Startup Script for BeautyBarn UI
# This script helps you manage the PM2 process for the Next.js application

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="beautybarn-ui"
APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG_DIR="$APP_DIR/logs"

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if PM2 is installed
check_pm2() {
    if ! command -v pm2 &> /dev/null; then
        print_error "PM2 is not installed. Please install it first:"
        echo "npm install -g pm2"
        exit 1
    fi
}

# Function to create logs directory
setup_logs() {
    if [ ! -d "$LOG_DIR" ]; then
        print_status "Creating logs directory..."
        mkdir -p "$LOG_DIR"
    fi
}

# Function to install PM2 log rotation
setup_logrotate() {
    if ! pm2 list | grep -q "pm2-logrotate"; then
        print_status "Installing PM2 log rotation..."
        pm2 install pm2-logrotate
        pm2 set pm2-logrotate:max_size 10M
        pm2 set pm2-logrotate:retain 30
        pm2 set pm2-logrotate:compress true
        pm2 set pm2-logrotate:dateFormat YYYY-MM-DD_HH-mm-ss
    fi
}

# Function to start the application
start_app() {
    local env=${1:-production}
    local config_file="ecosystem.config.js"
    
    if [ "$env" = "development" ]; then
        config_file="ecosystem.dev.config.js"
    fi
    
    print_status "Starting BeautyBarn UI in $env mode..."
    cd "$APP_DIR"
    
    # Check if config file exists
    if [ ! -f "$config_file" ]; then
        print_error "Configuration file $config_file not found in $APP_DIR"
        print_error "Please ensure the file exists or run this script from the correct directory"
        exit 1
    fi
    
    # Check if app is already running
    if pm2 list | grep -q "$APP_NAME"; then
        print_warning "Application is already running. Use 'restart' command instead."
        return 1
    fi
    
    pm2 start "$config_file" --env "$env"
    pm2 save
    
    print_status "Application started successfully!"
    pm2 status
}

# Function to stop the application
stop_app() {
    print_status "Stopping BeautyBarn UI..."
    pm2 stop "$APP_NAME" || print_warning "Application was not running"
    pm2 delete "$APP_NAME" || print_warning "Could not delete application"
    print_status "Application stopped!"
}

# Function to restart the application
restart_app() {
    local env=${1:-production}
    print_status "Restarting BeautyBarn UI..."
    pm2 restart "$APP_NAME" || start_app "$env"
    print_status "Application restarted!"
}

# Function to reload the application (zero-downtime)
reload_app() {
    print_status "Reloading BeautyBarn UI (zero-downtime)..."
    pm2 reload "$APP_NAME"
    print_status "Application reloaded!"
}

# Function to show logs
show_logs() {
    local lines=${1:-100}
    pm2 logs "$APP_NAME" --lines "$lines"
}

# Function to monitor the application
monitor_app() {
    pm2 monit
}

# Function to show application status
status_app() {
    pm2 status "$APP_NAME"
}

# Function to show help
show_help() {
    echo "BeautyBarn UI PM2 Management Script"
    echo ""
    echo "Usage: $0 [COMMAND] [OPTIONS]"
    echo ""
    echo "Commands:"
    echo "  start [env]     Start the application (env: production|development|staging)"
    echo "  stop            Stop the application"
    echo "  restart [env]   Restart the application"
    echo "  reload          Reload the application (zero-downtime)"
    echo "  status          Show application status"
    echo "  logs [lines]    Show application logs (default: 100 lines)"
    echo "  monitor         Open PM2 monitoring dashboard"
    echo "  setup           Setup PM2 environment (logs, logrotate)"
    echo "  help            Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 start production"
    echo "  $0 restart development"
    echo "  $0 logs 50"
    echo "  $0 setup"
}

# Main script logic
main() {
    check_pm2
    
    case "${1:-help}" in
        "start")
            setup_logs
            start_app "${2:-production}"
            ;;
        "stop")
            stop_app
            ;;
        "restart")
            restart_app "${2:-production}"
            ;;
        "reload")
            reload_app
            ;;
        "status")
            status_app
            ;;
        "logs")
            show_logs "${2:-100}"
            ;;
        "monitor")
            monitor_app
            ;;
        "setup")
            setup_logs
            setup_logrotate
            print_status "PM2 environment setup complete!"
            ;;
        "help"|*)
            show_help
            ;;
    esac
}

# Run the main function with all arguments
main "$@"
