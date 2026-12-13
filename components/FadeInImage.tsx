'use client'

import Image, { type ImageProps } from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils/cn'

type FadeInImageProps = ImageProps & {
  /** Sizing/shape classes for the wrapper; the skeleton fills it. */
  wrapperClassName?: string
}

/** next/image with a shimmer skeleton that fades out as the image fades in. */
export default function FadeInImage({
  wrapperClassName,
  className,
  onLoad,
  alt,
  ...props
}: FadeInImageProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={cn('relative overflow-hidden', wrapperClassName)}>
      <div
        aria-hidden
        className={cn(
          'absolute inset-0 skeleton transition-opacity duration-300',
          loaded && 'opacity-0',
        )}
      />
      <Image
        {...props}
        alt={alt}
        className={cn(
          'transition-opacity duration-500 ease-out motion-reduce:transition-none',
          loaded ? 'opacity-100' : 'opacity-0',
          className,
        )}
        onLoad={(e) => {
          setLoaded(true)
          onLoad?.(e)
        }}
      />
    </div>
  )
}
