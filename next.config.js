const isProd = process.env.NODE_ENV === 'production';

module.exports = {
  output: 'export',
  basePath: isProd ? '/portfolio' : '',  // Set basePath only in production
  assetPrefix: isProd ? '/portfolio/' : '',  // Set assetPrefix only in production
  env: {
    NEXT_PUBLIC_BASE_PATH: isProd ? '/portfolio' : '',  // Conditionally set environment variable
  },
};
