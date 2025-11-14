import * as Headless from '@headlessui/react'
import NextLink, { type LinkProps } from 'next/link'
import { forwardRef } from 'react'

export const Link = forwardRef(function Link(
  props: LinkProps & React.ComponentPropsWithoutRef<'a'>,
  ref: React.ForwardedRef<HTMLAnchorElement>,
) {
  const isExternal = typeof props.href === 'string' && (props.href.startsWith('http://') || props.href.startsWith('https://'))

  return (
    <Headless.DataInteractive>
      <NextLink
        ref={ref}
        {...props}
        target={isExternal ? '_blank' : props.target}
        rel={isExternal ? 'noopener noreferrer' : props.rel}
      />
    </Headless.DataInteractive>
  )
})
