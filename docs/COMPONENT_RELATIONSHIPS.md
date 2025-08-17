# Component Relationship Mapping

## Parent-Child Component Hierarchy

### 1. Authentication Flow
\`\`\`mermaid
graph TD
    A[App Layout] --> B[AuthProvider]
    B --> C[AuthContext]
    C --> D[LoginForm]
    C --> E[SignupForm]
    C --> F[UserMenu]
    C --> G[ProtectedRoute]
    
    G --> H[UserProfile]
    G --> I[OrderHistory]
    G --> J[CartPage]
    
    F --> K[Dropdown Menu]
    K --> L[Profile Link]
    K --> M[Orders Link]
    K --> N[Logout Button]
\`\`\`

### 2. Shopping Cart Flow
\`\`\`mermaid
graph TD
    A[App Layout] --> B[CartProvider]
    B --> C[CartContext]
    C --> D[CartPage]
    C --> E[CartSidebar]
    C --> F[ProductCard]
    C --> G[CheckoutPage]
    
    D --> H[CartItem]
    D --> I[CartSummary]
    
    E --> J[MiniCartItem]
    E --> K[CartTotal]
    
    F --> L[AddToCartButton]
    
    G --> M[OrderSummary]
    G --> N[PaymentForm]
    G --> O[ShippingForm]
\`\`\`

### 3. Product Management Flow
\`\`\`mermaid
graph TD
    A[HomePage] --> B[ProductCatalog]
    B --> C[CategoryGrid]
    B --> D[ProductGrid]
    
    C --> E[CategoryCard]
    
    D --> F[ProductCard]
    F --> G[ProductImage]
    F --> H[ProductInfo]
    F --> I[PriceDisplay]
    F --> J[RatingStars]
    F --> K[AddToCartButton]
    
    L[ProductDetailPage] --> M[ProductGallery]
    L --> N[ProductDetails]
    L --> O[ProductReviews]
    L --> P[RelatedProducts]
    
    N --> Q[ProductSpecs]
    N --> R[ProductDescription]
    N --> S[QuantitySelector]
    N --> T[BuyNowButton]
\`\`\`

### 4. Admin Dashboard Flow
\`\`\`mermaid
graph TD
    A[AdminLayout] --> B[AdminProvider]
    B --> C[AdminGuard]
    C --> D[AdminDashboard]
    C --> E[AdminSidebar]
    C --> F[AdminHeader]
    
    D --> G[StatsCards]
    D --> H[RecentOrders]
    D --> I[AnalyticsCharts]
    
    E --> J[NavigationMenu]
    J --> K[ProductsLink]
    J --> L[OrdersLink]
    J --> M[UsersLink]
    J --> N[SettingsLink]
    
    O[AdminProductsPage] --> P[ProductTable]
    O --> Q[AddProductButton]
    O --> R[ProductFilters]
    
    P --> S[ProductRow]
    S --> T[EditButton]
    S --> U[DeleteButton]
    S --> V[StatusToggle]
\`\`\`

### 5. Notification System Flow
\`\`\`mermaid
graph TD
    A[App Layout] --> B[NotificationProvider]
    B --> C[NotificationContext]
    C --> D[NotificationCenter]
    C --> E[NotificationBell]
    C --> F[ToastContainer]
    
    D --> G[NotificationList]
    G --> H[NotificationItem]
    H --> I[NotificationIcon]
    H --> J[NotificationContent]
    H --> K[NotificationActions]
    
    E --> L[BellIcon]
    E --> M[UnreadBadge]
    E --> N[NotificationDropdown]
    
    F --> O[Toast]
    O --> P[ToastIcon]
    O --> Q[ToastMessage]
    O --> R[ToastClose]
\`\`\`

### 6. Payment Processing Flow
\`\`\`mermaid
graph TD
    A[CheckoutPage] --> B[PaymentSection]
    B --> C[PaymentMethodSelector]
    B --> D[PaymentForm]
    B --> E[OrderSummary]
    
    C --> F[CreditCardOption]
    C --> G[UPIOption]
    C --> H[WalletOption]
    C --> I[CODOption]
    
    D --> J[CardForm]
    D --> K[UPIForm]
    D --> L[WalletForm]
    
    J --> M[CardNumber]
    J --> N[ExpiryDate]
    J --> O[CVV]
    J --> P[CardholderName]
    
    E --> Q[ItemsList]
    E --> R[PriceBreakdown]
    E --> S[TotalAmount]
    E --> T[PlaceOrderButton]
\`\`\`

## Data Flow Relationships

### 1. State Management Flow
\`\`\`mermaid
sequenceDiagram
    participant U as User
    participant C as Component
    participant P as Provider
    participant S as Service
    participant R as Repository
    
    U->>C: User Action
    C->>P: Dispatch Action
    P->>S: Call Service Method
    S->>R: Data Operation
    R-->>S: Return Data
    S-->>P: Update State
    P-->>C: State Change
    C-->>U: UI Update
\`\`\`

### 2. Authentication Flow
\`\`\`mermaid
sequenceDiagram
    participant U as User
    participant L as LoginForm
    participant A as AuthProvider
    participant S as AuthService
    participant R as AuthRepository
    
    U->>L: Enter Credentials
    L->>A: Login Request
    A->>S: Authenticate User
    S->>R: Validate Credentials
    R-->>S: User Data
    S-->>A: Set User State
    A-->>L: Login Success
    L-->>U: Redirect to Dashboard
\`\`\`

### 3. Cart Management Flow
\`\`\`mermaid
sequenceDiagram
    participant U as User
    participant P as ProductCard
    participant C as CartProvider
    participant S as CartService
    participant R as CartRepository
    
    U->>P: Click Add to Cart
    P->>C: Add Item Action
    C->>S: Add Item to Cart
    S->>R: Update Cart Data
    R-->>S: Confirm Update
    S-->>C: Update Cart State
    C-->>P: Show Success Message
    P-->>U: Item Added Feedback
\`\`\`

## Component Dependencies

### High-Level Dependencies
\`\`\`mermaid
graph LR
    A[UI Components] --> B[Context Providers]
    B --> C[Services]
    C --> D[Repositories]
    D --> E[Data Layer]
    
    F[Design Patterns] --> C
    F --> D
    
    G[Validation] --> A
    G --> C
    
    H[Security] --> B
    H --> C
\`\`\`

### Detailed Component Dependencies
\`\`\`mermaid
graph TD
    subgraph "UI Layer"
        A[Pages]
        B[Components]
        C[Layouts]
    end
    
    subgraph "State Management"
        D[AuthProvider]
        E[CartProvider]
        F[NotificationProvider]
        G[AdminProvider]
    end
    
    subgraph "Business Logic"
        H[AuthService]
        I[CartService]
        J[PaymentService]
        K[NotificationService]
    end
    
    subgraph "Data Access"
        L[UserRepository]
        M[ProductRepository]
        N[OrderRepository]
        O[CartRepository]
    end
    
    A --> D
    A --> E
    A --> F
    A --> G
    
    B --> D
    B --> E
    B --> F
    
    C --> D
    C --> F
    
    D --> H
    E --> I
    F --> K
    G --> H
    
    H --> L
    I --> M
    I --> O
    J --> N
    K --> L
\`\`\`

This comprehensive mapping shows how design patterns create clear relationships and solve the complexity issues that existed in the original implementation.
