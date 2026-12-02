import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PINK = '#F4A896';
const LIGHT = '#FBEDE3';
const LINE = '#FBE3DA';

// =====================================================
// Ортақ тақырып: артқа стрелка + атау
// =====================================================
function Header({ title, onBack }: { title: string; onBack?: () => void }) {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onBack}>
        <Ionicons name="arrow-back" size={22} color="#222" />
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
      <View style={{ width: 22 }} />
    </View>
  );
}

// =====================================================
// 1) Help & FAQs
// =====================================================
export type HelpTab = 'faq' | 'contact';
type Category = 'General' | 'Account' | 'Services';

type HelpProps = {
  initialTab?: HelpTab;
  onBack?: () => void;
  onCustomerService?: () => void;
};

// Контакт тізімі. Басқанда ашылатын сілтемелерді өзіңіздікіне ауыстырыңыз
const contacts = [
  { key: 'service', label: 'Customer Service', icon: 'headset-outline', url: '' },
  { key: 'website', label: 'Website', icon: 'globe-outline', url: 'https://example.com' },
  { key: 'facebook', label: 'Facebook', icon: 'logo-facebook', url: 'https://www.facebook.com' },
  { key: 'whatsapp', label: 'Whatsapp', icon: 'logo-whatsapp', url: 'https://wa.me/' },
  { key: 'instagram', label: 'Instagram', icon: 'logo-instagram', url: 'https://www.instagram.com' },
] as const;

// FAQ деректері (өз мәтініңізге ауыстыруға болады)
const faqs: Record<Category, { q: string; a: string }[]> = {
  General: [
    { q: 'How do I place an order?', a: 'Choose a product, tap Add to Cart, open your cart and press Checkout. Then pick a payment method and confirm the order.' },
    { q: 'How long does delivery take?', a: 'Standard delivery takes 3 to 7 working days depending on your location and the size of the item.' },
    { q: 'Can I track my order?', a: 'Yes. After a successful order, open Track Order to see the current delivery status.' },
    { q: 'What is your return policy?', a: 'You can return most items within 14 days of delivery if they are unused and in the original packaging.' },
    { q: 'Do you offer discounts?', a: 'Check the Special Offer section and your notifications for current promotions and cashback deals.' },
  ],
  Account: [
    { q: 'How do I change my password?', a: 'Go to Profile, Settings, Password Settings, then enter your current and new password.' },
    { q: 'How do I edit my profile?', a: 'Open Profile and tap the pencil icon in the top right corner to change your name, email and phone.' },
    { q: 'I forgot my password. What now?', a: 'Tap Forgot Password on the login screen and follow the steps to set a new one.' },
    { q: 'How do I delete my account?', a: 'Open Profile, Settings, then Delete Account and confirm. This action cannot be undone.' },
    { q: 'How do I add a payment card?', a: 'Go to Profile, Payment Methods and press Add New Card, then fill in the card details.' },
  ],
  Services: [
    { q: 'Do you assemble the furniture?', a: 'Assembly service is available for most large items and can be selected during checkout.' },
    { q: 'Can I get a design consultation?', a: 'Yes. Contact our Customer Service and our assistant will help you choose items for your room.' },
    { q: 'Do you deliver to my city?', a: 'We deliver to most cities. Enter your address at checkout to confirm availability.' },
    { q: 'Is there a warranty?', a: 'Most products include a 12 month warranty against manufacturing defects.' },
    { q: 'How can I contact support?', a: 'Open Help, then Contact Us, and choose Customer Service, WhatsApp or any other channel.' },
  ],
};

export default function Help({ initialTab = 'contact', onBack, onCustomerService }: HelpProps) {
  const [tab, setTab] = useState<HelpTab>(initialTab);
  const [category, setCategory] = useState<Category>('General');
  const [query, setQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [openContact, setOpenContact] = useState<string | null>(null);

  const list = faqs[category].filter((f) =>
    f.q.toLowerCase().includes(query.trim().toLowerCase())
  );

  const onContactPress = (key: string) => {
    if (key === 'service') return onCustomerService?.();
    setOpenContact((cur) => (cur === key ? null : key));
  };

  return (
    <View style={styles.container}>
      <Header title="Help & FAQs" onBack={onBack} />
      <Text style={styles.subtitle}>How Can We Help You?</Text>
      <View style={styles.divider} />

      {/* FAQ / Contact Us қойындылары */}
      <View style={styles.pillRow}>
        <TouchableOpacity
          style={[styles.pill, tab === 'faq' ? styles.pillOn : styles.pillOff]}
          onPress={() => setTab('faq')}
        >
          <Text style={[styles.pillText, tab !== 'faq' && styles.pillTextOff]}>FAQ</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.pill, tab === 'contact' ? styles.pillOn : styles.pillOff]}
          onPress={() => setTab('contact')}
        >
          <Text style={[styles.pillText, tab !== 'contact' && styles.pillTextOff]}>Contact Us</Text>
        </TouchableOpacity>
      </View>

      {tab === 'contact' ? (
        <ScrollView contentContainerStyle={styles.contactList}>
          {contacts.map((c) => (
            <View key={c.key}>
              <TouchableOpacity style={styles.contactRow} onPress={() => onContactPress(c.key)}>
                <View style={styles.iconCircle}>
                  <Ionicons name={c.icon} size={15} color="#222" />
                </View>
                <Text style={styles.contactText}>{c.label}</Text>
                <Ionicons
                  name={openContact === c.key ? 'chevron-up' : 'chevron-down'}
                  size={18}
                  color="#222"
                />
              </TouchableOpacity>
              {openContact === c.key && c.url !== '' && (
                <TouchableOpacity onPress={() => Linking.openURL(c.url)}>
                  <Text style={styles.link}>{c.url}</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </ScrollView>
      ) : (
        <View style={{ flex: 1 }}>
          {/* General / Account / Services */}
          <View style={styles.catRow}>
            {(['General', 'Account', 'Services'] as Category[]).map((c) => (
              <TouchableOpacity
                key={c}
                style={[styles.catPill, category === c ? styles.pillOn : styles.pillOff]}
                onPress={() => {
                  setCategory(c);
                  setOpenFaq(0);
                }}
              >
                <Text style={[styles.catText, category !== c && styles.pillTextOff]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Іздеу */}
          <View style={styles.searchWrap}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#E8C5BA"
              value={query}
              onChangeText={setQuery}
            />
            <View style={styles.filterBtn}>
              <Ionicons name="options-outline" size={14} color="#fff" />
            </View>
          </View>

          <ScrollView contentContainerStyle={{ paddingHorizontal: 22, paddingBottom: 30 }}>
            {list.length === 0 && <Text style={styles.empty}>Nothing found</Text>}
            {list.map((f, i) => {
              const open = openFaq === i;
              return (
                <View key={f.q} style={styles.faqItem}>
                  <TouchableOpacity
                    style={styles.faqHead}
                    onPress={() => setOpenFaq(open ? null : i)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.faqQ, open ? styles.faqQOpen : styles.faqQClosed]}>
                      {f.q}
                    </Text>
                    {open ? (
                      <Ionicons name="chevron-down" size={18} color="#222" />
                    ) : (
                      <Ionicons name="chevron-down-circle" size={20} color={PINK} />
                    )}
                  </TouchableOpacity>
                  {open && <Text style={styles.faqA}>{f.a}</Text>}
                </View>
              );
            })}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

// =====================================================
// 2) Customer Service
// =====================================================
type CustomerServiceProps = {
  onBack?: () => void;
  onAssistant?: () => void;
  onHelpCenter?: () => void;
};

export function CustomerService({ onBack, onAssistant, onHelpCenter }: CustomerServiceProps) {
  const rows = [
    { title: 'How can we help you?', sub: 'Support', onPress: onAssistant },
    { title: 'Help center', sub: 'General Information', onPress: onHelpCenter },
  ];

  return (
    <View style={styles.container}>
      <Header title="Customer Service" onBack={onBack} />
      <Text style={styles.subtitle}>Hello! I'm Here To Assist You</Text>
      <View style={styles.divider} />

      <Text style={styles.paragraph}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent pellentesque congue lorem,
        vel tincidunt tortor placerat a. Proin ac diam quam. Aenean in sagittis magna, ut feugiat
        dolor.
      </Text>

      <View style={{ paddingHorizontal: 22, marginTop: 14 }}>
        {rows.map((r, i) => (
          <TouchableOpacity
            key={r.title}
            style={[styles.csRow, i === 0 && styles.csRowTop]}
            onPress={r.onPress}
            activeOpacity={0.7}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.csTitle}>{r.title}</Text>
              <Text style={styles.csSub}>{r.sub}</Text>
            </View>
            <Ionicons name="arrow-forward-circle" size={22} color={PINK} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// =====================================================
// 3) Assistant: чат
// =====================================================
type Msg = { id: string; from: 'bot' | 'user'; text: string; time: string };

const nowTime = () => {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
};

const initialMessages: Msg[] = [
  { id: '1', from: 'user', text: 'Hello!', time: '14:00' },
  { id: '2', from: 'bot', text: 'How can I help you today?', time: '14:00' },
  {
    id: '3',
    from: 'user',
    text: "I'm looking for a sofa for my living room. Can you recommend something comfortable yet modern?",
    time: '14:01',
  },
  {
    id: '4',
    from: 'bot',
    text: 'Of course, we can find the perfect sofa for you. Do you have a particular style in mind or any color preferences?',
    time: '14:01',
  },
  {
    id: '5',
    from: 'user',
    text: "I'd like something in neutral tones, perhaps dark gray, and with a minimalist design.",
    time: '14:02',
  },
  {
    id: '6',
    from: 'bot',
    text: "We have several options that could fit what you're looking for...",
    time: '14:01',
  },
];

type AssistantProps = { onBack?: () => void };

export function Assistant({ onBack }: AssistantProps) {
  const [messages, setMessages] = useState<Msg[]>(initialMessages);
  const [text, setText] = useState('');
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const scrollDown = () => setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);

  const send = () => {
    const t = text.trim();
    if (!t) return;
    setMessages((m) => [...m, { id: String(Date.now()), from: 'user', text: t, time: nowTime() }]);
    setText('');
    scrollDown();

    // Қарапайым автоматты жауап
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: String(Date.now() + 1),
          from: 'bot',
          text: 'Thank you for your message! Our team will get back to you shortly.',
          time: nowTime(),
        },
      ]);
      scrollDown();
    }, 900);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={22} color="#222" />
        </TouchableOpacity>
        <View style={styles.assistTitleRow}>
          <Ionicons name="headset-outline" size={22} color={PINK} />
          <Text style={[styles.title, { marginLeft: 6 }]}>Assistant</Text>
        </View>
        <View style={{ width: 22 }} />
      </View>
      <Text style={styles.subtitle}>I'm Here To Assist You</Text>
      <View style={styles.divider} />

      <ScrollView
        ref={scrollRef}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: 18, paddingVertical: 14 }}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}
      >
        {messages.map((m) => {
          const bot = m.from === 'bot';
          return (
            <View key={m.id} style={[styles.msgWrap, bot ? styles.msgLeft : styles.msgRight]}>
              <View style={[styles.bubble, bot ? styles.bubbleBot : styles.bubbleUser]}>
                <Text style={styles.bubbleText}>{m.text}</Text>
              </View>
              <Text style={styles.time}>{m.time}</Text>
            </View>
          );
        })}
      </ScrollView>

      {/* Жазу жолағы */}
      <View style={styles.inputBar}>
        <Ionicons name="camera-outline" size={18} color="#999" style={{ marginRight: 8 }} />
        <View style={styles.inputBox}>
          <TextInput
            style={styles.chatInput}
            placeholder="Write Here..."
            placeholderTextColor="#AAA"
            value={text}
            onChangeText={setText}
            onSubmitEditing={send}
            returnKeyType="send"
          />
          <Ionicons name="mic-outline" size={16} color={PINK} style={{ marginRight: 8 }} />
          <TouchableOpacity onPress={send}>
            <Ionicons name="send-outline" size={16} color={PINK} />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

// =====================================================
// Стильдер
// =====================================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  title: { color: PINK, fontSize: 16, fontWeight: '600' },
  subtitle: { textAlign: 'center', fontSize: 12, color: '#222', marginBottom: 12 },
  divider: { height: 1, backgroundColor: LINE, marginHorizontal: 22, marginBottom: 16 },

  // Қойындылар
  pillRow: { flexDirection: 'row', paddingHorizontal: 22, gap: 12, marginBottom: 12 },
  pill: { flex: 1, borderRadius: 14, paddingVertical: 6, alignItems: 'center' },
  pillOn: { backgroundColor: PINK },
  pillOff: { backgroundColor: LIGHT },
  pillText: { fontSize: 10, color: '#fff', fontWeight: '600' },
  pillTextOff: { color: '#E8C5BA' },

  // Contact Us
  contactList: { paddingHorizontal: 26, paddingTop: 14 },
  contactRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  iconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: PINK,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  contactText: { flex: 1, fontSize: 12, color: '#222' },
  link: { fontSize: 11, color: PINK, marginLeft: 40, marginBottom: 14, marginTop: -6 },

  // FAQ
  catRow: { flexDirection: 'row', paddingHorizontal: 22, gap: 8, marginBottom: 10 },
  catPill: { flex: 1, borderRadius: 12, paddingVertical: 4, alignItems: 'center' },
  catText: { fontSize: 9, color: '#fff', fontWeight: '600' },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LIGHT,
    borderRadius: 18,
    marginHorizontal: 22,
    paddingLeft: 14,
    height: 32,
    marginBottom: 12,
  },
  searchInput: { flex: 1, fontSize: 11, color: '#222' },
  filterBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: PINK,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 3,
  },
  empty: { textAlign: 'center', color: '#999', fontSize: 11, marginTop: 20 },
  faqItem: { borderBottomWidth: 1, borderBottomColor: LINE, paddingVertical: 12 },
  faqHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  faqQ: { flex: 1, fontSize: 12, fontWeight: '600', paddingRight: 8 },
  faqQOpen: { color: '#222' },
  faqQClosed: { color: PINK },
  faqA: { fontSize: 8, color: '#444', marginTop: 10, lineHeight: 12 },

  // Customer Service
  paragraph: { fontSize: 8, color: '#333', lineHeight: 12, paddingHorizontal: 22, marginBottom: 6 },
  csRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: LINE,
  },
  csRowTop: { borderTopWidth: 1, borderTopColor: LINE },
  csTitle: { fontSize: 12, color: '#222' },
  csSub: { fontSize: 7, color: '#666', marginTop: 2 },

  // Assistant
  assistTitleRow: { flexDirection: 'row', alignItems: 'center' },
  msgWrap: { marginBottom: 10, maxWidth: '78%' },
  msgLeft: { alignSelf: 'flex-start', alignItems: 'flex-start' },
  msgRight: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  bubble: { borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10 },
  bubbleBot: { backgroundColor: PINK },
  bubbleUser: { backgroundColor: LIGHT },
  bubbleText: { fontSize: 9, color: '#3A1F1A', lineHeight: 13 },
  time: { fontSize: 7, color: '#666', marginTop: 3 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LIGHT,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 28,
  },
  inputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 10,
    height: 28,
  },
  chatInput: { flex: 1, fontSize: 9, color: '#222', paddingVertical: 0 },
});