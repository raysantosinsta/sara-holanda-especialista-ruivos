import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sara Holanda | Especialista em Ruivos — Coloração Sob Medida",
  description:
    "O ruivo que ilumina o seu rosto, desperta olhares e preserva a saúde dos seus fios. Coloração personalizada por visagismo, correção de cor e manutenção de ruivos.",
  openGraph: {
    title: "Sara Holanda | Especialista em Ruivos",
    description:
      "Coloração personalizada, tons exclusivos e cuidado profundo com a saúde dos seus fios. Agende sua avaliação pelo WhatsApp.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-foreground">
        {children}
      </body>
    </html>
  );
}
