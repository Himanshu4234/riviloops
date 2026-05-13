"use server";

import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export async function placeOrder(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const firstName = formData.get("firstName") as string;
  const lastName = formData.get("lastName") as string;
  const address = formData.get("address") as string;
  const cartData = JSON.parse(formData.get("cartData") as string || "[]");
  const totalStr = formData.get("total") as string;
  const total = parseFloat(totalStr || "0");

  const shippingAddress = {
    firstName,
    lastName,
    address,
  };

  const { error } = await supabase
    .from("orders")
    .insert({
      user_id: user.id,
      products: cartData,
      total_price: total,
      shipping_address: shippingAddress,
      status: "pending",
    });

  if (error) {
    console.error("Order error:", error);
    redirect("/checkout?error=Could not place order");
  }

  // Redirect to success
  redirect("/success");
}
