import { Outlet, Link, useLocation } from 'react-router';
import { ShoppingCart, User, LogOut, Package, LayoutDashboard, Search, Heart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';

export function RootLayout() {
  const { user, logout, isAdmin } = useAuth();
  const { totalItems } = useCart();
  const { favorites } = useFavorites();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b sticky top-0 bg-white z-50 shadow-sm">
        <div className="bg-slate-900 text-white py-2">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between text-sm">
              <p>Welcome to ShopHub - Your one-stop shop for everything!</p>
              {user && (
                <p className="hidden md:block">
                  Hello, {user.name.split(' ')[0]}
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              ShopHub
            </Link>

            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <Input
                  type="search"
                  placeholder="Search for products, brands and more..."
                  className="pl-4 pr-12 h-10 rounded-md"
                />
                <Button size="sm" className="absolute right-0 top-0 h-10 rounded-l-none">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <nav className="flex items-center gap-2">
              <Link to="/products">
                <Button variant={isActive('/products') ? 'default' : 'ghost'} size="sm">
                  Products
                </Button>
              </Link>

              {user && (
                <Link to="/profile" className="relative">
                  <Button variant={isActive('/profile') ? 'default' : 'ghost'} size="sm">
                    <Heart className="h-5 w-5" />
                    {favorites.length > 0 && (
                      <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-red-500">
                        {favorites.length}
                      </Badge>
                    )}
                  </Button>
                </Link>
              )}

              <Link to="/cart" className="relative">
                <Button variant={isActive('/cart') ? 'default' : 'ghost'} size="sm">
                  <ShoppingCart className="h-5 w-5" />
                  {totalItems > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0">
                      {totalItems}
                    </Badge>
                  )}
                </Button>
              </Link>

              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <User className="h-5 w-5 mr-2" />
                      <span className="hidden lg:inline">{user.name.split(' ')[0]}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem asChild>
                      <Link to="/profile" className="cursor-pointer">
                        <User className="h-4 w-4 mr-2" />
                        My Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/orders" className="cursor-pointer">
                        <Package className="h-4 w-4 mr-2" />
                        My Orders
                      </Link>
                    </DropdownMenuItem>
                    {isAdmin && (
                      <DropdownMenuItem asChild>
                        <Link to="/admin" className="cursor-pointer">
                          <LayoutDashboard className="h-4 w-4 mr-2" />
                          Admin Dashboard
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="cursor-pointer text-red-600">
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link to="/login">
                  <Button size="sm">Login</Button>
                </Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t bg-gray-50 mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold mb-4">About ShopHub</h3>
              <p className="text-sm text-gray-600">
                Your trusted online shopping destination for quality products at great prices.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Customer Service</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>Contact Us</li>
                <li>Shipping Info</li>
                <li>Returns</li>
                <li>FAQ</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Quick Links</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li><Link to="/products">All Products</Link></li>
                <li><Link to="/orders">Track Order</Link></li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Categories</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>Electronics</li>
                <li>Fashion</li>
                <li>Sports</li>
                <li>Home & Living</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-gray-600">
            © 2026 ShopHub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
