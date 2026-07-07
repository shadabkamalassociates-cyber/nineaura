"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CreditCard, Banknote, CheckCircle } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/data/products";

const checkoutSchema = z.object({
  firstName: z.string().min(2, "Required"),
  lastName: z.string().min(2, "Required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Invalid phone"),
  address: z.string().min(5, "Required"),
  city: z.string().min(2, "Required"),
  state: z.string().min(2, "Required"),
  pincode: z.string().min(6, "Invalid pincode"),
  billingAddress: z.string().optional(),
  billingCity: z.string().optional(),
  billingState: z.string().optional(),
  billingPincode: z.string().optional(),
  paymentMethod: z.enum(["cod", "razorpay"]),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, discount, total, clearCart } = useCart();
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState<"cod" | "razorpay">("cod");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { paymentMethod: "cod" },
  });

  useEffect(() => {
    if (items.length === 0 && !orderPlaced) {
      router.push("/cart");
    }
  }, [items.length, orderPlaced, router]);

  if (items.length === 0 && !orderPlaced) {
    return null;
  }

  const onSubmit = async (data: CheckoutForm) => {
    await new Promise((r) => setTimeout(r, 1500));

    if (data.paymentMethod === "razorpay") {
      // Razorpay integration ready — placeholder for SDK initialization
      console.log("Razorpay checkout would open here", { total, data });
    }

    clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <CheckCircle className="h-16 w-16 text-green-500" />
        <h1 className="font-heading mt-6 text-3xl font-light text-navy">
          Order Placed Successfully!
        </h1>
        <p className="mt-2 text-muted-foreground">
          Thank you for shopping with Nine Aura. You&apos;ll receive a
          confirmation email shortly.
        </p>
        <Button
          className="mt-8 bg-navy text-white"
          onClick={() => router.push("/shop")}
        >
          Continue Shopping
        </Button>
      </section>
    );
  }

  return (
    <>
      <PageHeader title="Checkout" subtitle="Complete your order securely." />

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid gap-12 lg:grid-cols-3"
          >
            <div className="lg:col-span-2 space-y-10">
              <div className="glass-card rounded-2xl p-8">
                <h2 className="font-heading mb-6 text-xl font-medium text-navy">
                  Shipping Address
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" {...register("firstName")} className="mt-1.5" />
                    {errors.firstName && (
                      <p className="mt-1 text-xs text-destructive">{errors.firstName.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" {...register("lastName")} className="mt-1.5" />
                    {errors.lastName && (
                      <p className="mt-1 text-xs text-destructive">{errors.lastName.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" {...register("email")} className="mt-1.5" />
                    {errors.email && (
                      <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" {...register("phone")} className="mt-1.5" />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" {...register("address")} className="mt-1.5" />
                    {errors.address && (
                      <p className="mt-1 text-xs text-destructive">{errors.address.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input id="city" {...register("city")} className="mt-1.5" />
                    {errors.city && (
                      <p className="mt-1 text-xs text-destructive">{errors.city.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input id="state" {...register("state")} className="mt-1.5" />
                    {errors.state && (
                      <p className="mt-1 text-xs text-destructive">{errors.state.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="pincode">Pincode</Label>
                    <Input id="pincode" {...register("pincode")} className="mt-1.5" />
                    {errors.pincode && (
                      <p className="mt-1 text-xs text-destructive">{errors.pincode.message}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-8">
                <div className="mb-6 flex items-center gap-3">
                  <Checkbox
                    id="sameAddress"
                    checked={sameAsShipping}
                    onCheckedChange={(checked) =>
                      setSameAsShipping(checked === true)
                    }
                  />
                  <Label htmlFor="sameAddress">
                    Billing address same as shipping
                  </Label>
                </div>

                {!sameAsShipping && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Label htmlFor="billingAddress">Billing Address</Label>
                      <Input id="billingAddress" {...register("billingAddress")} className="mt-1.5" />
                    </div>
                    <div>
                      <Label htmlFor="billingCity">City</Label>
                      <Input id="billingCity" {...register("billingCity")} className="mt-1.5" />
                    </div>
                    <div>
                      <Label htmlFor="billingState">State</Label>
                      <Input id="billingState" {...register("billingState")} className="mt-1.5" />
                    </div>
                    <div>
                      <Label htmlFor="billingPincode">Pincode</Label>
                      <Input id="billingPincode" {...register("billingPincode")} className="mt-1.5" />
                    </div>
                  </div>
                )}
              </div>

              <div className="glass-card rounded-2xl p-8">
                <h2 className="font-heading mb-6 text-xl font-medium text-navy">
                  Payment Method
                </h2>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={(v) => {
                    if (v) {
                      const method = v as "cod" | "razorpay";
                      setPaymentMethod(method);
                      setValue("paymentMethod", method);
                    }
                  }}
                  className="space-y-4"
                >
                  <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-navy/10 p-4 transition-colors hover:bg-cream">
                    <RadioGroupItem value="cod" />
                    <Banknote className="h-5 w-5 text-gold" />
                    <div>
                      <p className="font-medium text-navy">Cash on Delivery</p>
                      <p className="text-sm text-muted-foreground">
                        Pay when your order arrives
                      </p>
                    </div>
                  </label>
                  <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-navy/10 p-4 transition-colors hover:bg-cream">
                    <RadioGroupItem value="razorpay" />
                    <CreditCard className="h-5 w-5 text-gold" />
                    <div>
                      <p className="font-medium text-navy">
                        Pay Online (Razorpay)
                      </p>
                      <p className="text-sm text-muted-foreground">
                        UPI, Cards, Net Banking — Integration Ready
                      </p>
                    </div>
                  </label>
                </RadioGroup>
              </div>
            </div>

            <div>
              <div className="glass-card sticky top-24 rounded-2xl p-8">
                <h2 className="font-heading text-xl font-medium text-navy">
                  Order Summary
                </h2>

                <div className="mt-6 space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex justify-between text-sm"
                    >
                      <span className="text-muted-foreground">
                        {item.product.name} × {item.quantity}
                      </span>
                      <span>
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <Separator className="my-6" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-green-600">Free</span>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="flex justify-between text-lg font-semibold text-navy">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-6 w-full bg-navy text-white hover:bg-navy-light"
                >
                  {isSubmitting
                    ? "Processing..."
                    : paymentMethod === "razorpay"
                      ? "Pay with Razorpay"
                      : "Place Order (COD)"}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
