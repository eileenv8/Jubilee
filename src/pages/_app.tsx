import type { AppProps } from "next/app";
import Head from "next/head";
import localFont from "next/font/local";
import { EB_Garamond } from "next/font/google";
import "../styles/index.css";

const gothic = localFont({
  src: "../fonts/Chomsky.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
});

const garamond = EB_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Jubilee Studio</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Jubilee Studio — Brand craft, marketing strategy, and living digital work by Eileen & Calvin Jubilee."
        />
      </Head>
      <style jsx global>{`
        :root {
          --font-gothic: ${gothic.style.fontFamily}, Georgia, serif;
          --font-serif: ${garamond.style.fontFamily}, Georgia, serif;
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
