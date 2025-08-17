"use client"

import type React from "react"
import { memo, useMemo } from "react"
import { FixedSizeList as List } from "react-window"
import type { Product } from "@/lib/types"
import ProductCard from "./memo-product-card"

interface VirtualProductListProps {
  products: Product[]
  onAddToCart: (productId: string) => void
  onToggleWishlist: (productId: string) => void
  wishlistItems: string[]
  itemHeight?: number
  containerHeight?: number
}

const ProductRow = memo<{
  index: number
  style: React.CSSProperties
  data: {
    products: Product[]
    onAddToCart: (productId: string) => void
    onToggleWishlist: (productId: string) => void
    wishlistItems: string[]
    itemsPerRow: number
  }
}>(({ index, style, data }) => {
  const { products, onAddToCart, onToggleWishlist, wishlistItems, itemsPerRow } = data

  const rowProducts = useMemo(() => {
    const startIndex = index * itemsPerRow
    return products.slice(startIndex, startIndex + itemsPerRow)
  }, [products, index, itemsPerRow])

  return (
    <div style={style} className="flex gap-4 px-4">
      {rowProducts.map((product) => (
        <div key={product.id} className="flex-1">
          <ProductCard
            product={product}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            isInWishlist={wishlistItems.includes(product.id)}
          />
        </div>
      ))}
    </div>
  )
})

ProductRow.displayName = "ProductRow"

const VirtualProductList = memo<VirtualProductListProps>(
  ({ products, onAddToCart, onToggleWishlist, wishlistItems, itemHeight = 400, containerHeight = 600 }) => {
    const itemsPerRow = 4 // Adjust based on screen size

    const listData = useMemo(
      () => ({
        products,
        onAddToCart,
        onToggleWishlist,
        wishlistItems,
        itemsPerRow,
      }),
      [products, onAddToCart, onToggleWishlist, wishlistItems, itemsPerRow],
    )

    const itemCount = Math.ceil(products.length / itemsPerRow)

    return (
      <div className="w-full">
        <List
          height={containerHeight}
          itemCount={itemCount}
          itemSize={itemHeight}
          itemData={listData}
          overscanCount={2}
        >
          {ProductRow}
        </List>
      </div>
    )
  },
)

VirtualProductList.displayName = "VirtualProductList"

export default VirtualProductList
