'use client'

import { Cart as CartType } from '@/payload-types'
import dynamic from 'next/dynamic'

export type CartItem = NonNullable<CartType['items']>[number]

// 💡 SỬ DỤNG DYNAMIC VỚI { ssr: false } ĐỂ ÉP GIỎ HÀNG CHỈ CHẠY DƯỚI BROWSER CỦA MỖI ACC
const CartModal = dynamic(
  () => import('./CartModal').then((mod) => mod.CartModal),
  {
    ssr: false,
    // Trạng thái hiển thị tạm thời trong lúc trình duyệt đang tải giỏ hàng riêng biệt
    loading: () => <span className="text-xs tracking-widest uppercase text-neutral-400">CART</span>
  }
)

export function Cart() {
  return <CartModal />
}