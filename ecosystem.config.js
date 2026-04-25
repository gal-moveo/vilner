module.exports = {
  apps: [
    {
      name: 'vilner-web',
      cwd: './apps/web',
      script: 'node_modules/.bin/next',
      args: 'start -p 3000',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      instances: 1,
      autorestart: true,
      max_memory_restart: '512M',
      error_file: '../../logs/web-error.log',
      out_file: '../../logs/web-out.log',
      merge_logs: true,
      time: true,
    },
    {
      name: 'vilner-cms',
      cwd: './apps/cms',
      script: 'npm',
      args: 'run start',
      env: {
        NODE_ENV: 'production',
        HOST: '127.0.0.1',
        PORT: 1337,
      },
      instances: 1,
      autorestart: true,
      max_memory_restart: '512M',
      error_file: '../../logs/cms-error.log',
      out_file: '../../logs/cms-out.log',
      merge_logs: true,
      time: true,
    },
  ],
};
