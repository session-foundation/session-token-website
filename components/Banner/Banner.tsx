import Button from '@/components/Button/Button';
import clsx from 'clsx';

const BANNER = {
  text: 'Session is joining the Interfold ecosystem',
  linkText: 'Read more',
  url: 'https://getsession.org/blog/session-is-joining-the-interfold-ecosystem',
};

export function Banner({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        'flex flex-col items-center justify-center gap-2 border-0 border-b border-solid border-[rgba(0,247,130,0.35)] bg-background px-6 py-2.5 text-center leading-snug text-text',
        'lg:flex-row lg:gap-4 lg:px-8 lg:py-1.5',
        className
      )}
    >
      <span className={clsx('text-sm font-medium', 'md:text-base')}>{BANNER.text}</span>
      <Button
        url={BANNER.url}
        title={BANNER.linkText}
        variant="outline"
        size="small"
        className="!h-8"
      />
    </div>
  );
}
