import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { MOCK_ORDERS, REVENUE_DATA, PRODUCTS } from '../constants';
import { Package, TrendingUp, Users, DollarSign, Settings } from 'lucide-react';
import { Button } from '../components/UI';

const Admin: React.FC = () => {
   return (
      <div className="bg-gray-100 min-h-screen">
         {/* Admin Nav (Simple) */}
         <div className="bg-teal-900 text-white px-8 py-4 flex justify-between items-center">
            <h1 className="font-serif text-xl font-bold">EVOC LABS Admin</h1>
            <div className="flex items-center gap-4 text-sm">
               <span>Store Manager</span>
               <div className="w-8 h-8 rounded-full bg-teal-700 flex items-center justify-center">A</div>
            </div>
         </div>

         <div className="p-8 max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Dashboard Overview</h2>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
               {[
                  { label: 'Total Revenue', value: '$145,230', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
                  { label: 'Active Orders', value: '24', icon: Package, color: 'text-blue-600', bg: 'bg-blue-100' },
                  { label: 'Customers', value: '1,203', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
                  { label: 'Growth', value: '+12.5%', icon: TrendingUp, color: 'text-teal-600', bg: 'bg-teal-100' },
               ].map((stat, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                     <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-lg ${stat.bg}`}>
                           <stat.icon className={stat.color} size={24} />
                        </div>
                     </div>
                     <h3 className="text-gray-500 text-sm font-medium">{stat.label}</h3>
                     <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
               ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

               {/* Chart */}
               <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Revenue Analytics</h3>
                  <div className="h-80 w-full">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={REVENUE_DATA}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} />
                           <XAxis dataKey="name" axisLine={false} tickLine={false} />
                           <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                           <Tooltip
                              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                           />
                           <Bar dataKey="value" fill="#0D9488" radius={[4, 4, 0, 0]} barSize={40} />
                        </BarChart>
                     </ResponsiveContainer>
                  </div>
               </div>

               {/* Recent Orders */}
               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex justify-between items-center mb-6">
                     <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
                     <button className="text-teal-600 text-sm hover:underline">View All</button>
                  </div>
                  <div className="space-y-4">
                     {MOCK_ORDERS.map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                           <div>
                              <p className="font-bold text-gray-900 text-sm">{order.id}</p>
                              <p className="text-gray-500 text-xs">{order.customer}</p>
                           </div>
                           <div className="text-right">
                              <p className="font-medium text-gray-900 text-sm">${order.total.toFixed(2)}</p>
                              <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                    order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                                       'bg-yellow-100 text-yellow-700'
                                 }`}>
                                 {order.status}
                              </span>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>

            {/* Quick Inventory Table Mock */}
            <div className="mt-8 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
               <h3 className="text-lg font-bold text-gray-900 mb-6">Low Inventory Alert</h3>
               <div className="overflow-x-auto">
                  <table className="min-w-full text-left">
                     <thead>
                        <tr className="border-b border-gray-100 text-gray-500 text-sm">
                           <th className="pb-3 font-medium">Product</th>
                           <th className="pb-3 font-medium">Category</th>
                           <th className="pb-3 font-medium">Stock</th>
                           <th className="pb-3 font-medium">Status</th>
                           <th className="pb-3 font-medium text-right">Action</th>
                        </tr>
                     </thead>
                     <tbody>
                        {PRODUCTS.slice(0, 3).map((p) => (
                           <tr key={p.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50">
                              <td className="py-3 text-sm font-medium text-gray-900">{p.name}</td>
                              <td className="py-3 text-sm text-gray-500">{p.category}</td>
                              <td className="py-3 text-sm text-gray-500">12</td>
                              <td className="py-3">
                                 <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded">Low Stock</span>
                              </td>
                              <td className="py-3 text-right">
                                 <button className="text-teal-600 text-sm font-medium hover:text-teal-800">Restock</button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>

         </div>
      </div>
   );
};

export default Admin;