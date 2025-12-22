import { clsx } from 'clsx'

export function LogoCloud({
  className,
}: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={clsx(
        className,
        'flex justify-start gap-4 max-sm:mx-auto max-sm:max-w-md max-sm:flex-wrap max-sm:justify-evenly max-sm:gap-x-4 max-sm:gap-y-4',
      )}
    >
      <a
        href="https://www.acmfeup.eu/"
        target="_blank"
        rel="noopener noreferrer"
        className="cursor-pointer"
      >
        <img
          alt="ACM FEUP"
          src="/logo-cloud/logo-acm-feup.webp"
          className="h-16 max-sm:mx-auto sm:h-20 lg:h-24"
        />
      </a>
      <a
        href="https://www.rmterra.org/"
        target="_blank"
        rel="noopener noreferrer"
        className="cursor-pointer"
      >
        <img
          alt="RMTerra"
          src="/logo-cloud/logo-rmterra.png"
          className="h-16 items-center rounded-xl bg-[#2d2d23ff] px-4 py-2 max-sm:mx-auto sm:h-16 lg:h-18"
        />
      </a>
    </div>
  )
}
