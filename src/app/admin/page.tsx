import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Package, ShoppingCart, Users } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  let totalProducts = 0;
  let featuredProducts = 0;
  let totalOrders = 0;
  let pendingOrders = 0;
  let totalRevenue = { _sum: { total: 0 } };
  let recentOrders: any[] = [];
  let revenueByCategory: any[] = [];

  try {
    const [
      productsCount,
      featuredCount,
      ordersCount,
      pendingCount,
      revenue,
      orders,
      categories,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.product.count({ where: { featured: true } }),
      prisma.order.count(),
      prisma.order.count({ where: { status: "pending" } }),
      prisma.order.aggregate({ _sum: { total: true } }),
      prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { items: true },
      }),
      prisma.product.groupBy({
        by: ["category"],
        _sum: { price: true },
      }),
    ]);

    totalProducts = productsCount;
    featuredProducts = featuredCount;
    totalOrders = ordersCount;
    pendingOrders = pendingCount;
    totalRevenue = revenue as any;
    recentOrders = orders;
    revenueByCategory = categories;
  } catch (error) {
    console.error("Admin dashboard data fetch error:", error);
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-6 w-6 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalProducts}</div>
            <p className="text-xs text-muted-foreground">
              {featuredProducts} featured
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-6 w-6 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalOrders}</div>
            <p className="text-xs text-muted-foreground">
              <Badge variant="destructive">{pendingOrders} pending</Badge>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-6 w-6 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${totalRevenue._sum?.total?.toFixed(0) || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customers</CardTitle>
            <Users className="h-6 w-6 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">+180.1% from last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
          <p className="text-sm text-muted-foreground">
            Latest 5 orders in your store
          </p>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Order #{order.id.slice(-6)}</p>
                    <p className="text-xs text-gray-500">{order.items.length} items</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-green-700">${order.total}</p>
                  <Badge variant={order.status === "pending" ? "destructive" : "default"}>
                    {order.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/admin/products" className="group block p-8 border-2 border-dashed border-gray-300 rounded-2xl hover:border-green-400 hover:bg-green-50 transition">
          <Package className="w-12 h-12 text-gray-400 mx-auto mb-4 group-hover:text-green-600 group-hover:scale-110 transition" />
          <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">Manage Products</h3>
          <p className="text-sm text-gray-500 text-center">Add, edit, delete products</p>
        </Link>

        <Link href="/admin/orders" className="group block p-8 border-2 border-dashed border-gray-300 rounded-2xl hover:border-green-400 hover:bg-green-50 transition">
          <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4 group-hover:text-green-600 group-hover:scale-110 transition" />
          <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">View Orders</h3>
          <p className="text-sm text-gray-500 text-center">Manage customer orders</p>
        </Link>

        <Link href="/admin/customers" className="group block p-8 border-2 border-dashed border-gray-300 rounded-2xl hover:border-green-400 hover:bg-green-50 transition">
          <Users className="w-12 h-12 text-gray-400 mx-auto mb-4 group-hover:text-green-600 group-hover:scale-110 transition" />
          <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">Customers</h3>
          <p className="text-sm text-gray-500 text-center">View customer data</p>
        </Link>
      </div>
    </div>
  );
}
