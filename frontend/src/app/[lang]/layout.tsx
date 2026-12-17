import type { Metadata } from 'next';
import { Footer } from '@/components/public/ContactFooter';
import { Header } from '@/components/public/Header';
import { ReadingProgressBar } from '@/components/public/MotionPrimitives';
import { buildCustomThemeCss, getBootstrapData } from '@/lib/api';
import { normalizeLang } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = normalizeLang(rawLang);
  const data = await getBootstrapData(lang);

  return {
    title:
      data.settings?.seoTitle ||
      'Muhammadyusuf — Frontend Developer & Digital Solutions',
    description:
      data.settings?.seoDescription ||
      'Zamonaviy web-saytlar, Telegram botlar va raqamli yechimlar yarataman.',
    openGraph: {
      title: data.settings?.seoTitle || 'Muhammadyusuf Portfolio',
      description: data.settings?.seoDescription || '',
      images: data.settings?.ogImageUrl ? [data.settings.ogImageUrl] : undefined,
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = normalizeLang(rawLang);
  const data = await getBootstrapData(lang);
  const customThemeCss = buildCustomThemeCss(data.theme);

  const siteName = data.settings?.siteName || 'Muhammadyusuf';
  const footerText =
    data.settings?.footerText || '© 2026 Muhammadyusuf. Barcha huquqlar himoyalangan.';
  const socialLinks = data.settings?.socialLinks || [];
  const hasCv = data.cvs.length > 0;
  const downloadCvLabel = data.settings?.uiLabels?.downloadCv || 'CV';

  return (
    <>
      {customThemeCss && (
        <style
          id="custom-theme-vars"
          dangerouslySetInnerHTML={{ __html: customThemeCss }}
        />
      )}
      <ReadingProgressBar />
      <Header
        lang={lang}
        siteName={siteName}
        sections={data.sections}
        hasCv={hasCv}
        downloadCvLabel={downloadCvLabel}
      />
      <main className="flex-1">{children}</main>
      <Footer
        lang={lang}
        siteName={siteName}
        footerText={footerText}
        sections={data.sections}
        socialLinks={socialLinks}
      />
    </>
  );
}
