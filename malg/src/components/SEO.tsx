import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  /** 페이지의 정식(canonical) URL. 전체 주소를 포함해야 합니다 (예: https://eco-malg.kr/about). */
  canonicalUrl: string;
  keywords?: string;
  /** Open Graph 이미지의 상대 경로 (예: /images/og-main.png). 지정하지 않으면 기본 이미지가 사용됩니다. */
  ogImage?: string;
  schema?: object;
}

const SEO = ({ title, description, canonicalUrl, keywords, ogImage, schema }: SEOProps) => {
  const siteName = "맑지(MALG)";
  const fullTitle = `${title} | ${siteName}`;
  // 키워드 메타 태그는 이제 검색엔진에서 거의 사용되지 않지만, 명시적으로 포함할 수 있습니다.
  const defaultKeywords = "맑지, malg, 리파리움 여과기, 물생활, 관상어, 수경재배, 어항 여과기";

  // 환경 변수 등을 사용하여 유연하게 관리하는 것을 권장합니다.
  const baseUrl = "http://eco-malg.kr";

  const finalOgImage = ogImage && ogImage.startsWith('http')
    ? ogImage
    : `${baseUrl}${ogImage || '/default-og-image.png'}`;

  return (
    // HelmetProvider가 앱의 최상단에 적용되어 있는지 확인하세요.
    <Helmet>
      {/* 기본 문서 정보 */}
      <html lang="ko" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={`${keywords ? keywords + ', ' : ''}${defaultKeywords}`} />

      {/* 검색엔진 크롤링 제어 */}
      <meta name="robots" content="index, follow" />

      {/* 중복 페이지 방지를 위한 표준 URL */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph (Facebook, KakaoTalk 등) */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={finalOgImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={finalOgImage} />

      {/* Google Search Console 인증 */}
      <meta name="google-site-verification" content="9SEvoYRM-4VgepwkNvkegaZdvDO6DEEaFjVgHUUog7s" />

      {/* NAVER Search Console 인증 */}
      <meta name="naver-site-verification" content="187bb7ed55b23c960784091bf09293dd71bb407f" />

      {/* JSON-LD Structured Data */}
      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  );
};

export default SEO;