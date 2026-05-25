"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { db } from "@/lib/firebase";
import { collection, onSnapshot } from "firebase/firestore";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
}

export function ProductGrid({ selectedProducts = [], onToggleProduct, selectedId, onSelect }: any) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const items = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          name: data.name || "",
          price: Number(data.price) || 0,
          imageUrl: data.imageUrl || ""
        };
      });
      setProducts(items);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <div className="text-center p-6 text-gray-500">جاري تحميل المنتجات...</div>;
  if (products.length === 0) return <div className="text-center p-6 text-gray-500">لا توجد منتجات حالياً.</div>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4" dir="rtl">
      {products.map((product) => {
        const isSelected = 
          selectedProducts.includes(product.id) || 
          selectedId === product.id ||
          selectedProducts.includes(product.name);

        const handleCardClick = () => {
          if (onToggleProduct) onToggleProduct(product.id);
          if (onSelect) onSelect(product.id);
        };

        return (
          <Card
            key={product.id}
            onClick={handleCardClick}
            className={cn(
              "relative overflow-hidden border rounded-xl cursor-pointer transition-all select-none bg-white",
              isSelected ? "border-black ring-1 ring-black" : "border-gray-200 hover:border-gray-300"
            )}
          >
            <div className="relative aspect-[3/4] w-full bg-gray-100 flex items-center justify-center overflow-hidden">
              {product.imageUrl && product.imageUrl.trim() !== "" ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="text-gray-400 font-medium text-sm md:text-base bg-gray-100 w-full h-full flex items-center justify-center">
                  قريباً
                </div>
              )}
              
              {isSelected && (
