import { useState } from 'react'
import brandLogo from './assets/images/logo.png'
import studentIllustration from './assets/icons/light/woman-reading-paper-receipt.svg'
import './App.css'

const questions = [
  {
    prompt: 'Kalau belajar materi baru, kamu paling suka...',
    answers: [
      { type: 'visual', text: 'Melihat diagram, warna, atau video penjelasan.' },
      { type: 'auditori', text: 'Mendengarkan guru menjelaskan atau podcast.' },
      { type: 'kinestetik', text: 'Langsung mencoba dan melakukan praktik.' },
    ],
  },
  {
    prompt: 'Saat mengingat pelajaran, yang paling mudah terbayang adalah...',
    answers: [
      { type: 'visual', text: 'Bentuk catatan, gambar, dan letak informasi.' },
      { type: 'auditori', text: 'Suara penjelasan atau diskusi di kelas.' },
      { type: 'kinestetik', text: 'Pengalaman saat mengerjakan atau mempraktikkan.' },
    ],
  },
  {
    prompt: 'Kalau harus memahami petunjuk arah, kamu lebih memilih...',
    answers: [
      { type: 'visual', text: 'Melihat peta atau gambar rutenya.' },
      { type: 'auditori', text: 'Mendengar orang menjelaskan jalan.' },
      { type: 'kinestetik', text: 'Berangkat dan mengenali jalannya sendiri.' },
    ],
  },
  {
    prompt: 'Cara mencatat yang paling nyaman buatmu adalah...',
    answers: [
      { type: 'visual', text: 'Pakai warna, mind map, dan banyak gambar.' },
      { type: 'auditori', text: 'Menulis poin penting sambil mengulanginya.' },
      { type: 'kinestetik', text: 'Membuat catatan singkat sambil bergerak atau praktik.' },
    ],
  },
  {
    prompt: 'Dalam kerja kelompok, kamu biasanya...',
    answers: [
      { type: 'visual', text: 'Menyusun ide jadi bagan atau presentasi.' },
      { type: 'auditori', text: 'Mengajak teman berdiskusi dan bertukar cerita.' },
      { type: 'kinestetik', text: 'Membagi tugas dan mulai mengerjakannya.' },
    ],
  },
  {
    prompt: 'Waktu menghafal sesuatu, kamu lebih terbantu dengan...',
    answers: [
      { type: 'visual', text: 'Kartu belajar dengan gambar atau warna.' },
      { type: 'auditori', text: 'Membaca keras-keras atau membuat lagu.' },
      { type: 'kinestetik', text: 'Menulis ulang atau sambil berjalan kecil.' },
    ],
  },
  {
    prompt: 'Pelajaran yang terasa paling seru biasanya yang...',
    answers: [
      { type: 'visual', text: 'Punya banyak ilustrasi dan tayangan menarik.' },
      { type: 'auditori', text: 'Banyak ngobrol, cerita, dan tanya jawab.' },
      { type: 'kinestetik', text: 'Ada eksperimen, proyek, atau praktik langsung.' },
    ],
  },
  {
    prompt: 'Saat mulai kehilangan fokus, kamu biasanya ingin...',
    answers: [
      { type: 'visual', text: 'Mengganti catatan jadi lebih rapi dan menarik.' },
      { type: 'auditori', text: 'Mengobrol atau mendengarkan musik sebentar.' },
      { type: 'kinestetik', text: 'Istirahat sejenak, meregangkan badan, lalu lanjut.' },
    ],
  },
]

const learningStyles = {
  visual: {
    name: 'Si Visual',
    subtitle: 'Belajar lewat apa yang kamu lihat.',
    description:
      'Kamu cenderung lebih mudah menangkap informasi melalui tampilan, pola, dan gambaran yang jelas.',
    tips: [
      'Ubah materi jadi mind map atau diagram sederhana.',
      'Pakai warna berbeda untuk menandai ide penting.',
      'Coba video pembelajaran dan kartu belajar bergambar.',
    ],
    color: 'mint',
    icon: '◉',
  },
  auditori: {
    name: 'Si Auditori',
    subtitle: 'Belajar lewat apa yang kamu dengar.',
    description:
      'Penjelasan, percakapan, dan bunyi membantu kamu menyerap serta mengingat informasi.',
    tips: [
      'Ceritakan kembali materi dengan kata-katamu sendiri.',
      'Belajar bareng teman lewat diskusi atau tanya jawab.',
      'Rekam ringkasan suara untuk didengarkan lagi.',
    ],
    color: 'pink',
    icon: '♫',
  },
  kinestetik: {
    name: 'Si Kinestetik',
    subtitle: 'Belajar dengan bergerak dan mencoba.',
    description:
      'Kamu lebih mudah memahami sesuatu ketika bisa terlibat aktif dan merasakan prosesnya langsung.',
    tips: [
      'Pilih latihan, eksperimen, atau proyek praktik.',
      'Bagi waktu belajar jadi sesi singkat dengan jeda gerak.',
      'Gunakan benda sekitar untuk membantu memahami konsep.',
    ],
    color: 'lavender',
    icon: '✳',
  },
}

const answerIcons = ['◉', '♫', '✳']

function ArrowIcon({ direction = 'right' }) {
  return (
    <svg
      aria-hidden="true"
      className={`arrow-icon arrow-icon--${direction}`}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" />
    </svg>
  )
}

function HeroIllustration() {
  return (
    <div className="hero-art" aria-label="Ilustrasi teman belajar">
      <img
        className="student-illustration"
        src={studentIllustration}
        alt="Ilustrasi seseorang sedang membaca catatan"
      />
      <div className="art-caption"><span className="caption-dot" /> cara belajar itu personal</div>
    </div>
  )
}

function App() {
  const [stage, setStage] = useState('landing')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState(Array(questions.length).fill(null))
  const [profile, setProfile] = useState({ name: '', email: '' })

  const startQuiz = () => {
    setStage('quiz')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const chooseAnswer = (type) => {
    setAnswers((current) =>
      current.map((answer, index) => (index === questionIndex ? type : answer)),
    )
  }

  const goNext = () => {
    if (!answers[questionIndex]) return
    if (questionIndex === questions.length - 1) {
      setStage('lead')
      return
    }
    setQuestionIndex((current) => current + 1)
  }

  const goBack = () => {
    if (stage === 'lead') {
      setStage('quiz')
      setQuestionIndex(questions.length - 1)
      return
    }
    if (questionIndex === 0) {
      setStage('landing')
      return
    }
    setQuestionIndex((current) => current - 1)
  }

  const resultType = Object.keys(learningStyles).reduce((winner, type) => {
    const score = answers.filter((answer) => answer === type).length
    return score > answers.filter((answer) => answer === winner).length ? type : winner
  }, 'visual')

  const submitProfile = (event) => {
    event.preventDefault()
    setStage('result')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const restartQuiz = () => {
    setAnswers(Array(questions.length).fill(null))
    setQuestionIndex(0)
    setProfile({ name: '', email: '' })
    setStage('landing')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" onClick={restartQuiz} aria-label="BelajarPas, kembali ke beranda">
          <span className="brand-mark"><img className="brand-logo" src={brandLogo} alt="" /></span>
          <span className="brand-name">belajarpas</span>
        </a>
        <nav className="main-nav" aria-label="Navigasi utama">
          <a href="#cara-kerja" onClick={stage !== 'landing' ? restartQuiz : undefined}>Cara kerja</a>
          <a className="nav-cta" href="#mulai" onClick={(event) => { event.preventDefault(); startQuiz() }}>
            Coba kuis <ArrowIcon />
          </a>
        </nav>
      </header>

      <main>
        {stage === 'landing' && (
          <>
            <section className="hero-section" id="home">
              <div className="hero-copy">
                <div className="eyebrow"><span className="eyebrow-spark">✳</span> KUIS MINI, KENAL DIRI</div>
                <h1>Belajar lebih <em>pas</em>,<br />mulai dari kenal <span>caramu.</span></h1>
                <p className="hero-description">
                  Tiap orang punya cara belajar yang beda. Yuk, temukan cara yang paling cocok buatmu dalam kuis singkat ini.
                </p>
                <div className="hero-actions">
                  <button className="button button--primary" onClick={startQuiz}>
                    Temukan gaya belajarku <ArrowIcon />
                  </button>
                  <span className="time-note"><span className="clock-icon">◷</span> cuma 2 menit</span>
                </div>
                <div className="hero-footnote"><span className="avatar-stack"><i>✿</i><i>☺</i><i>✦</i></span> Buat kamu yang terus ingin berkembang</div>
              </div>
              <HeroIllustration />
              <div className="hero-bottom-note"><span>01 / 03</span><span className="bottom-line" /><span>mulai dari rasa ingin tahu</span></div>
            </section>

            <section className="intro-section" id="cara-kerja">
              <div className="section-heading">
                <div>
                  <div className="eyebrow"><span className="eyebrow-spark">✳</span> SEDERHANA AJA</div>
                  <h2>Kenali caramu,<br /><em>temukan ritmemu.</em></h2>
                </div>
                <p>Nggak ada jawaban benar atau salah. Jawab sesuai kebiasaanmu, lalu dapatkan gambaran gaya belajar dan tips yang bisa langsung dicoba.</p>
              </div>
              <div className="steps-grid">
                <article className="step-card step-card--mint">
                  <span className="step-number">01</span><span className="step-illustration">☷</span>
                  <h3>Jawab 8 pertanyaan</h3><p>Pilih jawaban yang paling menggambarkan dirimu.</p>
                </article>
                <article className="step-card step-card--pink">
                  <span className="step-number">02</span><span className="step-illustration">♡</span>
                  <h3>Isi nama &amp; email</h3><p>Cuma formalitas sebelum kamu melihat hasilnya.</p>
                </article>
                <article className="step-card step-card--lavender">
                  <span className="step-number">03</span><span className="step-illustration">✳</span>
                  <h3>Temukan gayamu</h3><p>Dapatkan hasil dan tips belajar untuk dicoba.</p>
                </article>
              </div>
            </section>

            <section className="callout-section" id="mulai">
              <div className="callout-spark">✳</div>
              <div><div className="eyebrow">SIAP KENAL DIRI?</div><h2>Belajar nggak harus sama.<br /><em>Temukan yang pas buatmu.</em></h2></div>
              <button className="button button--dark" onClick={startQuiz}>Mulai kuis <ArrowIcon /></button>
            </section>
          </>
        )}

        {stage === 'quiz' && (
          <section className="flow-section">
            <button className="text-back" onClick={goBack}><ArrowIcon direction="left" /> Kembali</button>
            <div className="quiz-card">
              <div className="quiz-topline"><span>KENALI GAYA BELAJARMU</span><span>{String(questionIndex + 1).padStart(2, '0')} <i>/</i> 08</span></div>
              <div className="progress-track" aria-label={`Pertanyaan ${questionIndex + 1} dari 8`}><span style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} /></div>
              <div className="question-content">
                <div className="question-kicker">Pertanyaan {questionIndex + 1} <span>✳</span></div>
                <h1>{questions[questionIndex].prompt}</h1>
                <p>Pilih satu jawaban yang paling terasa seperti kamu.</p>
                <div className="answer-list">
                  {questions[questionIndex].answers.map((answer, index) => (
                    <button
                      className={`answer-option${answers[questionIndex] === answer.type ? ' is-selected' : ''}`}
                      key={answer.type}
                      onClick={() => chooseAnswer(answer.type)}
                      aria-pressed={answers[questionIndex] === answer.type}
                    >
                      <span className={`answer-icon answer-icon--${answer.type}`}>{answerIcons[index]}</span>
                      <span>{answer.text}</span>
                      <span className="answer-radio" />
                    </button>
                  ))}
                </div>
              </div>
              <div className="quiz-footer">
                <span className="honest-note"><span>♡</span> Jawab santai, nggak ada benar atau salah.</span>
                <button className="button button--primary" onClick={goNext} disabled={!answers[questionIndex]}>
                  {questionIndex === questions.length - 1 ? 'Lanjut ke hasil' : 'Pertanyaan berikutnya'} <ArrowIcon />
                </button>
              </div>
            </div>
            <div className="flow-footnote"><span>✳</span> Jawabanmu hanya dipakai untuk menghitung hasil kuis.</div>
          </section>
        )}

        {stage === 'lead' && (
          <section className="flow-section">
            <button className="text-back" onClick={goBack}><ArrowIcon direction="left" /> Kembali ke pertanyaan</button>
            <div className="lead-layout">
              <div className="lead-copy">
                <div className="eyebrow"><span className="eyebrow-spark">✳</span> TINGGAL SELANGKAH</div>
                <h1>Hasilmu sudah<br />siap <em>dibuka.</em></h1>
                <p>Isi nama dan email dulu, ya. Ini cuma demo—data kamu tidak disimpan atau dikirim ke mana pun.</p>
                <div className="lead-doodle">✳ <span>hampir sampai!</span> ↗</div>
              </div>
              <form className="lead-form" onSubmit={submitProfile}>
                <div className="form-icon">♡</div>
                <h2>Kenalan sebentar?</h2>
                <p>Supaya hasilnya terasa lebih personal.</p>
                <label htmlFor="name">Nama panggilan</label>
                <input
                  autoComplete="given-name"
                  id="name"
                  name="name"
                  onChange={(event) => setProfile({ ...profile, name: event.target.value })}
                  placeholder="Contoh: Naya"
                  required
                  value={profile.name}
                />
                <label htmlFor="email">Alamat email</label>
                <input
                  autoComplete="email"
                  id="email"
                  name="email"
                  onChange={(event) => setProfile({ ...profile, email: event.target.value })}
                  placeholder="kamu@email.com"
                  required
                  type="email"
                  value={profile.email}
                />
                <button className="button button--primary form-submit" type="submit">Lihat hasilku <ArrowIcon /></button>
                <div className="privacy-note"><span>⌑</span> Tenang, data ini tidak disimpan.</div>
              </form>
            </div>
          </section>
        )}

        {stage === 'result' && (
          <section className="result-section">
            <div className="eyebrow"><span className="eyebrow-spark">✳</span> HASIL KUIS KAMU</div>
            <h1>Hai, {profile.name}!<br />Kamu <em>belajar paling pas</em> dengan...</h1>
            <article className={`result-card result-card--${learningStyles[resultType].color}`}>
              <div className="result-icon">{learningStyles[resultType].icon}</div>
              <div className="result-copy">
                <div className="result-label">GAYA BELAJAR DOMINANMU</div>
                <h2>{learningStyles[resultType].name}</h2>
                <h3>{learningStyles[resultType].subtitle}</h3>
                <p>{learningStyles[resultType].description}</p>
              </div>
              <div className="result-stamp">INI<br />KAMU!</div>
            </article>
            <div className="tips-section">
              <div className="tips-heading"><span className="tips-spark">✦</span><div><div className="eyebrow">COBA MULAI HARI INI</div><h2>Tips belajar yang mungkin cocok.</h2></div></div>
              <div className="tips-list">
                {learningStyles[resultType].tips.map((tip, index) => (
                  <div className="tip-item" key={tip}><span className="tip-number">0{index + 1}</span><p>{tip}</p><span className="tip-check">↗</span></div>
                ))}
              </div>
            </div>
            <div className="result-note">Ingat, gaya belajar bukan label tetap. Kamu bisa punya lebih dari satu cara yang terasa cocok. <span>♡</span></div>
            <button className="button button--dark restart-button" onClick={restartQuiz}>Coba lagi <span>↻</span></button>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <a className="brand brand--footer" href="#home" onClick={restartQuiz}><span className="brand-mark"><img className="brand-logo" src={brandLogo} alt="" /></span><span className="brand-name">belajarpas</span></a>
        <span>Belajar dengan cara yang cocok buatmu. <i>✳</i></span>
        <span className="footer-note">Dibuat untuk perjalanan belajarmu <span>♡</span></span>
      </footer>
    </div>
  )
}

export default App
