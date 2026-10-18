'use client';

import { useState } from 'react';
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query';
import { API } from '../api';

function Orders() {
  const { data: orders, isLoading, isError, error } = useQuery({
    queryKey: ['orders'],
    queryFn: API.products.getOrder,
    staleTime: 60_000,
    gcTime: 300_000,
  });

  if (isLoading) {
    return <p>Loading orders...</p>;
  }

  if (isError) {
    return <p role="alert">Unable to load orders: {error.message}</p>;
  }

  return (
    <main className="min-h-screen p-6 bg-black">
      <h1 className="mb-4 text-2xl font-bold">Orders</h1>

      {orders == null ? (
        <p>No orders found.</p>
      ) : (
        <div className="overflow-x-auto rounded border p-4">
          {orders.order.map((order: any) => (
            <div key={order.id}>
              <h2>Order {order.id}</h2>
                <div className="flex flex-col items-start gap-4">
                    {order.items.map((items:any)=>(
                        <div key={items.id} className="flex flex-col items-start gap-2 border border-black p-2">
                            <p>Product: {items.productName}</p>
                            <p>Quantity: {items.quantity}</p>
                        </div>
                    ))}
                </div>
              <p>Status: {order.status}</p>
              <p>Total: ${order.total}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default function Page() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <Orders />
    </QueryClientProvider>
  );
}