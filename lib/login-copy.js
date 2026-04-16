const loginCopy = {
  tr: {
    metaTitle: "Giriş Yap ve Burcunu Kişiselleştir | Astro-va",
    metaDescription:
      "Astro-va hesabına giriş yap, doğum tarihini kaydet ve ana ekranı kendi burcuna göre kişiselleştir.",
    eyebrow: "Hesap",
    title: "Burcunu her gelişinde yeniden aramak zorunda kalma.",
    description:
      "Hesap isteğe bağlıdır. Doğum tarihini kaydettiğinde ana ekran kendi burcunla açılır; günlük okuma, yaş ve profil bilgileri aynı yerde kalır.",
    benefits: [
      "Ana ekran seçtiğin burçla başlar.",
      "Doğum bilgilerini profilden güncelleyebilirsin.",
      "E-posta ile hafif bir giriş akışı kullanılır; Google aktifse aynı yerden devam edebilirsin.",
    ],
    trustTitle: "Sakin ve şeffaf kullanım",
    trustItems: [
      "Astroloji içerikleri eğlence ve kişisel farkındalık amaçlıdır.",
      "Hesap açmadan günlük burçlar, rehberler ve mini araçlar okunabilir.",
      "Profil bilgileri yalnızca kişiselleştirme için kullanılır.",
    ],
    panelTitle: "Hesap bilgileri",
    loginTab: "Giriş",
    registerTab: "Hesap oluştur",
    loginHelper:
      "E-posta ve şifrenle devam et. Girişten sonra ana sayfa kayıtlı burcunu kullanır.",
    registerHelper:
      "Kısa bir profil oluştur. Doğum tarihi yalnızca burcunu ve kişisel başlangıç ekranını hazırlamak için kullanılır.",
    google: "Google ile devam et",
    email: "E-posta",
    password: "Şifre",
    name: "Adın",
    birthDate: "Doğum tarihin",
    birthTime: "Doğum saatin (isteğe bağlı)",
    birthPlace: "Doğduğun şehir (isteğe bağlı)",
    loginSubmit: "Giriş yap",
    registerSubmit: "Hesap oluştur",
    loading: "Kontrol ediliyor...",
    success: "Tamam. Profilin hazırlanıyor...",
    helper:
      "Şifre en az 8 karakter olmalı. Bilgilerini daha sonra profilden değiştirebilirsin.",
    helpTitle: "Hesap açmadan da devam edebilirsin",
    help:
      "Günlük burçlar, rehberler ve mini araçlar herkese açık. Hesap yalnızca kişisel başlangıç ekranı içindir.",
    recoveryTitle: "E-posta girişi çalışmıyor mu?",
    recovery:
      "Otomatik şifre sıfırlama e-postası henüz kullanıma açık değil. Hesap yardımı iste; hesabında değişiklik yapılmadan önce talep doğrulanır.",
    recoveryCta: "Hesap desteği iste",
    privacy:
      "Gizlilik, çerezler ve sorumluluk reddi sayfaları hesap akışının altında her zaman erişilebilir.",
    errors: {
      google_config:
        "Google girişi şu anda aktif değil. E-posta ile devam edebilir veya hesap desteği isteyebilirsin.",
      google_state: "Google oturumu doğrulanamadı. Lütfen tekrar dene.",
      google_token: "Google oturumu tamamlanamadı. Lütfen tekrar dene.",
      google_user: "Google profil bilgisi alınamadı.",
      google_email_unverified:
        "Google e-posta adresini doğrulanmış olarak paylaşmadı. E-posta ile hesap oluşturabilirsin.",
      google_unavailable: "Google girişi şu anda kullanılamıyor.",
      invalid_email: "Geçerli bir e-posta adresi gir.",
      weak_password: "Şifre en az 8 karakter olmalı.",
      invalid_profile: "Ad ve geçmişte kalan geçerli bir doğum tarihi zorunlu.",
      form_summary: "Devam etmek için işaretli alanları kontrol et.",
      email_exists: "Bu e-posta ile zaten bir hesap var.",
      missing_credentials: "E-posta ve şifre zorunlu.",
      invalid_credentials: "E-posta veya şifre hatalı.",
      auth_unavailable:
        "Hesap sistemi şu anda kullanılamıyor. Netlify ortam değişkenlerini kontrol et.",
      default: "İşlem tamamlanamadı. Bilgileri kontrol edip tekrar dene.",
    },
  },
  en: {
    metaTitle: "Sign In and Personalize Your Horoscope | Astro-va",
    metaDescription:
      "Sign in to Astro-va, save your birth date, and personalize the homepage around your own zodiac sign.",
    eyebrow: "Account",
    title: "Do not search for your sign every time you return.",
    description:
      "An account is optional. Save your birth date and the homepage opens around your sign, with your daily reading, age, and profile details in one place.",
    benefits: [
      "The homepage starts with your selected sign.",
      "You can update birth details from your profile.",
      "Use a light email sign-in flow; Google appears here when it is active.",
    ],
    trustTitle: "Calm and transparent use",
    trustItems: [
      "Astrology content is for entertainment and personal reflection.",
      "Daily signs, guides, and mini tools remain available without an account.",
      "Profile details are used only for personalization.",
    ],
    panelTitle: "Account details",
    loginTab: "Sign in",
    registerTab: "Create account",
    loginHelper:
      "Continue with your email and password. After sign-in, the homepage uses your saved sign.",
    registerHelper:
      "Create a short profile. Your birth date is only used to prepare your sign and personal start screen.",
    google: "Continue with Google",
    email: "Email",
    password: "Password",
    name: "Your name",
    birthDate: "Birth date",
    birthTime: "Birth time (optional)",
    birthPlace: "Birth city (optional)",
    loginSubmit: "Sign in",
    registerSubmit: "Create account",
    loading: "Checking...",
    success: "All set. Preparing your profile...",
    helper:
      "Password must be at least 8 characters. You can update profile details later.",
    helpTitle: "You can keep reading without an account",
    help:
      "Daily signs, guides, and mini tools are public. The account only powers your personal start screen.",
    recoveryTitle: "Email sign-in not working?",
    recovery:
      "Automatic password reset email is not available yet. Send an account help request; changes are verified before anything is updated.",
    recoveryCta: "Request account help",
    privacy:
      "Privacy, cookies, and disclaimer pages remain available below the account flow.",
    errors: {
      google_config:
        "Google sign-in is not active right now. Continue with email or request account help.",
      google_state: "Google session could not be verified. Please try again.",
      google_token: "Google sign-in could not be completed. Please try again.",
      google_user: "Google profile details could not be loaded.",
      google_email_unverified:
        "Google did not return a verified email address. You can create an account with email instead.",
      google_unavailable: "Google sign-in is unavailable right now.",
      invalid_email: "Enter a valid email address.",
      weak_password: "Password must be at least 8 characters.",
      invalid_profile: "Name and a valid past birth date are required.",
      form_summary: "Check the highlighted fields to continue.",
      email_exists: "An account already exists for this email.",
      missing_credentials: "Email and password are required.",
      invalid_credentials: "Email or password is incorrect.",
      auth_unavailable:
        "The account system is unavailable. Check the Netlify environment variables.",
      default: "The request could not be completed. Check the details and try again.",
    },
  },
};

export function getLoginCopy(lang) {
  return loginCopy[lang] || loginCopy.en;
}

export function getAuthErrorMessage(copy, code) {
  return copy.errors[code] || copy.errors.default;
}
