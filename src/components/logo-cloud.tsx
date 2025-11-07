import { clsx } from 'clsx'

export function LogoCloud({
  className,
}: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={clsx(
        className,
        'flex justify-between max-sm:mx-auto max-sm:max-w-md max-sm:flex-wrap max-sm:justify-evenly max-sm:gap-x-4 max-sm:gap-y-4',
      )}
    >
      <img
        alt="ACM FEUP"
        src="/logo-cloud/logo-acm-feup.webp"
        className="h-16 max-sm:mx-auto sm:h-20 lg:h-24"
      />
      <img
        alt="RMTerra"
        src="/logo-cloud/logo-rmterra.png"
        className="h-16 max-sm:mx-auto sm:h-20 lg:h-24 bg-gray-900 px-4 py-2 rounded"
      />
    </div>
  )
}
