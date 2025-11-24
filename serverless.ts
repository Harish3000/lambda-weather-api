import type { AWS } from '@serverless/typescript';
import getWeather from '@functions/getWeather';

const serverlessConfiguration: AWS = {
  service: 'lambda-weather-api',
  frameworkVersion: '3',
  plugins: ['serverless-esbuild', 'serverless-offline', 'serverless-domain-manager'],
  provider: {
    name: 'aws',
    runtime: 'nodejs20.x',
    profile: 'sls',
    region: 'us-east-1',
    apiGateway: {
      minimumCompressionSize: 1024,
      shouldStartNameWithService: true,
    },
    environment: {
      AWS_NODEJS_CONNECTION_REUSE_ENABLED: '1',
      NODE_OPTIONS: '--enable-source-maps --stack-trace-limit=1000',
      
      // --- CONFIGURATION ---
      OPENWEATHER_API_KEY: 'e4818447453b912993dbce75408d6c7a',
    },
  },

  functions: { getWeather },
  package: { individually: true },
  custom: {
    esbuild: {
      bundle: true,
      minify: false,
      sourcemap: true,
      exclude: ['aws-sdk'],
      target: 'node20',
      define: { 'require.resolve': undefined },
      platform: 'node',
      concurrency: 10,
    },
    // Domain Configuration
    customDomain: {
      domainName: 'weather.harishbalakrishnar.online',
      certificateName: '*.harishbalakrishnar.online',
      basePath: '',                                  
      stage: 'dev',
      createRoute53Record: true,
      endpointType: 'regional',
    },
  },
};

module.exports = serverlessConfiguration;