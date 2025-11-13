import './global.css';

export const metadata = {
  title: 'NextJS Homework',
  description: 'CSCI NextJS assignment',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'sans-serif', padding: '20px' }}>
        {children}
      </body>
    </html>
  );
}
