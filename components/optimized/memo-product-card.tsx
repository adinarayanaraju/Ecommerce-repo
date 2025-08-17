"use client"

import { memo, useCallback, useMemo } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, Heart } from "lucide-react"
import type { Product } from "@/lib/types"

interface ProductCardProps {
  product: Product
  onAddToCart: (productId: string) => void
  onToggleWishlist: (productId: string) => void
  isInWishlist: boolean
}

const ProductCard = memo<ProductCardProps>(({ product, onAddToCart, onToggleWishlist, isInWishlist }) => {
  const handleAddToCart = useCallback(() => {
    onAddToCart(product.id)
  }, [product.id, onAddToCart])

  const handleToggleWishlist = useCallback(() => {
    onToggleWishlist(product.id)
  }, [product.id, onToggleWishlist])

  const discountPercentage = useMemo(() => {
    if (product.originalPrice && product.price < product.originalPrice) {
      return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    }
    return 0
  }, [product.price, product.originalPrice])

  const formattedPrice = useMemo(() => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(product.price)
  }, [product.price])

  const ratingStars = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ))
  }, [product.rating])

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-sm">
      <CardContent className="p-4">
        <div className="relative overflow-hidden rounded-lg mb-4">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {discountPercentage > 0 && (
            <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">{discountPercentage}% OFF</Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className={`absolute top-2 right-2 ${isInWishlist ? "text-red-500" : "text-gray-400"}`}
            onClick={handleToggleWishlist}
          >
            <Heart className={`w-5 h-5 ${isInWishlist ? "fill-current" : ""}`} />
          </Button>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          <div className="flex items-center gap-1">
            {ratingStars}
            <span className="text-sm text-gray-600 ml-1">({product.reviews || 0})</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">{formattedPrice}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button onClick={handleAddToCart} className="w-full" size="sm">
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
})

ProductCard.displayName = "ProductCard"

export default ProductCard
