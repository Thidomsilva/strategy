
import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'Estratégia BSC - Login',
  description: 'Acesse sua conta para gerenciar sua estratégia com o Balanced Scorecard.',
};

export default function LoginLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main>
        {children}
    </main>
  );
}
