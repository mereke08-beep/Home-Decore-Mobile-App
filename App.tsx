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
import CartList from './src/components/CartList';
import EmptyCart from './src/components/EmptyCart';
import Checkout from './src/components/Checkout';
import OrderResult from './src/components/OrderResult';
import TrackOrder from './src/components/TrackOrder';
import Profile from './src/components/Profile';
import EditProfile from './src/components/EditProfile';
import MyOrders from './src/components/MyOrders';
import PaymentMethod, { AddCard, SavedCard } from './src/components/PaymentMethod';
import Notification from './src/components/Notification';
import Settings, { PasswordSettings } from './src/components/Settings';
import Help, { CustomerService, Assistant, HelpTab } from './src/components/Help'; // ЖАҢА
import Wishlist, {
  CreateBoard,
  BoardDetail,
  WishNavTab,
} from './src/components/Wishlist';
import { NavTab } from './src/components/BottomNav';
import {
  Product,
  bedProducts,
  sofaProducts,
  kitchenProducts,
  diningProducts,
  deskProducts,
  bestSellerProducts,
  newCollectionProducts,
} from './src/data/products';
import { WishBoard, initialBoards, makeBoard } from './src/data/Wishlist';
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
  | 'livingRoomMenu'
  | 'sofaList'
  | 'sofaProduct'
  | 'kitchenMenu'
  | 'kitchenList'
  | 'kitchenProduct'
  | 'diningMenu'
  | 'diningList'
  | 'diningProduct'
  | 'officeMenu'
  | 'deskList'
  | 'deskProduct'
  | 'bestSellerList'
  | 'bestSellerProduct'
  | 'newCollectionList'
  | 'newCollectionProduct'
  | 'cart'
  | 'checkout'
  | 'orderSuccess'
  | 'orderError'
  | 'trackOrder'
  | 'profile'
  | 'editProfile'
  | 'myOrders'
  | 'paymentMethod'
  | 'addCard'
  | 'notification'
  | 'settings'
  | 'passwordSettings'
  | 'help' // ЖАҢА
  | 'customerService' // ЖАҢА
  | 'assistant' // ЖАҢА
  | 'wishlist'
  | 'wishlistCreate'
  | 'wishlistBoard';

export default function App() {
  const [page, setPage] = useState<Page>('launch');

  // Onboarding аяқталғанда қай бетке өтетінін есте сақтаймыз
  // (Log In басылса 'login', Sign Up басылса 'signup')
  const [afterOnboarding, setAfterOnboarding] = useState<Page>('login');

  // Таңдалған тауар және себет
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<Product[]>([]);

  // Wishlist: board тізімі және ашылған board
  const [boards, setBoards] = useState<WishBoard[]>(initialBoards);
  const [activeBoardId, setActiveBoardId] = useState<string | null>(null);

  // Сақталған карталар (Payment Methods)
  const [cards, setCards] = useState<SavedCard[]>([
    { id: '1', holder: 'Kathryn Murphy', number: '000 000 000 67', expiry: '04/28' },
  ]);

  // User Reviews бетінен артқа қай бетке қайту керек
  const [reviewsBack, setReviewsBack] = useState<Page>('bedProduct');

  // Notification бетінен артқа қай бетке қайту керек
  // (Profile-дан келсе 'profile', Settings-тен келсе 'settings')
  const [notificationBack, setNotificationBack] = useState<Page>('profile');

  // ЖАҢА: Help бетінде қай қойынды ашылатыны ('contact' немесе 'faq')
  const [helpTab, setHelpTab] = useState<HelpTab>('contact');

  const addToCart = (product: Product) => setCart((c) => [...c, product]);

  // Себеттен бір дананы алып тастайды
  const removeFromCart = (product: Product) =>
    setCart((c) => {
      const i = c.findIndex((p) => p.id === product.id);
      if (i === -1) return c;
      return [...c.slice(0, i), ...c.slice(i + 1)];
    });

  // Бөлмелер арасында ауысу (Top Menu беттерінің жоғарғы жолағы)
  const rooms = ['Bedroom', 'Living Room', 'Kitchen', 'Dining Room', 'Office'];
  const goRoom = (room: string) => {
    if (room === 'Bedroom') setPage('bedroomMenu');
    else if (room === 'Living Room') setPage('livingRoomMenu');
    else if (room === 'Kitchen') setPage('kitchenMenu');
    else if (room === 'Dining Room') setPage('diningMenu');
    else if (room === 'Office') setPage('officeMenu');
  };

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
      case 'profile':
        return setPage('profile');
      default:
        return;
    }
  };

  // Wishlist беттеріндегі навигация (жүрек иконкасы қосылған)
  const handleWishNav = (tab: WishNavTab) => {
    if (tab === 'wishlist') return setPage('wishlist');
    return handleNav(tab);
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
          onShopNow={() => setPage('bestSellerList')}
          onNewCollection={() => setPage('newCollectionList')}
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
          rooms={rooms}
          activeRoom="Bedroom"
          onRoomPress={goRoom}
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
          onTabPress={(c) => {
            if (c === 'Living Room') setPage('livingRoomMenu');
          }}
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
          onReviews={() => {
            setReviewsBack('bedProduct');
            setPage('userReviews');
          }}
          onNavPress={handleNav}
        />
      );

    case 'userReviews':
      return (
        <UserReviews
          onBack={() => setPage(reviewsBack)}
          onSearch={() => setPage('search')}
          onNavPress={handleNav}
        />
      );

    // Living Room: категориялар торы
    case 'livingRoomMenu':
      return (
        <BedroomMenu
          title="Living Room"
          rooms={rooms}
          activeRoom="Living Room"
          onRoomPress={goRoom}
          leftTiles={[
            { name: 'Decorative Light', flex: 37 },
            { name: 'Lights', flex: 111 },
            { name: 'Chairs', flex: 60 },
          ]}
          rightTiles={[
            { name: 'Sofa', flex: 62 },
            { name: 'Tables', flex: 60 },
            { name: 'Cupboard', flex: 88 },
          ]}
          onBack={() => setPage('bedroomMenu')}
          onSearch={() => setPage('search')}
          onCategoryPress={(name) => {
            // Әзірге тек Sofa беті бар
            if (name === 'Sofa') setPage('sofaList');
          }}
          onNavPress={handleNav}
        />
      );

    // Дивандар тізімі
    case 'sofaList':
      return (
        <SpecialOffer
          title="Sofa"
          items={sofaProducts}
          filterByCategory={false}
          activeNav="list"
          onTabPress={(c) => {
            if (c === 'Living Room') setPage('livingRoomMenu');
          }}
          onBack={() => setPage('livingRoomMenu')}
          onSearch={() => setPage('search')}
          onProductPress={(p) => {
            setSelectedProduct(p);
            setPage('sofaProduct');
          }}
          onAddToCart={addToCart}
          onNavPress={handleNav}
        />
      );

    // Диванның беті
    case 'sofaProduct':
      return (
        <ProductDetails
          product={selectedProduct ?? sofaProducts[4]}
          title="Sofa"
          activeNav="list"
          onBack={() => setPage('sofaList')}
          onSearch={() => setPage('search')}
          onAddToCart={addToCart}
          onReviews={() => {
            setReviewsBack('sofaProduct');
            setPage('userReviews');
          }}
          onNavPress={handleNav}
        />
      );

    // Kitchen: категориялар торы
    case 'kitchenMenu':
      return (
        <BedroomMenu
          title="Kitchen"
          rooms={rooms}
          activeRoom="Kitchen"
          onRoomPress={goRoom}
          showDecorRow={false}
          leftTiles={[
            { name: 'Auxiliary Furniture', flex: 38 },
            { name: 'Lights', flex: 115 },
            { name: 'Chairs', flex: 120 },
          ]}
          rightTiles={[
            { name: 'Storage', flex: 65 },
            { name: 'Tables', flex: 61 },
            { name: 'Decor', flex: 149 },
          ]}
          onBack={() => setPage('bedroomMenu')}
          onSearch={() => setPage('search')}
          onCategoryPress={(name) => {
            // Әзірге тек Auxiliary Furniture беті бар
            if (name === 'Auxiliary Furniture') setPage('kitchenList');
          }}
          onNavPress={handleNav}
        />
      );

    // Auxiliary furniture тізімі
    case 'kitchenList':
      return (
        <SpecialOffer
          title="Auxiliary Furniture"
          items={kitchenProducts}
          filterByCategory={false}
          activeNav="list"
          onTabPress={(c) => {
            if (c === 'Living Room') setPage('livingRoomMenu');
          }}
          onBack={() => setPage('kitchenMenu')}
          onSearch={() => setPage('search')}
          onProductPress={(p) => {
            setSelectedProduct(p);
            setPage('kitchenProduct');
          }}
          onAddToCart={addToCart}
          onNavPress={handleNav}
        />
      );

    // Wooden Kitchen беті
    case 'kitchenProduct':
      return (
        <ProductDetails
          product={selectedProduct ?? kitchenProducts[4]}
          title="Auxiliary Furniture"
          activeNav="list"
          onBack={() => setPage('kitchenList')}
          onSearch={() => setPage('search')}
          onAddToCart={addToCart}
          onReviews={() => {
            setReviewsBack('kitchenProduct');
            setPage('userReviews');
          }}
          onNavPress={handleNav}
        />
      );

    // Dining Room: категориялар торы
    case 'diningMenu':
      return (
        <BedroomMenu
          title="Dining Room"
          rooms={rooms}
          activeRoom="Dining Room"
          onRoomPress={goRoom}
          showDecorRow={false}
          leftTiles={[
            { name: 'Chairs', flex: 38 },
            { name: 'Storage', flex: 115 },
            { name: 'Dining Tables', flex: 120 },
          ]}
          rightTiles={[
            { name: 'Tables', flex: 65 },
            { name: 'Decorative Light', flex: 61 },
            { name: 'Decor', flex: 149 },
          ]}
          onBack={() => setPage('bedroomMenu')}
          onSearch={() => setPage('search')}
          onCategoryPress={(name) => {
            // Әзірге тек Dining Tables беті бар
            if (name === 'Dining Tables') setPage('diningList');
          }}
          onNavPress={handleNav}
        />
      );

    // Dining Table тізімі
    case 'diningList':
      return (
        <SpecialOffer
          title="Dining Table"
          items={diningProducts}
          filterByCategory={false}
          activeNav="list"
          onTabPress={(c) => {
            if (c === 'Living Room') setPage('livingRoomMenu');
          }}
          onBack={() => setPage('diningMenu')}
          onSearch={() => setPage('search')}
          onProductPress={(p) => {
            setSelectedProduct(p);
            setPage('diningProduct');
          }}
          onAddToCart={addToCart}
          onNavPress={handleNav}
        />
      );

    // Glass Table беті
    case 'diningProduct':
      return (
        <ProductDetails
          product={selectedProduct ?? diningProducts[4]}
          title="Dining Table"
          activeNav="list"
          onBack={() => setPage('diningList')}
          onSearch={() => setPage('search')}
          onAddToCart={addToCart}
          onReviews={() => {
            setReviewsBack('diningProduct');
            setPage('userReviews');
          }}
          onNavPress={handleNav}
        />
      );

    // Office: категориялар торы
    case 'officeMenu':
      return (
        <BedroomMenu
          title="Office"
          rooms={rooms}
          activeRoom="Office"
          onRoomPress={goRoom}
          showDecorRow={false}
          leftTiles={[
            { name: 'Desk', flex: 39 },
            { name: 'Chairs', flex: 114 },
            { name: 'Lights', flex: 120 },
          ]}
          rightTiles={[
            { name: 'Organizers', flex: 132 },
            { name: 'Decor', flex: 148 },
          ]}
          onBack={() => setPage('bedroomMenu')}
          onSearch={() => setPage('search')}
          onCategoryPress={(name) => {
            // Әзірге тек Desk беті бар
            if (name === 'Desk') setPage('deskList');
          }}
          onNavPress={handleNav}
        />
      );

    // Desk тізімі
    case 'deskList':
      return (
        <SpecialOffer
          title="Desk"
          items={deskProducts}
          filterByCategory={false}
          activeNav="list"
          onTabPress={(c) => {
            if (c === 'Living Room') setPage('livingRoomMenu');
          }}
          onBack={() => setPage('officeMenu')}
          onSearch={() => setPage('search')}
          onProductPress={(p) => {
            setSelectedProduct(p);
            setPage('deskProduct');
          }}
          onAddToCart={addToCart}
          onNavPress={handleNav}
        />
      );

    // White Desktop беті
    case 'deskProduct':
      return (
        <ProductDetails
          product={selectedProduct ?? deskProducts[4]}
          title="Desk"
          activeNav="list"
          onBack={() => setPage('deskList')}
          onSearch={() => setPage('search')}
          onAddToCart={addToCart}
          onReviews={() => {
            setReviewsBack('deskProduct');
            setPage('userReviews');
          }}
          onNavPress={handleNav}
        />
      );

    // Best Seller тізімі (Home-дағы Shop Now арқылы)
    case 'bestSellerList':
      return (
        <SpecialOffer
          title="Best Seller"
          items={bestSellerProducts}
          filterByCategory={false}
          activeNav="home"
          onTabPress={(c) => {
            if (c === 'Living Room') setPage('livingRoomMenu');
          }}
          onBack={() => setPage('home')}
          onSearch={() => setPage('search')}
          onProductPress={(p) => {
            setSelectedProduct(p);
            setPage('bestSellerProduct');
          }}
          onAddToCart={addToCart}
          onNavPress={handleNav}
        />
      );

    // Kitchen Cart беті
    case 'bestSellerProduct':
      return (
        <ProductDetails
          product={selectedProduct ?? bestSellerProducts[1]}
          title={(selectedProduct ?? bestSellerProducts[1]).name}
          activeNav="home"
          onBack={() => setPage('bestSellerList')}
          onSearch={() => setPage('search')}
          onAddToCart={addToCart}
          onNavPress={handleNav}
        />
      );

    // New Collection тізімі (Home-дағы New Collection суреті арқылы)
    case 'newCollectionList':
      return (
        <SpecialOffer
          title="New Collection"
          items={newCollectionProducts}
          filterByCategory={false}
          activeNav="home"
          onTabPress={(c) => {
            if (c === 'Living Room') setPage('livingRoomMenu');
          }}
          onBack={() => setPage('home')}
          onSearch={() => setPage('search')}
          onProductPress={(p) => {
            setSelectedProduct(p);
            setPage('newCollectionProduct');
          }}
          onAddToCart={addToCart}
          onNavPress={handleNav}
        />
      );

    // Modern Sofa беті
    case 'newCollectionProduct':
      return (
        <ProductDetails
          product={selectedProduct ?? newCollectionProducts[2]}
          activeNav="home"
          onBack={() => setPage('newCollectionList')}
          onSearch={() => setPage('search')}
          onAddToCart={addToCart}
          onNavPress={handleNav}
        />
      );

    // Профиль -> Edit Profile / My Orders / Payment / Notification / Settings / Help
    case 'profile':
      return (
        <Profile
          onBack={() => setPage('home')}
          onEdit={() => setPage('editProfile')}
          onOrders={() => setPage('myOrders')}
          onPayment={() => setPage('paymentMethod')}
          onNotification={() => {
            setNotificationBack('profile');
            setPage('notification');
          }}
          onSettings={() => setPage('settings')}
          onHelp={() => {
            setHelpTab('contact');
            setPage('help');
          }}
        />
      );

    case 'editProfile':
      return <EditProfile onBack={() => setPage('profile')} />;

    case 'myOrders':
      return <MyOrders onBack={() => setPage('profile')} />;

    // Төлем әдістері: карталар тізімі
    case 'paymentMethod':
      return (
        <PaymentMethod
          cards={cards}
          onBack={() => setPage('profile')}
          onAddCard={() => setPage('addCard')}
        />
      );

    // Жаңа карта қосу
    case 'addCard':
      return (
        <AddCard
          onBack={() => setPage('paymentMethod')}
          onSave={(card) => {
            setCards((c) => [...c, card]);
            setPage('paymentMethod');
          }}
        />
      );

    // Хабарландыру қосқыштары
    case 'notification':
      return <Notification onBack={() => setPage(notificationBack)} />;

    // Settings тізімі
    case 'settings':
      return (
        <Settings
          onBack={() => setPage('profile')}
          onNotification={() => {
            setNotificationBack('settings');
            setPage('notification');
          }}
          onPassword={() => setPage('passwordSettings')}
          onDeleteAccount={() => {
            setCart([]);
            setPage('welcome');
          }}
        />
      );

    // Құпия сөзді өзгерту
    case 'passwordSettings':
      return (
        <PasswordSettings
          onBack={() => setPage('settings')}
          onForgot={() => setPage('forgot')}
        />
      );

    // ЖАҢА: Help & FAQs (FAQ / Contact Us)
    case 'help':
      return (
        <Help
          initialTab={helpTab}
          onBack={() => setPage('profile')}
          onCustomerService={() => setPage('customerService')}
        />
      );

    // ЖАҢА: Customer Service
    case 'customerService':
      return (
        <CustomerService
          onBack={() => {
            setHelpTab('contact');
            setPage('help');
          }}
          onAssistant={() => setPage('assistant')}
          onHelpCenter={() => {
            setHelpTab('faq');
            setPage('help');
          }}
        />
      );

    // ЖАҢА: Assistant чаты
    case 'assistant':
      return <Assistant onBack={() => setPage('customerService')} />;

    // Wishlist: board тізімі (бос болса "Your Wishlist Is Empty")
    case 'wishlist':
      return (
        <Wishlist
          boards={boards}
          onBack={() => setPage('home')}
          onCreate={() => setPage('wishlistCreate')}
          onOpenBoard={(id) => {
            setActiveBoardId(id);
            setPage('wishlistBoard');
          }}
          onNavPress={handleWishNav}
        />
      );

    // Create Your Board
    case 'wishlistCreate':
      return (
        <CreateBoard
          onBack={() => setPage('wishlist')}
          onNext={(name) => {
            setBoards((b) => [...b, makeBoard(name)]);
            setPage('wishlist');
          }}
        />
      );

    // Board ішіндегі тауарлар
    case 'wishlistBoard': {
      const board = boards.find((b) => b.id === activeBoardId);
      if (!board) {
        return (
          <Wishlist
            boards={boards}
            onBack={() => setPage('home')}
            onCreate={() => setPage('wishlistCreate')}
            onOpenBoard={() => {}}
            onNavPress={handleWishNav}
          />
        );
      }
      return (
        <BoardDetail
          board={board}
          onBack={() => setPage('wishlist')}
          onCreate={() => setPage('wishlistCreate')}
          onAddMore={() => setPage('home')}
          onNavPress={handleWishNav}
        />
      );
    }

    // Себет: тауарлар тізімі (себет бос болса "There Are No Items" көрінеді)
    case 'cart':
      // Себет бос болса EmptyCart, әйтпесе тауарлар тізімі
      return cart.length === 0 ? (
        <EmptyCart onBack={() => setPage('home')} onNavPress={handleNav} />
      ) : (
        <CartList
          items={cart}
          onAdd={addToCart}
          onRemove={removeFromCart}
          onClear={() => setCart([])}
          onBack={() => setPage('home')}
          onCheckout={() => setPage('checkout')}
          onNavPress={handleNav}
        />
      );

    // Тапсырысты рәсімдеу
    case 'checkout':
      return (
        <Checkout
          items={cart}
          onBack={() => setPage('cart')}
          onPaid={() => {
            setCart([]);
            setPage('orderSuccess');
          }}
          onFailed={() => setPage('orderError')}
          onNavPress={handleNav}
        />
      );

    // Тапсырыс сәтті
    case 'orderSuccess':
      return (
        <OrderResult
          variant="success"
          onBack={() => setPage('home')}
          onReturnHome={() => setPage('home')}
          onPrimary={() => setPage('trackOrder')}
          onNavPress={handleNav}
        />
      );

    // Төлем өтпеді
    case 'orderError':
      return (
        <OrderResult
          variant="error"
          onBack={() => setPage('checkout')}
          onReturnHome={() => setPage('home')}
          onPrimary={() => setPage('checkout')}
          onNavPress={handleNav}
        />
      );

    // Тапсырысты бақылау
    case 'trackOrder':
      return (
        <TrackOrder
          onBack={() => setPage('orderSuccess')}
          onReturnHome={() => setPage('home')}
          onNavPress={handleNav}
        />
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