"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function Quiz() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [lang, setLang] = useState<"EN" | "AM">("EN");

  useEffect(() => {
    const urlLang = searchParams.get("lang");
    if (urlLang === "AM") setLang("AM");
  }, [searchParams]);

  const [accountSize, setAccountSize] = useState("10000");
  const [psychology, setPsychology] = useState("FOMO");
  const [strategy, setStrategy] = useState("SMC");
  const [riskReward, setRiskReward] = useState("1:2");
  const [experience, setExperience] = useState("1-3 Years");

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let initialPsychology = 85;
    if (psychology === "FOMO" || psychology === "Revenge" || psychology === "Greed") initialPsychology = 60;
    
    let initialStrategy = 70;
    if (riskReward === "1:2" || riskReward === "1:3+") initialStrategy = 90;

    // 💾 መረጃዎቹን በቋሚነት በብሮውዘሩ ማህደር ውስጥ ማስቀመጥ
    localStorage.setItem("tm_balance", accountSize);
    localStorage.setItem("tm_psych_score", String(initialPsychology));
    localStorage.setItem("tm_strat_score", String(initialStrategy));
    localStorage.setItem("tm_strat_name", strategy);
    localStorage.setItem("tm_experience", experience);
    localStorage.setItem("tm_trades", JSON.stringify([])); // ባዶ የጆርናል ታሪክ መጀመርያ

    router.push(`/dashboard?lang=${lang}`);
  };

  const quizText = {
    EN: {
      title: "🎯 Customize Your AI Therapist",
      subtitle: "Answer these 5 quick questions to calculate your baseline trading metrics.",
      q1: "1. What is your current trading account size? (USD $)",
      q2: "2. What is your biggest psychological challenge during trading?",
      q2_opt1: "FOMO (Fear of Missing Out / Over-trading)",
      q2_opt2: "Revenge Trading (Trading with anger after a loss)",
      q2_opt3: "Greed (Impatience / Wanting to get rich quickly)",
      q2_opt4: "None, I always stay fully calm and detached",
      q3: "3. What type of technical strategy do you execute?",
      q4: "4. What is your standard Risk to Reward ratio (R:R)?",
      q5: "5. How long have you been active in the trading markets?",
      btn: "Set Up My AI Dashboard 🚀"
    },
    AM: {
      title: "🎯 የእርስዎን AI ቴራፒስት ያዘጋጁ",
      subtitle: "የእርስዎን መነሻ መለኪያዎች በትክክል ለማስላት እባክዎ እነዚህን 5 አጫጭር ጥያቄዎች ይመልሱ።",
      q1: "1. በስንት ዶላር ነው ትሬድ የሚያደርጉት? (Account Size $)",
      q2: "2. በብዛት ትሬድ ሲያደርጉ የሚያጋጥምዎት የስነ-ልቦና ችግር ምንድነው?",
      q2_opt1: "FOMO (የማምለጥ ፍርሃት / Over-trading)",
      q2_opt2: "Revenge Trading (የበቀል ትሬዲንግ በንዴት)",
      q2_opt3: "Greed (ስግብግብነት / ቶሎ ባለሀብት የመሆን ፍላጎት)",
      q2_opt4: "ምንም፣ ሁልጊዜ ሙሉ በሙሉ እረጋጋለሁ",
      q3: "3. ምን አይነት የቴክኒካል ስትራቴጂ ነው የሚጠቀሙት?",
      q4: "4. በአንድ ትሬድ ላይ የሚጠቀሙት መደበኛ ሪስክ ሪዋርድ (Risk:Reward) ስንት ነው?",
      q5: "5. በትሬዲንግ ዓለም ውስጥ ምን ያህል ጊዜ ቆይተዋል?",
      btn: "የእኔን AI ዳሽቦርድ አዘጋጅ 🚀"
    }
  };

  return (
    <main className="min-h-screen bg-black text-white p-6 bg-gradient-to-b from-black via-[#140a10] to-[#060b19] flex items-center justify-center">
      <div className="bg-gray-900/60 backdrop-blur-lg p-8 rounded-2xl border border-gray-800 max-w-xl w-full shadow-2xl">
        <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500 mb-2">
          {quizText[lang].title}
        </h1>
        <p className="text-gray-400 text-xs mb-6">{quizText[lang].subtitle}</p>

        <form onSubmit={handleQuizSubmit} className="space-y-5 text-left">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">{quizText[lang].q1}</label>
            <input type="number" value={accountSize} onChange={(e) => setAccountSize(e.target.value)} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 text-white" required />
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">{quizText[lang].q2}</label>
            <select value={psychology} onChange={(e) => setPsychology(e.target.value)} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 text-white">
              <option value="FOMO">{quizText[lang].q2_opt1}</option>
              <option value="Revenge">{quizText[lang].q2_opt2}</option>
              <option value="Greed">{quizText[lang].q2_opt3}</option>
              <option value="Calm">{quizText[lang].q2_opt4}</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">{quizText[lang].q3}</label>
            <select value={strategy} onChange={(e) => setStrategy(e.target.value)} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 text-white">
              <option value="SMC">SMC / ICT (Smart Money Concepts)</option>
              <option value="PriceAction">Pure Price Action (Support/Resistance)</option>
              <option value="Indicators">Indicators (RSI, MACD, Moving Averages)</option>
              <option value="NoStrategy">{lang === "EN" ? "No fixed strategy" : "የተለየ ቋሚ ስትራቴጂ የለኝም"}</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">{quizText[lang].q4}</label>
            <select value={riskReward} onChange={(e) => setRiskReward(e.target.value)} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 text-white">
              <option value="1:1">1:1</option>
              <option value="1:2">1:2</option>
              <option value="1:3+">1:3+</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">{quizText[lang].q5}</label>
            <div className="grid grid-cols-3 gap-2">
              {["Beginner", "1-3 Years", "3+ Years"].map((exp) => (
                <button type="button" key={exp} onClick={() => setExperience(exp)} className={`p-2.5 rounded-lg text-xs font-bold border transition ${experience === exp ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-black border-transparent" : "bg-black/40 border-gray-800 text-gray-400"}`}>
                  {exp}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="w-full mt-4 bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-600 text-black py-3 rounded-lg font-bold tracking-wide shadow-lg hover:opacity-95 transition">
            {quizText[lang].btn}
          </button>
        </form>
      </div>
    </main>
  );
}