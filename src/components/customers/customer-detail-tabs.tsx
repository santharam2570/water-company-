"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/components/shared/page-header";
import { formatCurrency } from "@/lib/data/mock-data";
import type { Order, Payment } from "@/lib/types";

type CustomerNotification = {
  id: string;
  message: string;
  time: string;
};

type CustomerDetailTabsProps = {
  orders: Order[];
  payments: Payment[];
  notifications: CustomerNotification[];
  activeSubscriptions: number;
  creditLimit: number;
  outstandingBalance: number;
  creditUsedPercent: number;
};

export function CustomerDetailTabs({
  orders,
  payments,
  notifications,
  activeSubscriptions,
  creditLimit,
  outstandingBalance,
  creditUsedPercent,
}: CustomerDetailTabsProps) {
  return (
    <Card className="shadow-sm">
      <Tabs defaultValue="orders">
        <CardHeader className="pb-0">
          <TabsList className="w-full justify-start h-auto flex-wrap gap-1 bg-transparent p-0">
            <TabsTrigger
              value="orders"
              className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
            >
              Order History
            </TabsTrigger>
            <TabsTrigger value="payments">Payment History</TabsTrigger>
            <TabsTrigger value="balance">Outstanding Balance</TabsTrigger>
            <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>
        </CardHeader>
        <CardContent className="pt-4">
          <TabsContent value="orders" className="mt-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell className="text-muted-foreground">{order.date}</TableCell>
                    <TableCell>{order.items[0]?.product}</TableCell>
                    <TableCell>{order.items[0]?.quantity}</TableCell>
                    <TableCell>{formatCurrency(order.amount)}</TableCell>
                    <TableCell>
                      <StatusBadge status={order.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <button className="text-sm text-primary mt-3 hover:underline">View All Orders</button>
          </TabsContent>
          <TabsContent value="payments" className="mt-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Payment ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Mode</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.id}</TableCell>
                    <TableCell>{payment.date}</TableCell>
                    <TableCell>{formatCurrency(payment.amount)}</TableCell>
                    <TableCell>{payment.mode}</TableCell>
                    <TableCell>
                      <StatusBadge status={payment.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="balance" className="mt-0 space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border p-4">
                <p className="text-xs text-muted-foreground">Total Credit Limit</p>
                <p className="text-lg font-bold mt-1">{formatCurrency(creditLimit)}</p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-xs text-muted-foreground">Used Credit Limit</p>
                <p className="text-lg font-bold mt-1 text-orange-600">
                  {formatCurrency(outstandingBalance)}
                </p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-xs text-muted-foreground">Available Credit</p>
                <p className="text-lg font-bold mt-1 text-emerald-600">
                  {formatCurrency(creditLimit - outstandingBalance)}
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{creditUsedPercent}% Used</span>
              </div>
              <Progress value={creditUsedPercent} className="h-2.5" />
            </div>
          </TabsContent>
          <TabsContent value="subscriptions" className="mt-0">
            <p className="text-sm text-muted-foreground">
              {activeSubscriptions} active subscription(s) for this customer.
            </p>
            <Button variant="link" className="px-0 mt-2" asChild>
              <Link href="/subscriptions">View Subscriptions</Link>
            </Button>
          </TabsContent>
          <TabsContent value="notifications" className="mt-0 space-y-3">
            {notifications.map((n) => (
              <div key={n.id} className="flex gap-3 rounded-lg border p-3">
                <div className="flex-1">
                  <p className="text-sm">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                </div>
              </div>
            ))}
          </TabsContent>
        </CardContent>
      </Tabs>
    </Card>
  );
}
