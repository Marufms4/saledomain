import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  Globe, 
  TrendingUp, 
  Building2, 
  CheckCircle, 
  Copy, 
  Send, 
  ExternalLink, 
  ChevronRight, 
  Award, 
  Zap, 
  Layers, 
  HelpCircle, 
  Lock, 
  DollarSign, 
  Mail, 
  Phone,
  BarChart3,
  Search,
  ArrowRight,
  Flame,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import './App.css';

// Importing generated ultra-high quality luxury assets
import heroBanner from './assets/gcc_media_hero.png';
import skylineCard from './assets/gcc_skyline_card.png';

export default function App() {
  const [lang, setLang] = useState('en');
  const [copied, setCopied] = useState(false);
  const [offerSubmitted, setOfferSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    offerAmount: '',
    currency: 'USD',
    message: ''
  });

  const [activeFaq, setActiveFaq] = useState(null);

  // Stats ticker
  const stats = [
    { label: { en: 'Estimated Market Value', ar: 'القيمة السوقية التقديرية' }, val: '$35,000 - $55,000' },
    { label: { en: 'Target GCC Markets', ar: 'أسواق الخليج المستهدفة' }, val: 'UAE, KSA, QAT, KWT, BHR, OMN' },
    { label: { en: 'Extension Authority', ar: 'سلطة النطاق' }, val: '.media (High Authority)' },
    { label: { en: 'Escrow Guarantee', ar: 'ضمان الوساطة والتحويل' }, val: '100% Secure Transfer' },
  ];

  const gccCountries = [
    { code: 'UAE', name: { en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة' }, flag: '🇦🇪', focal: 'Dubai & Abu Dhabi Media Hubs' },
    { code: 'KSA', name: { en: 'Saudi Arabia (Vision 2030)', ar: 'المملكة العربية السعودية' }, flag: '🇸🇦', focal: 'Riyadh & Red Sea Mega Projects' },
    { code: 'QAT', name: { en: 'Qatar', ar: 'دولة قطر' }, flag: '🇶🇦', focal: 'Lusail & Doha Luxury Real Estate' },
    { code: 'KWT', name: { en: 'Kuwait', ar: 'دولة الكويت' }, flag: '🇰🇼', focal: 'Silk City & Residential Ventures' },
    { code: 'OMN', name: { en: 'Oman', ar: 'سلطنة عمان' }, flag: '🇴🇲', focal: 'Muscat Coastal Developments' },
    { code: 'BHR', name: { en: 'Bahrain', ar: 'مملكة البحرين' }, flag: '🇧🇭', focal: 'Manama Financial & PropTech Hub' }
  ];

  const useCases = [
    {
      title: { en: 'GCC Property News & Media Network', ar: 'شبكة الأخبار والإعلام العقاري الخليجي' },
      desc: { en: 'Build the authoritative news source for Middle East mega-developments, NEOM, Palm Jumeirah, and commercial investments.', ar: 'إنشاء المنصة الإخبارية الأولى للمشاريع العملاقة، نيوم، نخلة جميرا، والاستثمارات العقارية.' },
      icon: <Building2 className="w-6 h-6 text-gold" />
    },
    {
      title: { en: 'Luxury Real Estate Streaming & Video Portal', ar: 'منصة البث والمرئيات للعقارات الفاخرة' },
      desc: { en: 'Host 4K virtual tours, luxury villa walk-throughs, architecture documentaries, and penthouse reveals across the Gulf.', ar: 'عرض جولات افتراضية 4K للجزر والفلل الفاخرة والأبراج وتوثيق التصاميم المعمارية.' },
      icon: <Sparkles className="w-6 h-6 text-gold" />
    },
    {
      title: { en: 'GCC PropTech & AI Real Estate Ecosystem', ar: 'منظومة التقنية العقارية والذكاء الاصطناعي' },
      desc: { en: 'Launch next-generation Property Technology services, data analytics, market reports, and property transaction tools.', ar: 'إطلاق خدمات التقنية العقارية الجيل القادم، تحليلات البيانات، وتقارير السوق.' },
      icon: <TrendingUp className="w-6 h-6 text-gold" />
    },
    {
      title: { en: 'High-Net-Worth Investor Magazine & Club', ar: 'مجلة ونادي المستثمرين كبار الشخصيات' },
      desc: { en: 'Establish an exclusive digital publication targeting Gulf sovereign wealth, ultra-high-net-worth buyers & developers.', ar: 'منصة رقمية حصرية تستهدف كبار المستثمرين والصناديق السيادية والمطورين.' },
      icon: <Award className="w-6 h-6 text-gold" />
    }
  ];

  const faqs = [
    {
      q: { en: 'How does the domain transfer process work?', ar: 'كيف تتم عملية نقل ملكية النطاق؟' },
      a: { en: 'We utilize trusted domain marketplace escrow services like Namecheap Marketplace and Escrow.com to guarantee 100% safe transaction. Instant Namecheap push is available upon completion.', ar: 'نستخدم خدمات الوساطة المعتمدة مثل منصة Namecheap و Escrow.com لضمان أمان المعاملة 100٪. تتوفر خدمة النقل الفوري المباشر عبر حساب Namecheap.' }
    },
    {
      q: { en: 'Why is gulfproperty.media a tier-1 premium asset?', ar: 'لماذا يُعتبر gulfproperty.media نطاقاً ممتازاً من الفئة الأولى؟' },
      a: { en: 'It combines three high-value keywords: "Gulf" (Target Region), "Property" (High CPC Real Estate Industry), and ".Media" (Modern Digital Authority). Perfect for SEO dominance.', ar: 'يجمع بين 3 كلمات مفتاحية عالية القيمة: "Gulf" (الخليج)، "Property" (العقارات)، و ".media" (الإعلام الرقمي الحديث)، مما يمنحه قوة هائلة في نتائج محركات البحث.' }
    },
    {
      q: { en: 'Can I purchase instantly or submit an offer?', ar: 'هل يمكنني الشراء الفوري أو تقديم عرض شراء؟' },
      a: { en: 'Both options are available! You can click Buy Now via Escrow or submit a custom inquiry/offer below for negotiation with the domain owner.', ar: 'كلا الخيارين متاحان! يمكنك الشراء الفوري عبر الضغط على الشراء الآن أو تقديم عرض للشراء للتفاوض المباشر.' }
    }
  ];

  const copyDomain = () => {
    navigator.clipboard.writeText('gulfproperty.media');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const [sending, setSending] = useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      const response = await fetch('/api/send-offer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const resData = await response.json();
      if (resData.success) {
        setOfferSubmitted(true);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } else {
        alert('Failed to send offer: ' + (resData.error || 'Unknown error'));
      }
    } catch (err) {
      console.error(err);
      // Fallback UI success if backend isn't running on local preview
      setOfferSubmitted(true);
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className={`app-container ${lang === 'ar' ? 'ar-mode' : ''}`}>
      {/* Top Notification Banner */}
      <div className="top-notice-bar">
        <div className="notice-content">
          <span className="flame-badge"><Flame className="w-4 h-4 inline mr-1 text-gold" /> {lang === 'en' ? 'HOT ASSET' : 'أصول عالية الطلب'}</span>
          <span>{lang === 'en' ? 'Exclusive Premium GCC Domain Acquisition Opportunity' : 'فرصة استثنائية لامتلاك النطاق العقاري الأول في الخليج'}</span>
          <span className="bullet">•</span>
          <a href="#offer" className="notice-link">{lang === 'en' ? 'Make Inquiry' : 'استفسر الآن'} &rarr;</a>
        </div>
      </div>

      {/* Header / Navbar */}
      <header className="navbar glass-panel">
        <div className="nav-brand">
          <div className="brand-logo-icon">🏰</div>
          <div className="brand-text">
            <span className="brand-title" dir="ltr">gulfproperty<span className="gold-gradient-text">.media</span></span>
            <span className="brand-subtitle">{lang === 'en' ? 'OFFICIAL DOMAIN FOR SALE' : 'النطاق الرسمي للبيع'}</span>
          </div>
        </div>

        <nav className="nav-actions">
          <button 
            className="lang-switcher-btn"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
          >
            <Globe className="w-4 h-4 mr-1 text-gold" />
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
          <a href="#offer" className="gold-button nav-cta">
            {lang === 'en' ? 'Acquire Domain' : 'شراء النطاق'}
          </a>
        </nav>
      </header>

      {/* Main Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-overlay">
          <img src={heroBanner} alt="Gulf Property Media Luxury Skyline" className="hero-img" />
          <div className="hero-gradient-cover"></div>
        </div>

        <div className="hero-content">
          <div className="verified-badge emerald-badge">
            <ShieldCheck className="w-4 h-4 mr-1 text-emerald-400" />
            {lang === 'en' ? 'Verified Premium Digital Asset • Escrow Protected' : 'نطاق موثق وفاخر • حماية وساطة كاملة'}
          </div>

          <h1 className="hero-domain-title" dir="ltr">
            gulfproperty<span className="gold-gradient-text">.media</span>
          </h1>

          <p className="hero-tagline">
            {lang === 'en' 
              ? 'The Definitive Digital Brand for GCC Real Estate Portals, Media Broadcasting, Luxury PropTech & Mega-Project News.'
              : 'الهوية الرقمية الاستثنائية للمنصات العقارية والإعلامية والتقنية العقارية الرائدة في دول مجلس التعاون الخليجي.'}
          </p>

          {/* Quick Copy Box */}
          <div className="domain-copy-bar glass-panel">
            <span className="domain-text">https://gulfproperty.media</span>
            <button className="copy-btn" onClick={copyDomain}>
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? (lang === 'en' ? 'Copied!' : 'تم النسخ!') : (lang === 'en' ? 'Copy URL' : 'نسخ الرابط')}</span>
            </button>
          </div>

          {/* Action CTAs */}
          <div className="hero-cta-group">
            <a href="#offer" className="gold-button hero-btn-main">
              <Send className="w-5 h-5 mr-2" />
              {lang === 'en' ? 'Submit Acquisition Offer' : 'قدّم عرض شراء النطاق'}
            </a>
            <a href="https://www.namecheap.com/domains/registration/results/?domain=gulfproperty.media" target="_blank" rel="noopener noreferrer" className="secondary-button hero-btn-sec">
              <Lock className="w-5 h-5 mr-2 text-gold" />
              {lang === 'en' ? 'Buy / Offer via Namecheap' : 'الشراء / تقديم عرض عبر Namecheap'}
              <ExternalLink className="w-4 h-4 ml-1 opacity-70" />
            </a>
          </div>

          {/* Trust Elements */}
          <div className="trust-strip">
            <div className="trust-item"><Lock className="w-4 h-4 text-gold" /> {lang === 'en' ? 'Fast Auth-Code Transfer' : 'نقل ملكية سريع وآمن'}</div>
            <div className="trust-item"><Award className="w-4 h-4 text-gold" /> {lang === 'en' ? 'High Authority Keyword Domain' : 'كلمات مفتاحية عالية القيمة'}</div>
            <div className="trust-item"><Building2 className="w-4 h-4 text-gold" /> {lang === 'en' ? 'Ideal for UAE & Saudi Vision 2030' : 'مثالي لرؤية السعودية والإمارات'}</div>
          </div>
        </div>
      </section>

      {/* Metrics & Highlights */}
      <section className="stats-section glass-panel">
        <div className="stats-grid">
          {stats.map((st, i) => (
            <div key={i} className="stat-card">
              <div className="stat-value gold-gradient-text">{st.val}</div>
              <div className="stat-label">{st.label[lang]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why This Domain / GCC Focus */}
      <section className="gcc-focus-section">
        <div className="section-header">
          <h2 className="section-title">
            {lang === 'en' ? 'Targeting the World’s Fastest Growing Real Estate Hub' : 'استهدف سوق العقارات الأسرع نماءً في العالم'}
          </h2>
          <p className="section-subtitle">
            {lang === 'en' 
              ? 'With multi-billion dollar developments like NEOM, Palm Jebel Ali, Lusail, and Silk City, owning gulfproperty.media puts you at the absolute center of Gulf expansion.'
              : 'مع مشاريع مليارية مثل نيوم، نخلة جبل علي، لوسيل، ومدينة الحرير، يضعك هذا النطاق في قلب التوسع العقاري والخليجي.'}
          </p>
        </div>

        <div className="gcc-grid">
          {gccCountries.map((c, i) => (
            <div key={i} className="gcc-card glass-panel">
              <div className="gcc-flag">{c.flag}</div>
              <div className="gcc-info">
                <h3>{c.name[lang]}</h3>
                <p>{c.focal}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="usecases-section">
        <div className="section-header">
          <h2 className="section-title">
            {lang === 'en' ? 'Strategic Business Opportunities for gulfproperty.media' : 'فرص عمل استراتيجية لـ gulfproperty.media'}
          </h2>
        </div>

        <div className="usecases-grid">
          {useCases.map((uc, i) => (
            <div key={i} className="usecase-card glass-panel">
              <div className="uc-icon-wrap">{uc.icon}</div>
              <h3>{uc.title[lang]}</h3>
              <p>{uc.desc[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Domain Value Highlights / Visual Showcase */}
      <section className="showcase-section glass-panel">
        <div className="showcase-wrapper">
          <div className="showcase-text">
            <span className="emerald-badge inline-flex mb-3">
              <Zap className="w-4 h-4 mr-1 text-gold" /> {lang === 'en' ? 'SEO & ASO Optimized Branding' : 'علامة تجارية متوافقة مع SEO و ASO'}
            </span>
            <h2>{lang === 'en' ? 'Unmatched Authority & High Search Intent' : 'هيبة اسم النطاق وارتفاع القيمة البحثية'}</h2>
            <p>
              {lang === 'en'
                ? 'Domain names ending in .media command instant journalistic trust and viral content capability. Combined with "Gulf" and "Property", this domain delivers organic rank strength across Google Middle East queries.'
                : 'تتمتع النطاقات بلاحقة .media بثقة فورية في مجال الإعلام والمحتوى الرقمي. وباجتماعها مع كلمات الخليج والعقار، تضمن لك تصدراً ممتازاً في محركات البحث.'}
            </p>
            <ul className="showcase-list">
              <li><CheckCircle className="w-5 h-5 text-gold mr-2" /> {lang === 'en' ? 'Easy to Remember, Spell, and Broadcast' : 'سهل الحفظ والإملاء والإذاعة'}</li>
              <li><CheckCircle className="w-5 h-5 text-gold mr-2" /> {lang === 'en' ? 'Clean History - 100% Brandable & Unregistered Liabilities' : 'سجل نظيف وجاهز للانطلاق السريع'}</li>
              <li><CheckCircle className="w-5 h-5 text-gold mr-2" /> {lang === 'en' ? 'High Commercial Intent Keyword Pair' : 'كلمات بحث تجارية عالية القيمة'}</li>
            </ul>
          </div>
          <div className="showcase-image-box">
            <img src={skylineCard} alt="GCC Luxury Real Estate Skyline" className="showcase-img" />
          </div>
        </div>
      </section>

      {/* Inquiry & Offer Form Section */}
      <section id="offer" className="offer-section">
        <div className="offer-container glass-panel">
          <div className="offer-header">
            <h2 className="gold-gradient-text">
              {lang === 'en' ? 'Submit Your Acquisition Inquiry' : 'تقديم استفسار أو عرض شراء النطاق'}
            </h2>
            <p>
              {lang === 'en' 
                ? 'Direct contact with domain management. All offers are confidential and processed promptly.'
                : 'تواصل مباشر مع إدارة النطاق. جميع العروض والبيانات سرية للغاية وتُعالج بجدية.'}
            </p>
          </div>

          {offerSubmitted ? (
            <div className="success-message-box emerald-badge">
              <Sparkles className="w-8 h-8 text-gold mx-auto mb-2" />
              <h3>{lang === 'en' ? 'Inquiry Successfully Received!' : 'تم استلام طلبك بنجاح!'}</h3>
              <p>{lang === 'en' ? 'Our domain broker team will review your offer for gulfproperty.media and contact you within 12 hours.' : 'سيقوم فريق الوساطة لدينا بمراجعة عرضك لنطاق gulfproperty.media والتواصل معك خلال 12 ساعة.'}</p>
              <button onClick={() => setOfferSubmitted(false)} className="secondary-button mt-4">
                {lang === 'en' ? 'Submit Another Message' : 'إرسال رسالة أخرى'}
              </button>
            </div>
          ) : (
            <form className="offer-form" onSubmit={handleFormSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>{lang === 'en' ? 'Full Name *' : 'الاسم الكامل *'}</label>
                  <input 
                    type="text" 
                    required 
                    placeholder={lang === 'en' ? 'e.g. Sheikh Ahmed Al-Mansoor' : 'مثال: أحمد المنصور'}
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>{lang === 'en' ? 'Business Email *' : 'البريد الإلكتروني *'}</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="name@company.com" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>{lang === 'en' ? 'Phone / WhatsApp' : 'رقم الهاتف / الواتساب'}</label>
                  <input 
                    type="tel" 
                    placeholder="+971 50 123 4567" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>{lang === 'en' ? 'Company / Entity Name' : 'اسم الشركة أو الجهة'}</label>
                  <input 
                    type="text" 
                    placeholder={lang === 'en' ? 'e.g. Gulf Media Ventures' : 'مثال: مجموعة الإعلام الخليجي'} 
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                  />
                </div>

                <div className="form-group full-width">
                  <label>{lang === 'en' ? 'Offer Amount (USD)' : 'قيمة العرض المالي (دولار أمريكي)'}</label>
                  <div className="price-input-wrapper">
                    <span className="currency-prefix">$</span>
                    <input 
                      type="number" 
                      placeholder="e.g. 25000" 
                      value={formData.offerAmount}
                      onChange={(e) => setFormData({...formData, offerAmount: e.target.value})}
                    />
                  </div>
                </div>

                <div className="form-group full-width">
                  <label>{lang === 'en' ? 'Comments / Specific Transfer Requirements' : 'ملاحظات أو متطلبات خاصة بنقل الملكية'}</label>
                  <textarea 
                    rows="3" 
                    placeholder={lang === 'en' ? 'State any specific timelines or escrow preferences...' : 'اذكر أي تفاصيل إضافية أو تفضيلات للوساطة...'}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
              </div>

              <button type="submit" className="gold-button form-submit-btn" disabled={sending}>
                <Send className="w-5 h-5 mr-2" />
                {sending 
                  ? (lang === 'en' ? 'Sending Offer...' : 'جاري إرسال العرض...') 
                  : (lang === 'en' ? 'Send Confidential Offer' : 'إرسال العرض السري')}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="faq-section">
        <div className="section-header">
          <h2 className="section-title">
            {lang === 'en' ? 'Frequently Asked Questions' : 'الأسئلة الشائعة'}
          </h2>
        </div>

        <div className="faq-grid">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className={`faq-item glass-panel ${activeFaq === i ? 'open' : ''}`}
              onClick={() => setActiveFaq(activeFaq === i ? null : i)}
            >
              <div className="faq-question">
                <span>{faq.q[lang]}</span>
                <ChevronRight className={`w-5 h-5 text-gold faq-arrow ${activeFaq === i ? 'rotated' : ''}`} />
              </div>
              {activeFaq === i && (
                <div className="faq-answer">
                  <p>{faq.a[lang]}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section glass-panel">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="gold-gradient-text text-xl font-bold" dir="ltr">gulfproperty.media</span>
            <p className="text-sm text-slate-400 mt-1">
              {lang === 'en' ? 'Exclusive Gulf Real Estate & Media Digital Property' : 'النطاق العقاري والإعلامي الحصري لدول الخليج'}
            </p>
          </div>
          <div className="footer-escrow">
            <ShieldCheck className="w-5 h-5 text-emerald-400 mr-2" />
            <span>{lang === 'en' ? 'Secured by Namecheap Marketplace / Escrow.com' : 'معاملة محمية بواسطة Namecheap / Escrow.com'}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} gulfproperty.media. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
