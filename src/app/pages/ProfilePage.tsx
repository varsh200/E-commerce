import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { mockOrders } from '../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Separator } from '../components/ui/separator';
import { User, Package, Heart, ShoppingCart, MapPin, Phone, Mail } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ProfilePage() {
  const { user } = useAuth();
  const { favorites, removeFromFavorites } = useFavorites();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const userOrders = mockOrders.filter((order) => order.userId === user.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <Card className="lg:col-span-1 h-fit">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                <User className="h-12 w-12 text-white" />
              </div>
              <h2 className="text-xl font-bold mb-1">{user.name}</h2>
              <p className="text-sm text-gray-600 mb-4">{user.email}</p>
              <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                {user.role === 'admin' ? 'Admin' : 'Customer'}
              </Badge>
            </div>
            <Separator className="my-6" />
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Package className="h-4 w-4 text-gray-600" />
                <span>{userOrders.length} Orders</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Heart className="h-4 w-4 text-gray-600" />
                <span>{favorites.length} Favorites</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-gray-600" />
                <span className="truncate">{user.email}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-3">
          <Tabs defaultValue="orders" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="orders">My Orders</TabsTrigger>
              <TabsTrigger value="favorites">Favorites</TabsTrigger>
              <TabsTrigger value="account">Account Info</TabsTrigger>
            </TabsList>

            <TabsContent value="orders" className="space-y-4">
              {userOrders.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Package className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
                    <p className="text-gray-600 mb-6">
                      Start shopping to see your orders here
                    </p>
                    <Link to="/products">
                      <Button>Browse Products</Button>
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                userOrders.map((order) => (
                  <Card key={order.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                          <p className="text-sm text-gray-600 mt-1">
                            {order.createdAt.toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                        </div>
                        <Badge
                          variant={
                            order.status === 'delivered'
                              ? 'default'
                              : order.status === 'shipped'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex gap-4">
                            <ImageWithFallback
                              src={item.image}
                              alt={item.productName}
                              className="w-16 h-16 object-cover rounded"
                            />
                            <div className="flex-1">
                              <p className="font-semibold text-sm">{item.productName}</p>
                              <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                              <p className="text-sm font-semibold">
                                ${(item.price * item.quantity).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        ))}
                        <Separator />
                        <div className="flex justify-between items-center">
                          <span className="font-semibold">Total</span>
                          <span className="text-xl font-bold">
                            ${order.totalAmount.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="favorites" className="space-y-4">
              {favorites.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Heart className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
                    <p className="text-gray-600 mb-6">
                      Add products to your favorites to see them here
                    </p>
                    <Link to="/products">
                      <Button>Browse Products</Button>
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favorites.map((product) => (
                    <Card key={product.id}>
                      <Link to={`/products/${product.id}`}>
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="w-full h-48 object-cover rounded-t"
                        />
                      </Link>
                      <CardContent className="p-4">
                        <Badge variant="secondary" className="mb-2">
                          {product.category}
                        </Badge>
                        <Link to={`/products/${product.id}`}>
                          <h3 className="font-semibold mb-2 hover:text-blue-600">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="text-xl font-bold mb-3">
                          ${product.price.toFixed(2)}
                        </p>
                        <Button
                          variant="outline"
                          className="w-full"
                          onClick={() => removeFromFavorites(product.id)}
                        >
                          Remove from Favorites
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="account">
              <Card>
                <CardHeader>
                  <CardTitle>Account Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-4">Personal Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-600">Full Name</label>
                        <p className="font-semibold">{user.name}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Email</label>
                        <p className="font-semibold">{user.email}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Account Type</label>
                        <p className="font-semibold capitalize">{user.role}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Member Since</label>
                        <p className="font-semibold">May 2026</p>
                      </div>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-semibold mb-4">Saved Addresses</h3>
                    <div className="border rounded p-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-gray-600 mt-0.5" />
                        <div>
                          <p className="font-semibold">Home</p>
                          <p className="text-sm text-gray-600">
                            123 Main St, New York, NY 10001
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-semibold mb-4">Statistics</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="border rounded p-4 text-center">
                        <Package className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                        <p className="text-2xl font-bold">{userOrders.length}</p>
                        <p className="text-sm text-gray-600">Total Orders</p>
                      </div>
                      <div className="border rounded p-4 text-center">
                        <Heart className="h-8 w-8 mx-auto mb-2 text-red-600" />
                        <p className="text-2xl font-bold">{favorites.length}</p>
                        <p className="text-sm text-gray-600">Favorites</p>
                      </div>
                      <div className="border rounded p-4 text-center">
                        <ShoppingCart className="h-8 w-8 mx-auto mb-2 text-green-600" />
                        <p className="text-2xl font-bold">
                          $
                          {userOrders
                            .reduce((sum, order) => sum + order.totalAmount, 0)
                            .toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-600">Total Spent</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
