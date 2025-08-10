module.exports = {
    apps: [
      {
        name: "Turbo Vbooking",
        script: "turbo-vbooking.cjs",
        instances: 1,
        autorestart: true,
        watch: false,
        env: {
          name: "turbo-vbooking-test",
          NODE_ENV: "development",
          PORT: 9811 // Default to port 3000 for dev
        },
        env_production: {
          name: "turbo-vbooking-prod",
          NODE_ENV: "production",
          PORT: 9811 // Default to port 4000 for master
        }
      }
    ]
  };
  