
import SiteHeader from "@/components/ui/side-header";
import "./globals.css";
import ThemeProvider from "@/components/providers/theme-provider";



export const metadata = {
  title: {
    template: "%s | reptitition",
    default: "repitition"
  },
  description: "repitition",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
        <ThemeProvider>
        <SiteHeader />
        {children}
        </ThemeProvider>
    </html>
  );
}
