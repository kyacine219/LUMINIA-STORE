"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { TermsCard } from "./terms-card";
import { ProductGrid } from "./product-grid";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, ShoppingBag, Truck, User, MapPin, Instagram, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const phoneRegex = /^(05|06|07)[0-9]{8}$/;

const formSchema = z.object({
  fullName: z.string().min(3, "Full name is required"),
  phone1: z.string().regex(phoneRegex, "Invalid Algerian format (e.g. 0512345678)"),
  phone2: z.string().optional(),
  location: z.string().min(3, "Wilaya & Commune are required"),
  instagram: z.string().min(2, "Instagram handle is required"),
  notes: z.string().min(5, "Please provide some additional notes"),
  deliveryType: z.enum(["OFFICE", "HOME"], {
    required_error: "Please select a delivery type",
  }),
});

type FormData = z.infer<typeof formSchema>;

export function OrderForm() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      deliveryType: "OFFICE",
    },
  });

  const deliveryType = watch("deliveryType");

  const toggleProduct = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const onSubmit = async (data: FormData) => {
    if (selectedProducts.length === 0) {
      toast({
        title: "Product required",
        description: "Please select at least one dress.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const docRef = await addDoc(collection(db, "orders"), {
        ...data,
        products: selectedProducts,
        status: "pending",
        createdAt: serverTimestamp(),
      });
      setOrderId(docRef.id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Error adding document: ", error);
      toast({
        title: "Submission failed",
        description: "There was an error saving your order. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderId) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full space-y-6 animate-in fade-in zoom-in duration-500">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold font-headline">Order Confirmed!</h1>
          <p className="text-muted-foreground">
            Thank you for choosing Lumina Boutique. Your order has been placed successfully.
          </p>
          <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Tracking ID</p>
            <p className="text-lg font-mono font-bold text-primary mt-1">{orderId}</p>
          </div>
          <p className="text-sm text-muted-foreground italic">
            Save this ID. We will contact you on Instagram or Phone shortly.
          </p>
          <Button 
            className="w-full h-12 rounded-xl text-lg bg-primary hover:bg-primary/90"
            onClick={() => window.location.reload()}
          >
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-8 pb-32 space-y-10">
      <header className="text-center space-y-2">
        <h1 className="text-4xl font-bold font-headline tracking-tight text-primary">LUMINA</h1>
        <p className="text-accent tracking-[0.2em] uppercase text-sm font-medium">Boutique</p>
      </header>

      <section className="space-y-4">
        <TermsCard />
      </section>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
        {/* Section B: Product Selection */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 border-b border-primary/10 pb-2">
            <ShoppingBag className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold font-headline">Select Your Style</h2>
          </div>
          <ProductGrid selectedProducts={selectedProducts} onToggle={toggleProduct} />
          {selectedProducts.length === 0 && (
            <p className="text-xs text-destructive mt-2">Please select at least one item.</p>
          )}
        </section>

        {/* Section C: Customer Info */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 border-b border-primary/10 pb-2">
            <User className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold font-headline">Customer Information</h2>
          </div>
          
          <div className="grid gap-6">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-sm font-semibold">Full Name *</Label>
              <Input
                id="fullName"
                placeholder="Ex: Sarah Benyahia"
                className={cn("h-12 rounded-xl", errors.fullName && "border-destructive")}
                {...register("fullName")}
              />
              {errors.fullName && <p className="text-xs text-destructive">{errors.fullName.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="phone1" className="text-sm font-semibold">Phone Number 1 *</Label>
                <Input
                  id="phone1"
                  type="tel"
                  placeholder="05 / 06 / 07..."
                  className={cn("h-12 rounded-xl", errors.phone1 && "border-destructive")}
                  {...register("phone1")}
                />
                {errors.phone1 && <p className="text-xs text-destructive">{errors.phone1.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone2" className="text-sm font-semibold">WhatsApp / Phone 2 (Optional)</Label>
                <Input
                  id="phone2"
                  type="tel"
                  placeholder="Optional"
                  className="h-12 rounded-xl"
                  {...register("phone2")}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="flex items-center gap-2 text-sm font-semibold">
                <MapPin className="h-4 w-4 text-primary" />
                Wilaya & Commune *
              </Label>
              <Input
                id="location"
                placeholder="Ex: Algiers, Kouba"
                className={cn("h-12 rounded-xl", errors.location && "border-destructive")}
                {...register("location")}
              />
              {errors.location && <p className="text-xs text-destructive">{errors.location.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="instagram" className="flex items-center gap-2 text-sm font-semibold">
                <Instagram className="h-4 w-4 text-primary" />
                Instagram Handle *
              </Label>
              <Input
                id="instagram"
                placeholder="@username"
                className={cn("h-12 rounded-xl", errors.instagram && "border-destructive")}
                {...register("instagram")}
              />
              {errors.instagram && <p className="text-xs text-destructive">{errors.instagram.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes" className="text-sm font-semibold">Additional Notes *</Label>
              <Textarea
                id="notes"
                placeholder="Size details, specific requests..."
                className={cn("min-h-[100px] rounded-xl", errors.notes && "border-destructive")}
                {...register("notes")}
              />
              {errors.notes && <p className="text-xs text-destructive">{errors.notes.message}</p>}
            </div>
          </div>
        </section>

        {/* Section D: Delivery Preferences */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 border-b border-primary/10 pb-2">
            <Truck className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold font-headline">Delivery Preference</h2>
          </div>
          <Card className="rounded-2xl overflow-hidden border-primary/10">
            <CardContent className="p-0">
              <RadioGroup
                defaultValue="OFFICE"
                className="grid grid-cols-2"
                onValueChange={(v) => setValue("deliveryType", v as "OFFICE" | "HOME")}
              >
                <div>
                  <RadioGroupItem value="OFFICE" id="office" className="peer sr-only" />
                  <Label
                    htmlFor="office"
                    className={cn(
                      "flex flex-col items-center justify-center p-6 text-center cursor-pointer border-r border-primary/10 transition-all",
                      deliveryType === "OFFICE" ? "bg-primary text-white" : "hover:bg-primary/5"
                    )}
                  >
                    <span className="font-bold">Bureau</span>
                    <span className="text-xs mt-1 opacity-80">ZR EXPRESS</span>
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="HOME" id="home" className="peer sr-only" />
                  <Label
                    htmlFor="home"
                    className={cn(
                      "flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all",
                      deliveryType === "HOME" ? "bg-primary text-white" : "hover:bg-primary/5"
                    )}
                  >
                    <span className="font-bold">Domicile</span>
                    <span className="text-xs mt-1 opacity-80">Home Delivery</span>
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
          {errors.deliveryType && <p className="text-xs text-destructive">{errors.deliveryType.message}</p>}
        </section>

        {/* Sticky Submit Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-md border-t border-primary/10 z-50">
          <div className="max-w-xl mx-auto">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 transition-all active:scale-95"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Placing Order...
                </>
              ) : (
                "Complete Order"
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
