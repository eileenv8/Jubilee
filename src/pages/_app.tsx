import type { AppProps } from "next/app";
import Head from "next/head";
import { EB_Garamond, Inter, UnifrakturMaguntia } from "next/font/google";
import "../styles/index.css";
import "../styles/concepts.css";

const gothic = UnifrakturMaguntia({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const garamond = EB_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600"],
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
          --font-gothic: ${gothic.style.fontFamily}, "Old English Text MT", serif;
          --font-serif: ${garamond.style.fontFamily}, Georgia, serif;
          --font-sans: ${inter.style.fontFamily}, -apple-system, BlinkMacSystemFont, sans-serif;
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
