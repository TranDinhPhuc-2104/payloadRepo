'use client'

import type { Product } from '@/payload-types'

import { Media } from '@/components/Media'
import { Price } from '@/components/Price'
import clsx from 'clsx'
import Link from 'next/link'
import React from 'react'

type Props = {
  product: Partial<Product>
}

export const ProductGridItem: React.FC<Props> = ({ product }) => {
  const { gallery, priceInUSD, title } = product

  let price = priceInUSD

  const variants = product.variants?.docs

  if (variants && variants.length > 0) {
    const variant = variants[0]
    if (
      variant &&
      typeof variant === 'object' &&
      variant?.priceInUSD &&
      typeof variant.priceInUSD === 'number'
    ) {
      price = variant.priceInUSD
    }
  }

  const image =
    gallery?.[0]?.image && typeof gallery[0]?.image !== 'string' ? gallery[0]?.image : false

  return (
    <Link className="relative inline-block h-full w-full group" href={`/products/${product.slug}`}>
      {/* 💡 ĐÃ SỬA: Bọc linh kiện Media vào một div có class 'relative w-full aspect-square' để ép khung ảnh hiển thị chuẩn */}
      <div className="relative w-full aspect-square overflow-hidden border rounded-2xl bg-neutral-900">
        {image ? (
          <Media
            /* 💡 ĐÃ SỬA: Thêm thuộc tính fill để ảnh tự động co giãn khít toàn bộ ô vuông bọc ngoài */
            fill
            className={clsx('w-full h-full object-cover')}
            imgClassName={clsx('h-full w-full object-cover rounded-2xl transition duration-300 ease-in-out group-hover:scale-105')}
            resource={image}
          />
        ) : (
          /* Nếu sản phẩm hoàn toàn không có ảnh, hiện khung xám tạm thời tránh bị đen thui */
          <div className="w-full h-full flex items-center justify-center text-neutral-500 text-xs">
            No Image
          </div>
        )}
      </div>

      <div className="font-mono text-primary/50 group-hover:text-primary flex justify-between items-center mt-4">
        <div>{title}</div>

        {typeof price === 'number' && (
          <div className="">
            <Price amount={price} />
          </div>
        )}
      </div>
    </Link>
  )
}