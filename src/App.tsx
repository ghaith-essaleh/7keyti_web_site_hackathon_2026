import React, { useState, useRef, useEffect } from 'react';
import { HardHat, Mic, Square, ThumbsUp, HeartHandshake, MessageSquare, ShieldAlert, Send, Filter, Play, ArrowRight, Image as ImageIcon, Volume2 } from 'lucide-react';

type Category = '7adtha' | 'materiel' | 'cnss' | 'nasi7a';
type Lang = 'tn' | 'fr' | 'ar';

interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

interface Post {
  id: string;
  author: string;
  city: string;
  category: Category;
  title: string;
  content: string;
  audioUrl?: string;
  upvotes: number;
  soutienCount: number;
  comments: Comment[];
  createdAt: string;
}

const TRANSLATIONS: Record<Lang, {
  dir: 'ltr' | 'rtl';
  headerTitle: string;
  headerSubtitle: string;
  heroTitle: string;
  heroSubtitle: string;
  enterFeedBtn: string;
  backToSceneBtn: string;
  uploadBgBtn: string;
  choice1: string;
  choice2: string;
  choice3: string;
  choiceFeedback1: string;
  choiceFeedback2: string;
  choiceFeedback3: string;
  formHeading: string;
  titlePlaceholder: string;
  contentPlaceholder: string;
  recordBtn: string;
  stopBtn: string;
  publishBtn: string;
  filterAll: string;
  micBlockedAlert: string;
  defaultVoiceTitle: string;
  now: string;
  legalTitle: string;
  legalStep1: string;
  legalStep2: string;
  importantBtn: string;
  supportBtn: string;
  commentsLabel: string;
  commentPlaceholder: string;
  categories: Record<Category, string>;
}> = {
  tn: {
    dir: 'ltr',
    headerTitle: '7KEYTI — حكايتي',
    headerSubtitle: 'Sout el Benney fil Chantier — Sout el Chara3',
    heroTitle: '7KEYTI — حكايتي',
    heroSubtitle: 'Sout el Benney fil Chantier — Sout el Chara3',
    enterFeedBtn: 'Dkhol lel Feed (7keyet)',
    backToSceneBtn: 'Chouf el Scene',
    uploadBgBtn: '🖼️ 7ot Taswiret el Chera3',
    choice1: '⚠️ 7adtha fil chantier — t3awen khouk?',
    choice2: '📄 CNSS w 7ou9ou9 — t-declari?',
    choice3: '🎙️ Sajjel Vocal',
    choiceFeedback1: '3awent khouk fel chantier! (+15 Community Trust, -20 Time/Energy)',
    choiceFeedback2: 'Tlabt declaration lel CNSS/CNAM! (+20 Community Trust, -15 Budget)',
    choiceFeedback3: '7allit el micro besh t-sajjel vocal anonyme!',
    formHeading: '✍️ A7ki chsarlek (esmek yab9a makhfi)',
    titlePlaceholder: '3onwen 9sir (ex: Ti7a men échafaudage, na9s casque...)',
    contentPlaceholder: 'Ekteb 7keytek hne wala sajjelha b\'soutek...',
    recordBtn: 'Sajjel Vocal',
    stopBtn: 'Wa9ef el Tasjil...',
    publishBtn: 'Habbet el 7keya',
    filterAll: 'El Kol',
    micBlockedAlert: 'El micro mbloki fil navigateur. A3ti el permission lel micro fou9!',
    defaultVoiceTitle: '7keya b\'sout el benney 🎙️',
    now: 'Tawa',
    legalTitle: 'Chnowa ta3mel bech ma tdhaya3ch 7a9ek:',
    legalStep1: '1. Otlob certificat médical initial mel sbitar fih "Accident de travail".',
    legalStep2: '2. El 3arf majbour y\'declari lel CNSS/CNAM fi 48 se3a (ken rfedh, tnajem t\'declari wa7dek).',
    importantBtn: '7keya Mohemma',
    supportBtn: 'Rabi m3ak',
    commentsLabel: 'Ta3li9at',
    commentPlaceholder: 'A3ti nasi7a l\'khouk el benney...',
    categories: {
      '7adtha': '⚠️ 7adtha fil chantier',
      'materiel': '👷‍♂️ Machekel Matériel / EPI',
      'cnss': '📄 CNSS w 7ou9ou9',
      'nasi7a': '💡 Nasi7a l\'khouya',
    },
  },
  fr: {
    dir: 'ltr',
    headerTitle: '7KEYTI — Mon Histoire',
    headerSubtitle: 'La voix de l\'ouvrier sur le chantier — Scène de rue',
    heroTitle: '7KEYTI — Mon Histoire',
    heroSubtitle: 'La voix de l\'ouvrier sur le chantier — La voix de la rue',
    enterFeedBtn: 'Accéder au Feed',
    backToSceneBtn: 'Voir la Scène',
    uploadBgBtn: '🖼️ Charger Image Scène',
    choice1: '⚠️ Accident de chantier — aider ton collègue ?',
    choice2: '📄 CNSS et Droits — déclarer ?',
    choice3: '🎙️ Enregistrer Vocal',
    choiceFeedback1: 'Tu as aidé ton collègue ! (+15 Confiance, -20 Temps/Énergie)',
    choiceFeedback2: 'Démarche CNSS/CNAM lancée ! (+20 Confiance, -15 Budget)',
    choiceFeedback3: 'Micro ouvert pour un témoignage vocal anonyme !',
    formHeading: '✍️ Raconte ce qui s\'est passé (identité masquée)',
    titlePlaceholder: 'Titre court (ex : Chute d\'échafaudage, manque de casque...)',
    contentPlaceholder: 'Écris ton histoire ici ou enregistre-la avec ta voix...',
    recordBtn: 'Enregistrer Vocal',
    stopBtn: 'Arrêter...',
    publishBtn: 'Publier l\'histoire',
    filterAll: 'Tout',
    micBlockedAlert: 'Le micro est bloqué dans le navigateur. Autorise l\'accès au micro en haut !',
    defaultVoiceTitle: 'Témoignage vocal 🎙️',
    now: 'À l\'instant',
    legalTitle: 'Que faire pour protéger tes droits :',
    legalStep1: '1. Demande un certificat médical initial à l\'hôpital mentionnant « Accident de travail ».',
    legalStep2: '2. L\'employeur doit déclarer à la CNSS/CNAM sous 48h (s\'il refuse, tu peux déclarer toi-même).',
    importantBtn: 'Important',
    supportBtn: 'Soutien',
    commentsLabel: 'Commentaires',
    commentPlaceholder: 'Donne un conseil à ton collègue...',
    categories: {
      '7adtha': '⚠️ Accident de chantier',
      'materiel': '👷‍♂️ Problème Matériel / EPI',
      'cnss': '📄 CNSS et Droits',
      'nasi7a': '💡 Conseil entre collègues',
    },
  },
  ar: {
    dir: 'rtl',
    headerTitle: 'حكايتي — 7KEYTI',
    headerSubtitle: 'صوت البناي في الحضيرة — صوت الشارع',
    heroTitle: '7KEYTI — حكايتي',
    heroSubtitle: 'صوت البناي في الحضيرة — صوت الشارع',
    enterFeedBtn: 'ادخل إلى القصص',
    backToSceneBtn: 'شاهد المشهد',
    uploadBgBtn: '🖼️ اختر صورة الخلفية',
    choice1: '⚠️ حادث في الحضيرة — تعاون خوك؟',
    choice2: '📄 الضمان الاجتماعي والحقوق — تصرّح؟',
    choice3: '🎙️ سجّل صوت',
    choiceFeedback1: 'عاونت خوك في الحضيرة! (+15 ثقة، -20 وقت/طاقة)',
    choiceFeedback2: 'بدأت إجراءات التصريح بالـ CNSS/CNAM! (+20 ثقة، -15 ميزانية)',
    choiceFeedback3: 'الميكرو حاضر لتسجيل شهادة صوتية سرّية!',
    formHeading: '✍️ احكي شنوة صارلك (اسمك يبقى مخفي)',
    titlePlaceholder: 'عنوان قصير (مثال: طيحة من السقالة، نقص كاسك...)',
    contentPlaceholder: 'اكتب حكايتك هنا والا سجّلها بصوتك...',
    recordBtn: 'سجّل صوت',
    stopBtn: 'وقّف التسجيل...',
    publishBtn: 'هبّط الحكاية',
    filterAll: 'الكل',
    micBlockedAlert: 'الميكرو مسكّر في المتصفح. أعطي الإذن للميكرو من الفوق!',
    defaultVoiceTitle: 'حكاية بصوت البناي 🎙️',
    now: 'توا',
    legalTitle: 'شنوة تعمل باش ما تضيّعش حقّك:',
    legalStep1: '1. اطلب شهادة طبية أولية من السبيطار مكتوب فيها "حادث شغل".',
    legalStep2: '2. العرف مجبور يصرّح للـ CNSS/CNAM في 48 ساعة (كان رفض، تنجم تصرّح وحدك).',
    importantBtn: 'حكاية مهمة',
    supportBtn: 'ربي معاك',
    commentsLabel: 'تعليقات',
    commentPlaceholder: 'أعطي نصيحة لخوك البناي...',
    categories: {
      '7adtha': '⚠️ حادث في الحضيرة',
      'materiel': '👷‍♂️ مشاكل المعدات / الحماية',
      'cnss': '📄 الضمان الاجتماعي والحقوق',
      'nasi7a': '💡 نصيحة لخويا',
    },
  },
};

const CATEGORY_STYLES: Record<Category, { color: string; bg: string }> = {
  '7adtha': { color: '#b91c1c', bg: '#fee2e2' },
  'materiel': { color: '#b45309', bg: '#fef3c7' },
  'cnss': { color: '#1d4ed8', bg: '#dbeafe' },
  'nasi7a': { color: '#15803d', bg: '#dcfce7' },
};

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    author: 'Benney_Sousse_42',
    city: 'Sousse',
    category: '7adtha',
    title: 'Ta7 biya l\'échafaudage 3al 3lou w el 3arf ma habbech y\'declari',
    content: 'L\'youm sba7 konna nekhdmou fi 2ème étage, el madriya mta3 l\'échafaudage tkassret biya. الحمد لله جات في يدي برك، أما كي طلبت من العرف ورقة السبيطار و CNAM قالي ما نجمش نديكلاريك.',
    upvotes: 34,
    soutienCount: 28,
    createdAt: '2 swaye3 l\'teli',
    comments: [
      { id: 'c1', author: 'Ouvrier_Tunis_09', text: 'Rabi yechfik khouya! Emchi lel sbitar l\'3oumoumi w a3mel certificat médical initial fih accident de travail, hadhaka 7a9ek.', createdAt: '1 se3a l\'teli' }
    ]
  },
  {
    id: '2',
    author: 'Maçon_Sfax_17',
    city: 'Sfax',
    category: 'materiel',
    title: 'Nekhdmou bla casque w bla sabbat sécurité',
    content: 'El chantier m3abbi bel 7did w el brique yti7 men fou9, w ki nes2lou 3la casques y9ouloulek "ma 3andnech budget". 7yetna mouch rkhisa ya jme3a.',
    upvotes: 51,
    soutienCount: 40,
    createdAt: '5 swaye3 l\'teli',
    comments: []
  },
  {
    id: '3',
    author: '3amel_Bizerte_88',
    city: 'Bizerte',
    category: 'nasi7a',
    title: 'Thabtou mel khyout mta3 el dhaw 9bal ma t’sob el dala',
    content: 'Nasi7a l\'khouwati: dima thabtou elli el rallonge mouch majrou7a w ba3ida 3al me2, saret 9odemi 7adtha khayba el jem3a li fetet.',
    upvotes: 63,
    soutienCount: 45,
    createdAt: '1 nhar l\'teli',
    comments: []
  }
];

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const savedLang = localStorage.getItem('7keyti_lang') as Lang | null;
    return savedLang && TRANSLATIONS[savedLang] ? savedLang : 'tn';
  });

  const t = TRANSLATIONS[lang];

  // Yebda direct fil 'scene' kima el taswira!
  const [view, setView] = useState<'scene' | 'feed'>('scene');
  const [bgImage, setBgImage] = useState<string>('/hero-street.jpg');

  // Game meters
  const [trust, setTrust] = useState(65);
  const [energy, setEnergy] = useState(60);
  const [budget, setBudget] = useState(70);
  const [activeChoice, setActiveChoice] = useState<1 | 2 | 3>(1);
  const [sceneFeedback, setSceneFeedback] = useState<string | null>(null);
  const [showVocalModal, setShowVocalModal] = useState(false);

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('7keyti_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [selectedFilter, setSelectedFilter] = useState<Category | 'all'>('all');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [city, setCity] = useState('Sousse');
  const [category, setCategory] = useState<Category>('7adtha');

  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  useEffect(() => {
    localStorage.setItem('7keyti_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('7keyti_lang', lang);
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  const clamp = (n: number) => Math.max(0, Math.min(100, n));

  const handleChoice = (choiceNum: 1 | 2 | 3) => {
    setActiveChoice(choiceNum);
    if (choiceNum === 1) {
      setTrust((v) => clamp(v + 15));
      setEnergy((v) => clamp(v - 20));
      setSceneFeedback(t.choiceFeedback1);
    } else if (choiceNum === 2) {
      setTrust((v) => clamp(v + 20));
      setBudget((v) => clamp(v - 15));
      setSceneFeedback(t.choiceFeedback2);
    } else {
      setSceneFeedback(t.choiceFeedback3);
      setShowVocalModal(true);
    }
  };

  const handleBgUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBgImage(URL.createObjectURL(file));
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];

      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((track) => track.stop());
      };

      recorder.start();
      mediaRecorderRef.current = recorder;
      setIsRecording(true);
    } catch {
      alert(t.micBlockedAlert);
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !content.trim() && !audioUrl) return;

    const randomNum = Math.floor(10 + Math.random() * 89);
    const newPost: Post = {
      id: Date.now().toString(),
      author: `Benney_${city}_${randomNum}`,
      city,
      category,
      title: title.trim() || t.defaultVoiceTitle,
      content: content.trim(),
      audioUrl: audioUrl || undefined,
      upvotes: 1,
      soutienCount: 1,
      comments: [],
      createdAt: t.now,
    };

    setPosts([newPost, ...posts]);
    setTitle('');
    setContent('');
    setAudioUrl(null);
    setShowVocalModal(false);
    setView('feed');
  };

  const handleUpvote = (id: string) => {
    setPosts(posts.map(p => p.id === id ? { ...p, upvotes: p.upvotes + 1 } : p));
  };

  const handleSoutien = (id: string) => {
    setPosts(posts.map(p => p.id === id ? { ...p, soutienCount: p.soutienCount + 1 } : p));
  };

  const handleAddComment = (postId: string) => {
    const text = commentInputs[postId]?.trim();
    if (!text) return;
    const randomNum = Math.floor(10 + Math.random() * 89);

    setPosts(posts.map(p => p.id === postId ? {
      ...p,
      comments: [...p.comments, { id: Date.now().toString(), author: `Khouk_Benney_${randomNum}`, text, createdAt: t.now }]
    } : p));

    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  const filteredPosts = selectedFilter === 'all' ? posts : posts.filter(p => p.category === selectedFilter);

  return (
    <div style={{ minHeight: '100vh', direction: t.dir, fontFamily: 'system-ui, sans-serif', backgroundColor: '#f3f4f6' }}>
      {/* TOP BAR */}
      <header style={{ backgroundColor: '#ea580c', color: 'white', padding: '10px 18px', boxShadow: '0 2px 8px rgba(0,0,0,0.2)', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <HardHat size={26} />
            <span style={{ fontSize: '18px', fontWeight: 900 }}>{t.headerTitle}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {view === 'scene' && (
              <label style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                padding: '6px 11px',
                borderRadius: '18px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
              }}>
                <ImageIcon size={14} /> {t.uploadBgBtn}
                <input type="file" accept="image/*" onChange={handleBgUpload} style={{ display: 'none' }} />
              </label>
            )}

            <button
              type="button"
              onClick={() => setView(view === 'scene' ? 'feed' : 'scene')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#111827',
                color: 'white',
                border: 'none',
                borderRadius: '18px',
                padding: '6px 14px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {view === 'scene' ? <ArrowRight size={14} /> : <Play size={14} />}
              {view === 'scene' ? t.enterFeedBtn : t.backToSceneBtn}
            </button>

            <div style={{ display: 'flex', gap: '3px', backgroundColor: 'rgba(0,0,0,0.22)', padding: '3px', borderRadius: '18px' }}>
              {(['tn', 'fr', 'ar'] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  style={{
                    border: 'none',
                    borderRadius: '14px',
                    padding: '4px 9px',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    backgroundColor: lang === code ? 'white' : 'transparent',
                    color: lang === code ? '#ea580c' : 'white',
                  }}
                >
                  {code === 'tn' ? '🇹🇳 TN' : code === 'fr' ? 'FR' : 'عربي'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* INTERFACE MEL LOUL: DIRECT KIMA EL TASWIRA */}
      {view === 'scene' && (
        <section
          style={{
            position: 'relative',
            minHeight: 'calc(100vh - 52px)',
            backgroundImage: `url("${bgImage}")`,
            backgroundColor: '#d6c7b2',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '24px 28px',
          }}
        >
          {/* TOP ROW: Community Trust (Left) | Title (Center) | Time & Budget (Right) */}
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', width: '100%', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
            {/* Community Trust */}
            <div style={{ minWidth: '190px' }}>
              <div style={{ color: 'white', fontWeight: 700, fontSize: '14px', textShadow: '0 1px 4px rgba(0,0,0,0.75)', marginBottom: '5px' }}>
                Community Trust
              </div>
              <div style={{ height: '12px', backgroundColor: 'rgba(15, 23, 42, 0.45)', borderRadius: '999px', border: '1.5px solid rgba(125, 211, 252, 0.85)', padding: '1px', backdropFilter: 'blur(4px)' }}>
                <div style={{ width: `${trust}%`, height: '100%', borderRadius: '999px', background: 'linear-gradient(90deg, #0284c7, #7dd3fc)', transition: 'width 0.35s ease' }} />
              </div>
            </div>

            {/* Center Title Overlay (kima fel taswira) */}
            <div style={{ textAlign: 'center', flex: 1, minWidth: '260px' }}>
              <h1 style={{ fontSize: 'clamp(28px, 4vw, 46px)', fontWeight: 900, color: '#0f172a', margin: 0, textShadow: '0 2px 12px rgba(255,255,255,0.85)' }}>
                {t.heroTitle}
              </h1>
              <p style={{ fontSize: 'clamp(14px, 1.6vw, 18px)', fontWeight: 600, color: '#1e293b', margin: '4px 0 0', textShadow: '0 1px 8px rgba(255,255,255,0.9)' }}>
                {t.heroSubtitle}
              </p>
            </div>

            {/* Time/Energy & Budget */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '190px' }}>
              <div>
                <div style={{ color: 'white', fontWeight: 700, fontSize: '14px', textAlign: 'right', textShadow: '0 1px 4px rgba(0,0,0,0.75)', marginBottom: '5px' }}>
                  Time/Energy
                </div>
                <div style={{ height: '12px', backgroundColor: 'rgba(15, 23, 42, 0.45)', borderRadius: '999px', border: '1.5px solid rgba(251, 146, 60, 0.85)', padding: '1px', backdropFilter: 'blur(4px)' }}>
                  <div style={{ width: `${energy}%`, height: '100%', borderRadius: '999px', background: 'linear-gradient(90deg, #dc2626, #f59e0b)', transition: 'width 0.35s ease' }} />
                </div>
              </div>

              <div>
                <div style={{ color: 'white', fontWeight: 700, fontSize: '14px', textAlign: 'right', textShadow: '0 1px 4px rgba(0,0,0,0.75)', marginBottom: '5px' }}>
                  Budget
                </div>
                <div style={{ height: '12px', backgroundColor: 'rgba(15, 23, 42, 0.45)', borderRadius: '999px', border: '1.5px solid rgba(134, 239, 172, 0.85)', padding: '1px', backdropFilter: 'blur(4px)' }}>
                  <div style={{ width: `${budget}%`, height: '100%', borderRadius: '999px', background: 'linear-gradient(90deg, #16a34a, #bef264)', transition: 'width 0.35s ease' }} />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT / CENTER FLOATING DIALOGUE BOX (Kima fel taswira) */}
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '1100px', width: '100%', margin: 'auto', display: 'flex', justifyContent: t.dir === 'rtl' ? 'flex-start' : 'flex-end', paddingTop: '40px' }}>
            <div style={{
              maxWidth: '410px',
              width: '100%',
              backgroundColor: 'rgba(30, 41, 59, 0.72)',
              backdropFilter: 'blur(10px)',
              padding: '14px',
              borderRadius: '16px',
              border: '1.5px solid rgba(186, 230, 253, 0.5)',
              boxShadow: '0 12px 30px rgba(0,0,0,0.35)',
              display: 'flex',
              flexDirection: 'column',
              gap: '9px',
            }}>
              <button
                type="button"
                onClick={() => handleChoice(1)}
                style={{
                  textAlign: t.dir === 'rtl' ? 'right' : 'left',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border: activeChoice === 1 ? '1.5px solid #fbbf24' : '1px solid rgba(255,255,255,0.2)',
                  backgroundColor: activeChoice === 1 ? 'rgba(245, 158, 11, 0.25)' : 'rgba(15, 23, 42, 0.45)',
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '14px',
                  cursor: 'pointer',
                  boxShadow: activeChoice === 1 ? '0 0 12px rgba(251, 191, 36, 0.4)' : 'none',
                }}
              >
                {t.choice1}
              </button>

              <button
                type="button"
                onClick={() => handleChoice(2)}
                style={{
                  textAlign: t.dir === 'rtl' ? 'right' : 'left',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border: activeChoice === 2 ? '1.5px solid #fbbf24' : '1px solid rgba(255,255,255,0.2)',
                  backgroundColor: activeChoice === 2 ? 'rgba(245, 158, 11, 0.25)' : 'rgba(15, 23, 42, 0.45)',
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer',
                }}
              >
                {t.choice2}
              </button>

              <button
                type="button"
                onClick={() => handleChoice(3)}
                style={{
                  textAlign: t.dir === 'rtl' ? 'right' : 'left',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border: activeChoice === 3 ? '1.5px solid #fbbf24' : '1px solid rgba(255,255,255,0.2)',
                  backgroundColor: activeChoice === 3 ? 'rgba(245, 158, 11, 0.25)' : 'rgba(15, 23, 42, 0.45)',
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer',
                }}
              >
                {t.choice3}
              </button>

              {sceneFeedback && (
                <div style={{
                  padding: '9px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(15, 23, 42, 0.75)',
                  fontSize: '12px',
                  color: '#fde68a',
                  fontWeight: 600,
                }}>
                  {sceneFeedback}
                </div>
              )}
            </div>
          </div>

          {/* VOCAL MODAL */}
          {showVocalModal && (
            <div style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.8)',
              backdropFilter: 'blur(6px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 40,
              padding: '20px',
            }}>
              <div style={{
                maxWidth: '440px',
                width: '100%',
                backgroundColor: '#1e293b',
                borderRadius: '16px',
                border: '2px solid #ea580c',
                padding: '22px',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '17px', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Volume2 size={20} color="#ea580c" /> {t.recordBtn}
                  </h3>
                  <button onClick={() => setShowVocalModal(false)} style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '18px', cursor: 'pointer' }}>✕</button>
                </div>

                <input
                  type="text"
                  placeholder={t.titlePlaceholder}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  style={{ padding: '10px', borderRadius: '8px', border: '1px solid #475569', backgroundColor: '#0f172a', color: 'white', fontSize: '14px' }}
                />

                <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0' }}>
                  {!isRecording ? (
                    <button type="button" onClick={startRecording} style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#dc2626', color: 'white', border: 'none', padding: '12px 20px', borderRadius: '30px', cursor: 'pointer', fontWeight: 'bold' }}>
                      <Mic size={18} /> {t.recordBtn}
                    </button>
                  ) : (
                    <button type="button" onClick={stopRecording} style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '12px 20px', borderRadius: '30px', cursor: 'pointer', fontWeight: 'bold' }}>
                      <Square size={18} /> {t.stopBtn}
                    </button>
                  )}
                </div>

                {audioUrl && <audio src={audioUrl} controls style={{ width: '100%' }} />}

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => setShowVocalModal(false)} style={{ flex: 1, backgroundColor: '#334155', border: 'none', padding: '10px', borderRadius: '8px', color: 'white', cursor: 'pointer' }}>
                    Annuler
                  </button>
                  <button onClick={handlePublish} style={{ flex: 1, backgroundColor: '#ea580c', border: 'none', padding: '10px', borderRadius: '8px', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}>
                    {t.publishBtn}
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* FEED 7KEYTI */}
      {view === 'feed' && (
        <main style={{ maxWidth: '720px', margin: '20px auto', padding: '0 16px 40px' }}>
          <form onSubmit={handlePublish} style={{ backgroundColor: 'white', borderRadius: '12px', padding: '18px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '17px', marginBottom: '12px', color: '#111827' }}>{t.formHeading}</h2>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px', flexWrap: 'wrap' }}>
              <select value={category} onChange={(e) => setCategory(e.target.value as Category)} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '14px' }}>
                {(Object.keys(CATEGORY_STYLES) as Category[]).map((key) => (
                  <option key={key} value={key}>{t.categories[key]}</option>
                ))}
              </select>

              <select value={city} onChange={(e) => setCity(e.target.value)} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '14px' }}>
                <option value="Sousse">Sousse</option>
                <option value="Tunis">Tunis</option>
                <option value="Sfax">Sfax</option>
                <option value="Bizerte">Bizerte</option>
                <option value="Nabeul">Nabeul</option>
                <option value="Gabes">Gabès</option>
              </select>
            </div>

            <input
              type="text"
              placeholder={t.titlePlaceholder}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db', marginBottom: '10px', fontSize: '14px', boxSizing: 'border-box' }}
            />

            <textarea
              rows={3}
              placeholder={t.contentPlaceholder}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db', marginBottom: '12px', fontSize: '14px', resize: 'vertical', boxSizing: 'border-box' }}
            />

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {!isRecording ? (
                  <button type="button" onClick={startRecording} style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#f3f4f6', border: '1px solid #d1d5db', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}>
                    <Mic size={16} color="#dc2626" /> {t.recordBtn}
                  </button>
                ) : (
                  <button type="button" onClick={stopRecording} style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#fee2e2', color: '#dc2626', border: '1px solid #dc2626', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '13px' }}>
                    <Square size={16} /> {t.stopBtn}
                  </button>
                )}
                {audioUrl && <audio src={audioUrl} controls style={{ height: '34px' }} />}
              </div>

              <button type="submit" style={{ backgroundColor: '#ea580c', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' }}>
                {t.publishBtn}
              </button>
            </div>
          </form>

          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '12px', alignItems: 'center' }}>
            <Filter size={16} color="#6b7280" style={{ flexShrink: 0 }} />
            <button
              onClick={() => setSelectedFilter('all')}
              style={{ padding: '6px 12px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 600, backgroundColor: selectedFilter === 'all' ? '#1f2937' : '#e5e7eb', color: selectedFilter === 'all' ? 'white' : '#374151', whiteSpace: 'nowrap' }}
            >
              {t.filterAll} ({posts.length})
            </button>
            {(Object.keys(CATEGORY_STYLES) as Category[]).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedFilter(key)}
                style={{ padding: '6px 12px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 600, backgroundColor: selectedFilter === key ? '#ea580c' : '#e5e7eb', color: selectedFilter === key ? 'white' : '#374151', whiteSpace: 'nowrap' }}
              >
                {t.categories[key]}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filteredPosts.map((post) => {
              const catStyle = CATEGORY_STYLES[post.category];
              return (
                <article key={post.id} style={{ backgroundColor: 'white', borderRadius: '12px', padding: '18px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '6px' }}>
                    <div style={{ fontSize: '13px', color: '#6b7280' }}>
                      <strong style={{ color: '#111827' }}>@{post.author}</strong> • {post.city} • {post.createdAt}
                    </div>
                    <span style={{ backgroundColor: catStyle.bg, color: catStyle.color, padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 600 }}>
                      {t.categories[post.category]}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '17px', fontWeight: 'bold', marginBottom: '8px', color: '#111827' }}>{post.title}</h3>
                  {post.content && <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#374151', marginBottom: '12px' }}>{post.content}</p>}
                  {post.audioUrl && <audio src={post.audioUrl} controls style={{ width: '100%', marginBottom: '12px' }} />}

                  {(post.category === '7adtha' || post.category === 'cnss') && (
                    <div style={{
                      backgroundColor: '#fffbeb',
                      borderLeft: t.dir === 'ltr' ? '4px solid #f59e0b' : 'none',
                      borderRight: t.dir === 'rtl' ? '4px solid #f59e0b' : 'none',
                      padding: '10px 12px',
                      borderRadius: '6px',
                      marginBottom: '12px',
                      fontSize: '13px',
                      color: '#78350f',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold', marginBottom: '4px' }}>
                        <ShieldAlert size={16} /> {t.legalTitle}
                      </div>
                      <p style={{ margin: '2px 0' }}>{t.legalStep1}</p>
                      <p style={{ margin: '2px 0' }}>{t.legalStep2}</p>
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '10px', borderTop: '1px solid #f3f4f6', paddingTop: '12px', flexWrap: 'wrap' }}>
                    <button onClick={() => handleUpvote(post.id)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '8px', border: '1px solid #e5e7eb', backgroundColor: '#f9fafb', cursor: 'pointer', fontSize: '13px', fontWeight: 600 }}>
                      <ThumbsUp size={15} color="#ea580c" /> {t.importantBtn} ({post.upvotes})
                    </button>
                    <button onClick={() => handleSoutien(post.id)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '8px', border: '1px solid #e5e7eb', backgroundColor: '#f9fafb', cursor: 'pointer', fontSize: '13px', fontWeight: 600 }}>
                      <HeartHandshake size={15} color="#dc2626" /> {t.supportBtn} ({post.soutienCount})
                    </button>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 10px', fontSize: '13px', color: '#6b7280' }}>
                      <MessageSquare size={15} /> {post.comments.length} {t.commentsLabel}
                    </span>
                  </div>

                  <div style={{ marginTop: '12px', backgroundColor: '#f9fafb', padding: '10px', borderRadius: '8px' }}>
                    {post.comments.map((c) => (
                      <div key={c.id} style={{ fontSize: '13px', marginBottom: '8px', paddingBottom: '6px', borderBottom: '1px solid #e5e7eb' }}>
                        <strong style={{ color: '#374151' }}>@{c.author}: </strong>
                        <span>{c.text}</span>
                      </div>
                    ))}
                    <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
                      <input
                        type="text"
                        placeholder={t.commentPlaceholder}
                        value={commentInputs[post.id] || ''}
                        onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                        style={{ flex: 1, padding: '8px', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '13px' }}
                      />
                      <button onClick={() => handleAddComment(post.id)} style={{ backgroundColor: '#374151', color: 'white', border: 'none', padding: '0 12px', borderRadius: '6px', cursor: 'pointer' }}>
                        <Send size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </main>
      )}
    </div>
  );
}