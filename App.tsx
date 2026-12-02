import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import Launch from './src/components/Launch';
import Welcome from './src/components/Welcome';
import Onboarding from './src/components/Onboarding';
import Login from './src/authorization/Login';
import SignUp from './src/authorization/SignUp';
import ForgotPassword from './src/authorization/Forgotpassword';
import SetPassword from './src/authorization/Setpassword';
import Home from './src/components/Home';
import Search from './src/components/Search';
import SpecialOffer from './src/components/SpecialOffer';
import ProductDetails from './src/components/ProductDetails';
import BedroomMenu from './src/components/BedroomMenu';
import UserReviews from './src/components/UserReviews';
import { NavTab } from './src/components/BottomNav';
import { Product, bedProducts } from './src/data/products';
import { colors } from './src/theme';

// Бет түрлері. Жаңа бет қосқанда осында атын қосамыз.
type Page =
  | 'launch'
  | 'welcome'
  | 'onboarding'
  | 'login'
  | 'signup'
  | 'forgot'
  | 'setPassword'
  | 'home'
  | 'search'
  | 'specialOffer'
  | 'productDetails'
  | 'bedroomMenu'
  | 'bedroomList'
  | 'bedProduct'
  | 'userReviews'
  | 'cart';

export default function App() {
  const [page, setPage] = useState<Page>('launch');

  // Onboarding аяқталғанда қай бетке өтетінін есте сақтаймыз
  // (Log In басылса 'login', Sign Up басылса 'signup')
  const [afterOnboarding, setAfterOnboarding] = useState<Page>('login');

  // Таңдалған тауар және себет
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => setCart((c) => [...c, product]);

  // Төменгі навигация батырмалары басылғанда
  const handleNav = (tab: NavTab) => {
    switch (tab) {
      case 'home':
        return setPage('home');
      case 'offers':
        return setPage('specialOffer');
      case 'cart':
        return setPage('cart');
      case 'list':
        return setPage('bedroomMenu');
      // 'profile' беті әзірге жоқ
      default:
        return;
    }
  };

  switch (page) {
    case 'launch':
      return <Launch onFinish={() => setPage('welcome')} />;

    case 'welcome':
      return (
        <Welcome
          onLogin={() => {
            setAfterOnboarding('login');
            setPage('onboarding');
          }}
          onSignUp={() => {
            setAfterOnboarding('signup');
            setPage('onboarding');
          }}
        />
      );

    case 'onboarding':
      return <Onboarding onFinish={() => setPage(afterOnboarding)} />;

    case 'login':
      return (
        <Login
          onBack={() => setPage('welcome')}
          onLogin={() => setPage('home')}
          onSignUp={() => setPage('signup')}
          onForgotPassword={() => setPage('forgot')}
        />
      );

    case 'signup':
      return (
        <SignUp
          onBack={() => setPage('welcome')}
          onSignUp={() => setPage('home')}
          onLogin={() => setPage('login')}
        />
      );

    // Құпия сөзді қалпына келтіру: Login -> forgot -> setPassword -> Login
    case 'forgot':
      return (
        <ForgotPassword
          onBack={() => setPage('login')}
          onNext={() => setPage('setPassword')}
        />
      );

    case 'setPassword':
      return (
        <SetPassword
          onBack={() => setPage('forgot')}
          onReset={() => setPage('login')}
        />
      );

    case 'home':
      return (
        <Home
          onSearch={() => setPage('search')}
          onSpecialOffer={() => setPage('specialOffer')}
          onNavPress={handleNav}
        />
      );

    case 'search':
      return <Search onBack={() => setPage('home')} />;

    case 'specialOffer':
      return (
        <SpecialOffer
          onBack={() => setPage('home')}
          onSearch={() => setPage('search')}
          onProductPress={(p) => {
            setSelectedProduct(p);
            setPage('productDetails');
          }}
          onAddToCart={addToCart}
          onNavPress={handleNav}
        />
      );

    case 'productDetails':
      return (
        <ProductDetails
          product={selectedProduct ?? undefined}
          onBack={() => setPage('specialOffer')}
          onSearch={() => setPage('search')}
          onAddToCart={addToCart}
          onNavPress={handleNav}
        />
      );

    // Top Menu: Bedroom категориялары
    case 'bedroomMenu':
      return (
        <BedroomMenu
          onBack={() => setPage('home')}
          onSearch={() => setPage('search')}
          onCategoryPress={(name) => {
            // Әзірге тек Beds беті бар, қалғандары кейін қосылады
            if (name === 'Beds') setPage('bedroomList');
          }}
          onNavPress={handleNav}
        />
      );

    // Кереуеттер тізімі
    case 'bedroomList':
      return (
        <SpecialOffer
          title="Bedroom"
          items={bedProducts}
          filterByCategory={false}
          activeNav="list"
          onBack={() => setPage('bedroomMenu')}
          onSearch={() => setPage('search')}
          onProductPress={(p) => {
            setSelectedProduct(p);
            setPage('bedProduct');
          }}
          onAddToCart={addToCart}
          onNavPress={handleNav}
        />
      );

    // Кереуеттің беті
    case 'bedProduct':
      return (
        <ProductDetails
          product={selectedProduct ?? bedProducts[4]}
          title="Bedroom"
          activeNav="list"
          onBack={() => setPage('bedroomList')}
          onSearch={() => setPage('search')}
          onAddToCart={addToCart}
          onReviews={() => setPage('userReviews')}
          onNavPress={handleNav}
        />
      );

    case 'userReviews':
      return (
        <UserReviews
          onBack={() => setPage('bedProduct')}
          onSearch={() => setPage('search')}
          onNavPress={handleNav}
        />
      );

    // Себет беті әзірге уақытша (келесі қадамда жасаймыз)
    case 'cart':
      return (
        <View style={styles.temp}>
          <StatusBar style="dark" />
          <Text style={styles.tempText}>Себетте: {cart.length} тауар</Text>
          <Text
            style={[styles.tempText, { marginTop: 16, color: colors.link }]}
            onPress={() => setPage('specialOffer')}
          >
            Артқа
          </Text>
        </View>
      );

    // Белгісіз бет болса уақытша экран
    default:
      return (
        <View style={styles.temp}>
          <StatusBar style="dark" />
          <Text style={styles.tempText}>Бет: {page}</Text>
        </View>
      );
  }
}

const styles = StyleSheet.create({
  temp: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tempText: {
    color: colors.text,
    fontSize: 18,
  },
});
