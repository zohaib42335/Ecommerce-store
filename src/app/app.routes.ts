import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth-guard';
import { Login } from './pages/auth/login/login';
import { Cart } from './pages/cart/cart/cart';
import { Checkout } from './pages/checkout/checkout/checkout';
import { OrderHistory } from './pages/orders/order-history/order-history';
import { ProductDetail } from './pages/products/product-detail/product-detail';
import { ProductList } from './pages/products/product-list/product-list';

export const routes: Routes = [
    { path: '', component: ProductList },
{ path: 'product/:id', component: ProductDetail },
{ path: 'cart', component: Cart },
{ path: 'checkout', component: Checkout, canActivate: [AuthGuard] },
{ path: 'orders', component: OrderHistory, canActivate: [AuthGuard] },
{ path: 'login', component: Login }
];
