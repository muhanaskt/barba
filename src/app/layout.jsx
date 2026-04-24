import '../styles.css';
import TransitionProvider from '../components/SiteShell/TransitionProvider';

export const metadata = {
  title: 'Dennis. - Creative Digital Work.',
  description: 'Building interactive websites and digital experiences that live at the intersection of design and code.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <TransitionProvider>{children}</TransitionProvider>
      </body>
    </html>
  );
}
