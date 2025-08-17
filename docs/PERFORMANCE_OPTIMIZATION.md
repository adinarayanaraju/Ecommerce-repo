# Component Performance Optimization Guide

## 🚀 Performance Problems & Solutions

### Before Optimization Issues:
- **Unnecessary Re-renders**: Components re-rendering on every state change
- **Large Bundle Size**: All components loaded at once
- **Memory Leaks**: Event listeners and subscriptions not cleaned up
- **Slow Initial Load**: Heavy components blocking first paint
- **Poor User Experience**: Laggy interactions and slow responses

### After Optimization Benefits:
- **Selective Re-renders**: Only affected components update
- **Code Splitting**: Components load on-demand
- **Memory Efficient**: Proper cleanup and garbage collection
- **Fast Loading**: Optimized bundle and lazy loading
- **Smooth UX**: 60fps interactions and instant responses

## 🛠️ Third-Party Performance Tools

### 1. **React DevTools Profiler**
\`\`\`bash
# Install React DevTools extension
# Chrome/Firefox extension for component profiling
\`\`\`

### 2. **Bundle Analyzers**
\`\`\`bash
npm install --save-dev @next/bundle-analyzer
npm install --save-dev webpack-bundle-analyzer
\`\`\`

### 3. **Performance Monitoring**
\`\`\`bash
npm install @vercel/analytics
npm install @sentry/nextjs
npm install web-vitals
\`\`\`

### 4. **Code Splitting Tools**
\`\`\`bash
npm install @loadable/component
npm install react-loadable
\`\`\`

### 5. **Image Optimization**
\`\`\`bash
npm install next-optimized-images
npm install imagemin-webpack-plugin
\`\`\`

## 🎯 Component Performance Techniques

### 1. **React.memo() - Prevent Unnecessary Re-renders**
\`\`\`tsx
// Before: Component re-renders on every parent update
const ProductCard = ({ product, onAddToCart }) => {
  return <div>{product.name}</div>
}

// After: Only re-renders when props change
const ProductCard = React.memo(({ product, onAddToCart }) => {
  return <div>{product.name}</div>
}, (prevProps, nextProps) => {
  return prevProps.product.id === nextProps.product.id
})
\`\`\`

### 2. **useMemo() - Expensive Calculations**
\`\`\`tsx
// Before: Calculation runs on every render
const ProductList = ({ products, filters }) => {
  const filteredProducts = products.filter(p => 
    p.category === filters.category && p.price <= filters.maxPrice
  )
  return <div>{filteredProducts.map(...)}</div>
}

// After: Calculation only when dependencies change
const ProductList = ({ products, filters }) => {
  const filteredProducts = useMemo(() => 
    products.filter(p => 
      p.category === filters.category && p.price <= filters.maxPrice
    ), [products, filters.category, filters.maxPrice]
  )
  return <div>{filteredProducts.map(...)}</div>
}
\`\`\`

### 3. **useCallback() - Function Memoization**
\`\`\`tsx
// Before: New function created on every render
const ProductGrid = ({ products }) => {
  const handleAddToCart = (productId) => {
    // Add to cart logic
  }
  return products.map(product => 
    <ProductCard key={product.id} onAddToCart={handleAddToCart} />
  )
}

// After: Function memoized
const ProductGrid = ({ products }) => {
  const handleAddToCart = useCallback((productId) => {
    // Add to cart logic
  }, [])
  return products.map(product => 
    <ProductCard key={product.id} onAddToCart={handleAddToCart} />
  )
}
\`\`\`

### 4. **Code Splitting with Dynamic Imports**
\`\`\`tsx
// Before: All components loaded upfront
import AdminDashboard from './AdminDashboard'
import ProductManager from './ProductManager'

// After: Load components on-demand
const AdminDashboard = dynamic(() => import('./AdminDashboard'), {
  loading: () => <div>Loading dashboard...</div>
})

const ProductManager = lazy(() => import('./ProductManager'))
\`\`\`

### 5. **Virtual Scrolling for Large Lists**
\`\`\`tsx
// Before: Rendering 10,000 products at once
const ProductList = ({ products }) => {
  return (
    <div>
      {products.map(product => <ProductCard key={product.id} product={product} />)}
    </div>
  )
}

// After: Virtual scrolling with react-window
import { FixedSizeList as List } from 'react-window'

const ProductList = ({ products }) => {
  const Row = ({ index, style }) => (
    <div style={style}>
      <ProductCard product={products[index]} />
    </div>
  )
  
  return (
    <List
      height={600}
      itemCount={products.length}
      itemSize={200}
    >
      {Row}
    </List>
  )
}
\`\`\`

## 📊 Performance Monitoring Implementation

### 1. **Web Vitals Tracking**
\`\`\`tsx
// lib/performance.ts
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

export function trackWebVitals() {
  getCLS(console.log)
  getFID(console.log)
  getFCP(console.log)
  getLCP(console.log)
  getTTFB(console.log)
}
\`\`\`

### 2. **Component Performance Profiler**
\`\`\`tsx
// components/PerformanceProfiler.tsx
import { Profiler } from 'react'

const onRenderCallback = (id, phase, actualDuration) => {
  console.log(`[Performance] ${id} ${phase}: ${actualDuration}ms`)
}

export const PerformanceProfiler = ({ children, id }) => (
  <Profiler id={id} onRender={onRenderCallback}>
    {children}
  </Profiler>
)
\`\`\`

## 🎯 100% Performance Optimization Checklist

### ✅ **Bundle Optimization**
- [ ] Code splitting implemented
- [ ] Tree shaking enabled
- [ ] Dead code elimination
- [ ] Bundle size < 250KB gzipped
- [ ] Critical CSS inlined

### ✅ **Component Optimization**
- [ ] React.memo() for pure components
- [ ] useMemo() for expensive calculations
- [ ] useCallback() for event handlers
- [ ] Proper key props for lists
- [ ] Avoid inline objects/functions

### ✅ **Loading Performance**
- [ ] Lazy loading for routes
- [ ] Image optimization with Next.js Image
- [ ] Preloading critical resources
- [ ] Service worker for caching
- [ ] CDN for static assets

### ✅ **Runtime Performance**
- [ ] Virtual scrolling for large lists
- [ ] Debounced search inputs
- [ ] Optimistic UI updates
- [ ] Background data fetching
- [ ] Memory leak prevention

### ✅ **Monitoring & Analytics**
- [ ] Core Web Vitals tracking
- [ ] Performance budgets set
- [ ] Error boundary implementation
- [ ] Real user monitoring
- [ ] Performance regression alerts

## 🔧 Performance Tools Configuration

### Next.js Bundle Analyzer
\`\`\`javascript
// next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer({
  experimental: {
    optimizeCss: true,
    optimizeImages: true,
  },
})
\`\`\`

### Webpack Performance Budget
\`\`\`javascript
// next.config.js
module.exports = {
  webpack: (config) => {
    config.performance = {
      maxAssetSize: 250000,
      maxEntrypointSize: 250000,
      hints: 'warning'
    }
    return config
  }
}
\`\`\`

## 📈 Performance Metrics Targets

| Metric | Target | Tool |
|--------|--------|------|
| First Contentful Paint | < 1.8s | Lighthouse |
| Largest Contentful Paint | < 2.5s | Web Vitals |
| Cumulative Layout Shift | < 0.1 | Web Vitals |
| First Input Delay | < 100ms | Web Vitals |
| Time to Interactive | < 3.8s | Lighthouse |
| Bundle Size | < 250KB | Bundle Analyzer |

## 🚀 Advanced Optimization Techniques

### 1. **Server-Side Rendering (SSR)**
\`\`\`tsx
// pages/products/[id].tsx
export async function getServerSideProps({ params }) {
  const product = await fetchProduct(params.id)
  return { props: { product } }
}
\`\`\`

### 2. **Static Site Generation (SSG)**
\`\`\`tsx
// pages/products/index.tsx
export async function getStaticProps() {
  const products = await fetchProducts()
  return { 
    props: { products },
    revalidate: 3600 // Revalidate every hour
  }
}
\`\`\`

### 3. **Incremental Static Regeneration (ISR)**
\`\`\`tsx
export async function getStaticProps() {
  return {
    props: { data },
    revalidate: 60, // Regenerate every minute
  }
}
\`\`\`

This comprehensive guide ensures your ecommerce app achieves 100% performance optimization with industry-standard tools and techniques.
