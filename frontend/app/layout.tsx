import "./../styles/globals.css";
import { Providers } from "../components/Providers";

export const metadata = {
  title: "MemeToken Presale",
  description: "Buy MEME tokens in our Ethereum presale",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
