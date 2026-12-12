import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
import "@fontsource/noto-nastaliq-urdu/400.css";
import "@fontsource/noto-nastaliq-urdu/700.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlockedNotice from "@/components/BlockedNotice";
import { getBlockedUser } from "@/lib/auth";

export const metadata = {
  title: { default: "DeenHub", template: "%s | DeenHub" },
  description: "Quran, Hadith and the 99 Names of Allah in one place.",
};

export default async function RootLayout({ children }) {
  // Admin ne block kiya ho to poori site band
  const blocked = await getBlockedUser();

  return (
    <html lang="en" data-lang="both" suppressHydrationWarning>
      <body>
        {blocked ? (
          <BlockedNotice email={blocked.email} />
        ) : (
          <Providers>
            <Navbar />
            <main className="container-page flex-1">{children}</main>
            <Footer />
          </Providers>
        )}
      </body>
    </html>
  );
}
