// src/app/_document.js or pages/_document.js

import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html>
      <Head>
        <link rel="icon" href="/portfolio/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Remove or modify the meta tag if needed */}
        {/* <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src * data: blob:;" /> */}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
