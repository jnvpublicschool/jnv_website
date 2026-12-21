import { TopUtilityBar } from './TopUtilityBar';
import { Header } from './Header';
import { Footer } from './Footer';
import { DeviceInspector } from '../../dev/DeviceInspector';

export function MainLayout({ children, onOpenEnquiry }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-primary)]">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <TopUtilityBar onOpenEnquiry={onOpenEnquiry} />
      <Header onOpenEnquiry={onOpenEnquiry} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      {import.meta.env.DEV && <DeviceInspector />}
    </div>
  );
}

