import Script from "next/script";

/**
 * Privacy-friendly analytics, off by default.
 * Set NEXT_PUBLIC_PLAUSIBLE_DOMAIN (e.g. portfolio-j8c4.onrender.com)
 * or NEXT_PUBLIC_GA_ID in Render env to enable. No ID = no tracking,
 * no cookies added by this component.
 */
export default function Analytics() {
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <>
      {plausible ? (
        <Script defer data-domain={plausible} src="https://plausible.io/js/script.js" strategy="afterInteractive" />
      ) : null}
      {ga ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}',{anonymize_ip:true});`}</Script>
        </>
      ) : null}
    </>
  );
}
