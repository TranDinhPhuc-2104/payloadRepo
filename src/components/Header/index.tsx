import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { HeaderClient } from './index.client'
import './index.css'

export const revalidate = 0

export async function Header() {
  // 💡 GỌI TRỰC TIẾP LOCAL API ĐỂ BỎ QUA HOÀN TOÀN UNSTABLE_CACHE
  const payload = await getPayload({ config: configPromise })

  const header = await payload.findGlobal({
    slug: 'header',
    depth: 1,
  })

  return <HeaderClient header={header} />
}