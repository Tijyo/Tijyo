import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import Script from "next/script";

const cairo = Cairo({ subsets: ["arabic"], weight: ["400", "600", "700", "900"] });

export const metadata: Metadata = {
  title: "تيجيو | المنصة العالمية لإنشاء وإدارة المتاجر الإلكترونية في الجزائر",
  description: "أنشئ متجرك الإلكتروني الاحترافي في أقل من دقيقة، واستقبل طلباتك مع دعم الدفع عند الاستلام وبريدي موب وشركات التوصيل.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <Script src="https://cdn.tailwindcss.com" strategy="beforeInteractive" />
      </head>
      <body className={`${cairo.className} bg-[#041f18] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
