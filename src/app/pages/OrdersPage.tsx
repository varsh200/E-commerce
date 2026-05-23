import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { mockOrders } from '../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Button } from '../components/ui/button';
import { Package, Truck, CheckCircle, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { OrderTimeline } from '../components/OrderTimeline';

const statusConfig = {
  pending: {
    label: 'Pending',
    variant: 'secondary' as const,
    icon: Clock,
    color: 'text-gray-600'
  },
  processing: {
    label: 'Processing',
    variant: 'default' as const,
    icon: Package,
    color: 'text-blue-600'
  },
  shipped: {
    label: 'Shipped',
    variant: 'default' as const,
    icon: Truck,
    color: 'text-purple-600'
  },
  delivered: {
    label: 'Delivered',
    variant: 'default' as const,
    icon: CheckCircle,
    color: 'text-green-600'
  }
};

export function OrdersPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState(mockOrders);
  const [expandedOrders, setExpandedOrders] = useState<Set<string>>(new Set());

  const toggleOrderExpansion = (orderId: string) => {
    setExpandedOrders((prev) => {
      const next = new Set(prev);
      if (next.has(orderId)) {
        next.delete(orderId);
      } else {
        next.add(orderId);
      }
      return next;
    });
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-md mx-auto">
          <Package className="h-24 w-24 mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold mb-2">No orders yet</h2>
          <p className="text-gray-600 mb-6">
            You haven't placed any orders yet. Start shopping to see your orders here.
          </p>
          <Link to="/products">
            <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
              Browse Products
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => {
          const StatusIcon = statusConfig[order.status].icon;
          const isExpanded = expandedOrders.has(order.id);

          return (
            <Card key={order.id}>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      Placed on {order.createdAt.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <StatusIcon className={`h-5 w-5 ${statusConfig[order.status].color}`} />
                      <Badge variant={statusConfig[order.status].variant}>
                        {statusConfig[order.status].label}
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleOrderExpansion(order.id)}
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5" />
                      ) : (
                        <ChevronDown className="h-5 w-5" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index}>
                      <div className="flex gap-4">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.productName}
                          className="w-20 h-20 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold">{item.productName}</h4>
                          <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                          <p className="text-sm font-semibold mt-1">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                      {index < order.items.length - 1 && <Separator className="mt-4" />}
                    </div>
                  ))}

                  <Separator />

                  <div className="flex flex-col md:flex-row justify-between gap-4">
                    <div className="text-sm">
                      <p className="text-gray-600 mb-1">Delivery Address:</p>
                      <p className="font-semibold">{order.deliveryAddress}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-600 text-sm mb-1">Total Amount</p>
                      <p className="text-2xl font-bold">${order.totalAmount.toFixed(2)}</p>
                      <Badge variant="outline" className="mt-2">
                        {order.paymentStatus === 'completed' ? 'Paid' : 'Pending Payment'}
                      </Badge>
                    </div>
                  </div>

                  {isExpanded && (
                    <>
                      <Separator />
                      <div className="bg-gray-50 p-6 rounded-lg">
                        <h3 className="font-semibold mb-4 flex items-center gap-2">
                          <Truck className="h-5 w-5" />
                          Order Tracking
                        </h3>
                        <OrderTimeline status={order.status} createdAt={order.createdAt} />
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
