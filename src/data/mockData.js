// ── Products ──────────────────────────────────────────────
export const products = [
  { id: 1, emoji: '👟', name: 'Air Zoom Pro X', brand: 'Nike', price: 8499, mrp: 12999, discount: 35, category: 'sneakers', rating: 4.7, reviews: 2847, color: '#F0F4FF', badge: 'NEW', sizes: ['UK7','UK8','UK9','UK10','UK11'], colors: ['#111','#fff','#E83A4A'], description: 'Premium running shoe engineered for maximum performance. Zoom Air cushioning for explosive energy return.' },
  { id: 2, emoji: '👗', name: 'Floral Wrap Dress', brand: 'H&M', price: 2299, mrp: 3499, discount: 34, category: 'dresses', rating: 4.5, reviews: 1203, color: '#FFF0F5', badge: 'HOT', sizes: ['XS','S','M','L','XL'], colors: ['#FFB6C1','#98FB98','#87CEEB'], description: 'Effortlessly feminine wrap dress in a dreamy floral print. Perfect for brunch or an evening out.' },
  { id: 3, emoji: '👕', name: 'Oversized Streetwear Tee', brand: 'Zara', price: 1499, mrp: 2199, discount: 32, category: 'tops', rating: 4.6, reviews: 3421, color: '#F5F5F0', badge: 'SALE', sizes: ['S','M','L','XL','XXL'], colors: ['#fff','#222','#4A90D9'], description: 'Drop-shoulder oversized tee in premium 100% cotton. The cornerstone of every streetwear wardrobe.' },
  { id: 4, emoji: '👜', name: 'Vegan Leather Tote', brand: 'Mango', price: 3299, mrp: 5999, discount: 45, category: 'accessories', rating: 4.8, reviews: 892, color: '#FDF5E8', badge: 'BESTSELLER', sizes: ['One Size'], colors: ['#8B6C42','#222','#E8D5B0'], description: 'Sustainable vegan leather tote with gold hardware. Spacious enough for a laptop, stylish enough for anywhere.' },
  { id: 5, emoji: '🥿', name: 'Comfort Platform Loafers', brand: 'Steve Madden', price: 4299, mrp: 6999, discount: 38, category: 'sneakers', rating: 4.4, reviews: 1567, color: '#F0F8F0', badge: null, sizes: ['UK4','UK5','UK6','UK7','UK8'], colors: ['#8B6C42','#000','#fff'], description: 'Classic platform loafers reimagined with cloud-like memory foam insoles for all-day comfort.' },
  { id: 6, emoji: '🧥', name: 'Premium Blazer Set', brand: 'Calvin Klein', price: 7999, mrp: 13999, discount: 43, category: 'tops', rating: 4.9, reviews: 445, color: '#F5F0FF', badge: 'LUXURY', sizes: ['XS','S','M','L','XL'], colors: ['#222','#8B8B8B','#F5EDD6'], description: 'Tailored double-breasted blazer in Italian stretch wool. Sharp, structured, and seriously sophisticated.' },
  { id: 7, emoji: '👒', name: 'Sun Hat Wide Brim', brand: 'Free People', price: 1299, mrp: 1999, discount: 35, category: 'accessories', rating: 4.3, reviews: 789, color: '#FFF8E8', badge: 'SALE', sizes: ['One Size'], colors: ['#D4A853','#8B6C42','#fff'], description: 'Raffia wide-brim sun hat with adjustable chin cord. Your ultimate beach and festival companion.' },
  { id: 8, emoji: '🩱', name: 'Ribbed Crop Bodysuit', brand: 'Bershka', price: 999, mrp: 1699, discount: 41, category: 'tops', rating: 4.5, reviews: 2103, color: '#FFF0F2', badge: 'SALE', sizes: ['XS','S','M','L','XL'], colors: ['#E83A4A','#000','#fff'], description: 'Fitted ribbed bodysuit in stretch modal blend. Tuck-proof, tag-free, and impossibly smooth.' },
  { id: 9, emoji: '👖', name: 'Slim Tapered Chinos', brand: 'GAP', price: 2799, mrp: 3999, discount: 30, category: 'tops', rating: 4.4, reviews: 1890, color: '#F8F5F0', badge: null, sizes: ['28','30','32','34','36'], colors: ['#8B7355','#222','#4A6741'], description: 'Versatile slim-fit chinos in wrinkle-resistant fabric. Goes from the office to the weekend seamlessly.' },
  { id: 10, emoji: '👠', name: 'Block Heel Mules', brand: 'Aldo', price: 3599, mrp: 5499, discount: 34, category: 'sneakers', rating: 4.6, reviews: 678, color: '#FFF0F8', badge: 'HOT', sizes: ['UK4','UK5','UK6','UK7','UK8'], colors: ['#E8C4B0','#222','#D4A853'], description: 'Sculptural block heel mules in buttery smooth suede. Elevated enough for evening, comfy enough for dinner.' },
  { id: 11, emoji: '🧣', name: 'Cashmere Blend Scarf', brand: 'Uniqlo', price: 1899, mrp: 2999, discount: 37, category: 'accessories', rating: 4.7, reviews: 1234, color: '#F0F5FF', badge: null, sizes: ['One Size'], colors: ['#8B9BB0','#C4A882','#E87A7A'], description: '70% cashmere blend scarf in an oversized wrap style. Incredibly soft, naturally temperature-regulating.' },
  { id: 12, emoji: '👚', name: 'Puff Sleeve Mini Dress', brand: 'ASOS', price: 1799, mrp: 2899, discount: 38, category: 'dresses', rating: 4.5, reviews: 956, color: '#F5F0FF', badge: 'NEW', sizes: ['XS','S','M','L'], colors: ['#9B59B6','#E87A7A','#2ECC8B'], description: 'Playful puff-sleeve mini with square neckline in crinkled georgette. Statement party dressing sorted.' },
]

// ── Wishlist Items ─────────────────────────────────────────
export const wishlistItems = [
  { id: 1, emoji: '👟', name: 'Air Force 1 Shadow', brand: 'Nike', price: 7499, origPrice: 8999, priceDrop: true, dropAmt: 1500, intent: 87, color: '#F0F4FF', daysSaved: 12 },
  { id: 2, emoji: '👗', name: 'Midi Slip Dress', brand: 'ZARA', price: 3299, origPrice: 3299, priceDrop: false, dropAmt: 0, intent: 62, color: '#FFF0F5', daysSaved: 5 },
  { id: 3, emoji: '🧥', name: 'Oversized Denim Jacket', brand: "Levi's", price: 4499, origPrice: 6499, priceDrop: true, dropAmt: 2000, intent: 91, color: '#E8F4FF', daysSaved: 21 },
  { id: 4, emoji: '👜', name: 'Mini Crossbody Bag', brand: 'Charles & Keith', price: 2199, origPrice: 2799, priceDrop: false, dropAmt: 0, intent: 74, color: '#FDF5E8', daysSaved: 8 },
]

// ── Cart Items ─────────────────────────────────────────────
export const initialCartItems = [
  { id: 1, emoji: '👟', name: 'Air Zoom Pro X', brand: 'Nike', size: 'UK 9', color: 'Black/White', price: 8499, qty: 1 },
  { id: 2, emoji: '👗', name: 'Floral Wrap Dress', brand: 'H&M', size: 'M', color: 'Pink Floral', price: 2299, qty: 1 },
  { id: 3, emoji: '👕', name: 'Oversized Streetwear Tee', brand: 'Zara', size: 'L', color: 'White', price: 1499, qty: 2 },
]

// ── Dashboard KPIs ─────────────────────────────────────────
export const kpiData = {
  conversionRate: { value: '4.8%', change: '+1.2% from last week', up: true },
  cartAbandonment: { value: '62%', change: '↓ -8% improved', up: true },
  returnRate: { value: '11%', change: '↓ -7% this month', up: true },
  avgSession: { value: '7.4m', change: '+2.1m increase', up: true },
  wishlistConversion: { value: '18%', change: '+5% this month', up: true },
  revenueLift: { value: '₹78L', change: '+28% vs prev period', up: true },
}

export const conversionTrend = [
  { day: 'Mon', rate: 3.2 }, { day: 'Tue', rate: 3.5 },
  { day: 'Wed', rate: 3.8 }, { day: 'Thu', rate: 4.1 },
  { day: 'Fri', rate: 4.3 }, { day: 'Sat', rate: 4.6 },
  { day: 'Sun', rate: 4.8 },
]

export const revenueLiftData = [
  { feature: 'Size AI', lift: 18 },
  { feature: 'Cart Recovery', lift: 24 },
  { feature: 'Wishlist AI', lift: 14 },
  { feature: 'Personalization', lift: 22 },
]

export const wishlistFunnelData = [
  { stage: 'Wishlisted', users: 12000 },
  { stage: 'Notified', users: 8400 },
  { stage: 'Clicked', users: 5600 },
  { stage: 'Added Cart', users: 3200 },
  { stage: 'Purchased', users: 1680 },
]

export const returnRateData = [
  { category: 'Sneakers', rate: 8 },
  { category: 'Tops', rate: 14 },
  { category: 'Dresses', rate: 18 },
  { category: 'Accessories', rate: 5 },
  { category: 'Jackets', rate: 12 },
]

// ── Admin Analytics ────────────────────────────────────────
export const dauData = [
  { week: 'W1', users: 180 }, { week: 'W2', users: 195 },
  { week: 'W3', users: 210 }, { week: 'W4', users: 228 },
  { week: 'W5', users: 245 }, { week: 'W6', users: 261 },
  { week: 'W7', users: 279 }, { week: 'W8', users: 295 },
]

export const channelData = [
  { name: 'Organic', value: 35, color: '#E8526A' },
  { name: 'AI Nudge', value: 28, color: '#D4A853' },
  { name: 'Paid', value: 22, color: '#2ECC8B' },
  { name: 'Referral', value: 15, color: '#7B6FE8' },
]

export const featureScorecard = [
  { feature: 'Wishlist Predictor', lift: 35 },
  { feature: 'Personalization', lift: 28 },
  { feature: 'Cart Recovery', lift: 24 },
  { feature: 'FOMO Triggers', lift: 19 },
  { feature: 'Size Recommender', lift: 18 },
]

export const purchaseFunnel = [
  { label: 'Visited site', pct: 100 },
  { label: 'Viewed product', pct: 62 },
  { label: 'Added to cart', pct: 28 },
  { label: 'Initiated checkout', pct: 18 },
  { label: 'Completed order', pct: 12 },
]

export const categories = ['All', 'Sneakers', 'Tops', 'Dresses', 'Accessories', 'Sale']
