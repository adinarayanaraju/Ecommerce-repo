import { z } from "zod"

// User validation schemas
export const loginSchema = z.object({
  email: z.string().email("Invalid email address").min(1, "Email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

export const signupSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters").max(50, "Name too long"),
    email: z.string().email("Invalid email address").min(1, "Email is required"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain uppercase, lowercase, and number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })

// Product validation schemas
export const productSchema = z.object({
  name: z.string().min(1, "Product name is required").max(100, "Name too long"),
  description: z.string().min(10, "Description must be at least 10 characters").max(1000, "Description too long"),
  price: z.number().min(0.01, "Price must be greater than 0").max(999999, "Price too high"),
  category: z.string().min(1, "Category is required"),
  stock: z.number().int().min(0, "Stock cannot be negative"),
  image: z.string().url("Invalid image URL").optional(),
})

// Order validation schemas
export const checkoutSchema = z.object({
  shippingAddress: z.object({
    fullName: z.string().min(2, "Full name is required"),
    address: z.string().min(5, "Address is required"),
    city: z.string().min(2, "City is required"),
    postalCode: z.string().min(3, "Postal code is required"),
    country: z.string().min(2, "Country is required"),
  }),
  paymentMethod: z.enum(["credit_card", "debit_card", "paypal"], {
    errorMap: () => ({ message: "Please select a payment method" }),
  }),
})

// Admin validation schemas
export const couponSchema = z.object({
  code: z.string().min(3, "Coupon code must be at least 3 characters").max(20, "Code too long"),
  discount: z.number().min(1, "Discount must be at least 1%").max(100, "Discount cannot exceed 100%"),
  expiryDate: z.string().min(1, "Expiry date is required"),
  minOrderValue: z.number().min(0, "Minimum order value cannot be negative").optional(),
})

export type LoginInput = z.infer<typeof loginSchema>
export type SignupInput = z.infer<typeof signupSchema>
export type ProductInput = z.infer<typeof productSchema>
export type CheckoutInput = z.infer<typeof checkoutSchema>
export type CouponInput = z.infer<typeof couponSchema>
