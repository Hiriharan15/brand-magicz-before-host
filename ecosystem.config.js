module.exports = {
  apps: [
    {
      name: 'brand-magicz',
      script: 'node_modules/next/dist/bin/next',
      args: 'start',
      instances: 'max', // Uses all available CPU cores
      exec_mode: 'cluster', // Enables clustering for better performance
      watch: false,
      max_memory_restart: '1G', // Restarts the app if it exceeds 1GB of memory
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
    },
  ],
};
