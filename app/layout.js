import './globals.css';

export const metadata = {
  title: 'Hat Store',
  description: 'Premium hats for everyone',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
