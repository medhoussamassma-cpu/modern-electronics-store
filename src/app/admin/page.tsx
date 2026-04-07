"use client";

import { useState } from "react";
import { 
  Users, 
  Store, 
  CreditCard, 
  Settings, 
  AlertCircle,
  CheckCircle2,
  MoreVertical,
  Search
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminDashboard() {
  const [stores, setStores] = useState([
    { id: 1, name: "متجر أحمد", owner: "أحمد علي", plan: "pro", status: "نشط", date: "2024-04-01" },
    { id: 2, name: "ملابس الشتاء", owner: "سارة خالد", plan: "free", status: "بانتظار الموافقة", date: "2024-04-05" },
    { id: 3, name: "أحذية رياضية", owner: "محمد محمود", plan: "pro", status: "نشط", date: "2024-04-02" },
  ]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 min-h-screen bg-background p-12 text-white" dir="rtl">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-extrabold mb-2">لوحة تحكم المسؤول</h1>
          <p className="text-gray-400 text-lg">إدارة المنصة والمستخدمين والاشتراكات.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-primary/10 hover:bg-primary/20 text-primary px-6 py-3 rounded-xl font-bold transition-all border border-primary/20 flex items-center gap-2">
            <Settings className="w-5 h-5" />
            إعدادات المنصة
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon={<Users className="w-6 h-6 text-blue-400" />} label="إجمالي المستخدمين" value="1,250" />
        <StatCard icon={<Store className="w-6 h-6 text-purple-400" />} label="إجمالي المتاجر" value="850" />
        <StatCard icon={<CreditCard className="w-6 h-6 text-green-400" />} label="إجمالي الاشتراكات" value="250,000 د.ج" />
        <StatCard icon={<AlertCircle className="w-6 h-6 text-yellow-400" />} label="بانتظار الموافقة" value="12" />
      </div>

      <div className="glass rounded-[2rem] border-white/5 overflow-hidden">
        <div className="p-8 border-b border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <h2 className="text-2xl font-bold">المتاجر الأخيرة</h2>
          <div className="w-full md:w-96 relative group">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="البحث عن متجر أو بائع..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pr-12 pl-4 py-3 focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        <table className="w-full text-right">
          <thead>
            <tr className="bg-white/5 text-gray-400">
              <th className="px-8 py-6 font-medium">المتجر</th>
              <th className="px-8 py-6 font-medium">المالك</th>
              <th className="px-8 py-6 font-medium">الخطة</th>
              <th className="px-8 py-6 font-medium">الحالة</th>
              <th className="px-8 py-6 font-medium">تاريخ الانضمام</th>
              <th className="px-8 py-6 font-medium text-left">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {stores.map((store) => (
              <tr key={store.id} className="hover:bg-white/5 transition-colors">
                <td className="px-8 py-6 font-bold">{store.name}</td>
                <td className="px-8 py-6 text-gray-400">{store.owner}</td>
                <td className="px-8 py-6">
                  <span className={cn(
                    "text-xs px-3 py-1 rounded-full font-bold",
                    store.plan === "pro" ? "bg-primary/20 text-primary border border-primary/20" : "bg-gray-500/10 text-gray-400 border border-white/10"
                  )}>
                    {store.plan.toUpperCase()}
                  </span>
                </td>
                <td className="px-8 py-6">
                  <span className={cn(
                    "text-xs px-3 py-1 rounded-full font-medium flex items-center gap-1 w-fit",
                    store.status === "نشط" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
                  )}>
                    {store.status === "نشط" ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                    {store.status}
                  </span>
                </td>
                <td className="px-8 py-6 text-gray-400">{store.date}</td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2 justify-end">
                    <button className="p-2 hover:bg-white/10 rounded-lg transition-all text-gray-400 hover:text-white">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: any) {
  return (
    <div className="glass p-8 rounded-3xl border-white/5 group hover:border-primary/50 transition-all">
      <div className="p-3 bg-white/5 rounded-2xl w-fit mb-4">{icon}</div>
      <p className="text-gray-400 font-medium mb-1">{label}</p>
      <h3 className="text-3xl font-black">{value}</h3>
    </div>
  );
}