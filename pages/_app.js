import Head from 'next/head';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Jcab Powering Active ETF</title>
        <meta name="description" content="빅테크를 넘어서는 견고함의 가치. 시대가 증명한 전통 우량주에 집중 투자하여 안정성과 주주환원의 가치를 동시에 추구합니다." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Jcab Powering Active ETF" />
        <meta property="og:description" content="빅테크를 넘어서는 견고함의 가치. 전통 우량주 중심 액티브 ETF." />
        <meta name="theme-color" content="#0A1628" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='6' fill='%230A1628'/><text x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' font-family='serif' font-size='18' font-weight='700' fill='%23C8A750'>J</text></svg>" />
      </Head>
      <style jsx global>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #0A1628; overflow-x: hidden; }
        ::selection { background: rgba(200,167,80,0.25); color: #F0ECE2; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0A1628; }
        ::-webkit-scrollbar-thumb { background: #162842; border-radius: 3px; }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none; width: 16px; height: 16px; border-radius: 50%;
          background: #C8A750; border: 2px solid #0A1628; cursor: pointer;
          box-shadow: 0 0 12px rgba(200,167,80,0.3);
        }
        input[type="range"]::-moz-range-thumb {
          width: 16px; height: 16px; border-radius: 50%;
          background: #C8A750; border: 2px solid #0A1628; cursor: pointer;
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
