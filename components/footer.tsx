export default function Footer() {
  return (
      <footer className="flex flex-col justify-center border-t border-gray-300 px-10 py-6 text-gray-500 text-xs">
        {/* Language Row */}
        <div className="text-base flex flex-wrap gap-x-6 gap-y-1 mb-3">
            {["English (US)", "Filipino", "Bisaya", "Español", "日本語", "한국어", "中文(简体)"].map((lang) => (
            <span key={lang} className="hover:underline cursor-pointer">{lang}</span>
            ))}
            <span className="hover:underline cursor-pointer text-gray-400">More languages...</span>
        </div>

        {/* Links Row 1 */}
        <div className="text-base flex flex-wrap gap-x-6 gap-y-1 mb-1">
            {["Sign Up", "Log In", "Messenger", "Facebook Lite", "Video", "Meta Pay", "Meta Store", "Meta Quest", "Ray-Ban Meta", "Meta AI", "Instagram", "Threads", "Privacy Policy"].map((link) => (
            <span key={link} className="hover:underline cursor-pointer">{link}</span>
            ))}
        </div>

        {/* Links Row 2 */}
        <div className="text-base flex flex-wrap gap-x-6 gap-y-1 mb-3">
            {["Privacy Center", "About", "Create ad", "Create Page", "Developers", "Careers", "Cookies", "Ad choices", "Terms", "Help", "Contact Uploading & Non-Users"].map((link) => (
            <span key={link} className="hover:underline cursor-pointer">{link}</span>
            ))}
        </div>

        <p className="text-base text-gray-400">Meta © 2026</p>
    </footer>
  );
}