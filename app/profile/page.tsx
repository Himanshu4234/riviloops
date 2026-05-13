import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Package, Clock, Truck, CheckCircle2 } from "lucide-react";

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch past orders
  const { data: orders, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching orders", error);
  }

  return (
    <main className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-300/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <Navbar />

      <section className="max-w-5xl mx-auto px-6 py-16 relative z-10">
        
        {/* Profile Header */}
        <div className="bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-[2rem] shadow-xl border border-white mb-12 flex flex-col md:flex-row items-center gap-8">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-tr from-pink-400 to-purple-500 text-white flex items-center justify-center font-extrabold text-5xl shadow-2xl shadow-pink-200/50">
            {user.email?.charAt(0).toUpperCase()}
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">My Profile</h1>
            <p className="text-gray-500 text-lg">{user.email}</p>
          </div>
        </div>

        {/* Order History */}
        <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
          <Package className="w-7 h-7 text-pink-500" />
          Order History
        </h2>

        {!orders || orders.length === 0 ? (
          <div className="bg-white p-12 rounded-[2rem] text-center shadow-sm border border-gray-100">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700">No orders yet</h3>
            <p className="text-gray-500 mt-2">Looks like you haven't made any purchases yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              // Parse date
              const date = new Date(order.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              });

              // Status styles
              let statusColor = "bg-gray-100 text-gray-600";
              let StatusIcon = Clock;
              if (order.status === "pending") {
                statusColor = "bg-orange-100 text-orange-600";
                StatusIcon = Clock;
              } else if (order.status === "shipped") {
                statusColor = "bg-blue-100 text-blue-600";
                StatusIcon = Truck;
              } else if (order.status === "delivered") {
                statusColor = "bg-green-100 text-green-600";
                StatusIcon = CheckCircle2;
              }

              return (
                <div key={order.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-gray-100 pb-6">
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Order ID: {order.id.split('-')[0]}</p>
                      <p className="font-semibold text-gray-900">{date}</p>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total</p>
                        <p className="font-bold text-lg text-gray-900">₹{parseFloat(order.total_price).toFixed(2)}</p>
                      </div>
                      
                      <div className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-sm ${statusColor}`}>
                        <StatusIcon className="w-4 h-4" />
                        <span className="capitalize">{order.status || 'Pending'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Items List */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-gray-700">Items:</h4>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {order.products && Array.isArray(order.products) && order.products.map((item: any) => (
                        <div key={item.id} className="flex items-center gap-4 bg-gray-50 p-3 rounded-2xl">
                          <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-xl shadow-sm" />
                          <div>
                            <p className="font-semibold text-gray-900 line-clamp-1">{item.title}</p>
                            <p className="text-sm text-gray-500">Qty: {item.quantity} × {item.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
