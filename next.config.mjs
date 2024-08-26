// next.config.mjs
export default {
    async headers() {
      return [
        {
          source: '/(.*)',  // Applies this CSP to all routes
          headers: [
            {
              key: 'Content-Security-Policy',
              value: "default-src 'self'; img-src * data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; connect-src 'self' https://github-contributions-api.jogruber.de;",
            }
          ]  
        },
      ];
    },
  };
  