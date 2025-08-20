import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogUrl?: string;
  schema?: object;
}

const SEO = ({ title, description, keywords, ogImage, ogUrl, schema }: SEOProps) => {
  const siteName = "맑지(MALG)";
  const fullTitle = `${title} | ${siteName}`;
  const defaultKeywords = "맑지, malg, 리파리움 여과기, 물생활, 관상어, 수경재배, 어항 여과기";
  const baseUrl = "https://eco-malg.kr"; 

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={`${keywords ? keywords + ', ' : ''}${defaultKeywords}`} />
      
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage ? `${baseUrl}${ogImage}` : `${baseUrl}/default-og-image.png`} />
      <meta property="og:url" content={ogUrl || window.location.href} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage ? `${baseUrl}${ogImage}` : `${baseUrl}/default-og-image.png`} />

      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  );
};

export default SEO;