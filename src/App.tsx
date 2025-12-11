import { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreens } from './components/OnboardingScreens';
import { LoginScreen } from './components/LoginScreen';
import { OTPScreen } from './components/OTPScreen';
import { LocationScreen } from './components/LocationScreen';
import { HomeScreen } from './components/HomeScreen';
import { CategoryListingScreen } from './components/CategoryListingScreen';
import { ProductListingScreen } from './components/ProductListingScreen';
import { ProductDetailsScreen } from './components/ProductDetailsScreen';
import { CartScreen } from './components/CartScreen';
import { CouponScreen } from './components/CouponScreen';
import { CheckoutScreen } from './components/CheckoutScreen';
import { OrderConfirmationScreen } from './components/OrderConfirmationScreen';
import { OrdersHistoryScreen } from './components/OrdersHistoryScreen';
import { OrderTrackingScreen } from './components/OrderTrackingScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { NotificationsScreen } from './components/NotificationsScreen';
import { HelpSupportScreen } from './components/HelpSupportScreen';
import './styles/globals.css';

export type ScreenType = 
  | 'splash'
  | 'onboarding'
  | 'login'
  | 'otp'
  | 'location'
  | 'home'
  | 'category-listing'
  | 'product-listing'
  | 'product-details'
  | 'cart'
  | 'coupon'
  | 'checkout'
  | 'order-confirmation'
  | 'orders-history'
  | 'order-tracking'
  | 'profile'
  | 'notifications'
  | 'help-support';

export interface NavigationContextType {
  navigate: (screen: ScreenType, data?: any) => void;
  goBack: () => void;
  navigationData: any;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('splash');
  const [navigationHistory, setNavigationHistory] = useState<ScreenType[]>(['splash']);
  const [navigationData, setNavigationData] = useState<any>(null);
  const [cartItems, setCartItems] = useState<any[]>([]);

  useEffect(() => {
    // Simulate splash screen duration
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        navigate('onboarding');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const navigate = (screen: ScreenType, data?: any) => {
    setCurrentScreen(screen);
    setNavigationHistory(prev => [...prev, screen]);
    if (data) {
      setNavigationData(data);
    }
  };

  const goBack = () => {
    if (navigationHistory.length > 1) {
      const newHistory = [...navigationHistory];
      newHistory.pop();
      const previousScreen = newHistory[newHistory.length - 1];
      setCurrentScreen(previousScreen);
      setNavigationHistory(newHistory);
    }
  };

  const navigationContext: NavigationContextType = {
    navigate,
    goBack,
    navigationData
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'onboarding':
        return <OnboardingScreens navigation={navigationContext} />;
      case 'login':
        return <LoginScreen navigation={navigationContext} />;
      case 'otp':
        return <OTPScreen navigation={navigationContext} />;
      case 'location':
        return <LocationScreen navigation={navigationContext} />;
      case 'home':
        return <HomeScreen navigation={navigationContext} cartItems={cartItems} />;
      case 'category-listing':
        return <CategoryListingScreen navigation={navigationContext} />;
      case 'product-listing':
        return <ProductListingScreen navigation={navigationContext} />;
      case 'product-details':
        return <ProductDetailsScreen navigation={navigationContext} cartItems={cartItems} setCartItems={setCartItems} />;
      case 'cart':
        return <CartScreen navigation={navigationContext} cartItems={cartItems} setCartItems={setCartItems} />;
      case 'coupon':
        return <CouponScreen navigation={navigationContext} />;
      case 'checkout':
        return <CheckoutScreen navigation={navigationContext} cartItems={cartItems} />;
      case 'order-confirmation':
        return <OrderConfirmationScreen navigation={navigationContext} />;
      case 'orders-history':
        return <OrdersHistoryScreen navigation={navigationContext} />;
      case 'order-tracking':
        return <OrderTrackingScreen navigation={navigationContext} />;
      case 'profile':
        return <ProfileScreen navigation={navigationContext} />;
      case 'notifications':
        return <NotificationsScreen navigation={navigationContext} />;
      case 'help-support':
        return <HelpSupportScreen navigation={navigationContext} />;
      default:
        return <HomeScreen navigation={navigationContext} cartItems={cartItems} />;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <div className="max-w-[430px] mx-auto bg-white min-h-screen shadow-xl relative">
        {renderScreen()}
      </div>
    </div>
  );
}
