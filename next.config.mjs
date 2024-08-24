// next.config.mjs
export default {
    async headers() {
      return [
        {
          source: '/(.*)',  // Applies this CSP to all routes
          headers: [
            {
              key: 'Content-Security-Policy',
              value: "default-src 'self'; img-src * data: blob:;",  // Allows images from all sources, data URIs, and blob URIs
            },
          ],
        },
      ];
    },
  };
  