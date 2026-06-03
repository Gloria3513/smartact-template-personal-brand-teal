import content from '../content.json'

type Book = { title: string; desc: string; year: string; imageUrl: string }
type Talk = { title: string; venue: string; date: string }
type Contact = { email: string; instagram: string; youtube: string; blog: string }

const data = content as {
  name: string
  roles: string[]
  tagline: string
  bio: string
  books: Book[]
  talks: Talk[]
  contact: Contact
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Nav */}
      <nav
        className="sticky top-0 z-50 shadow-sm"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="text-white font-bold text-lg">{data.name}</span>
          <div className="hidden sm:flex gap-6 text-white text-sm font-medium">
            <a href="#bio" className="hover:opacity-75 transition-opacity">소개</a>
            <a href="#books" className="hover:opacity-75 transition-opacity">책</a>
            <a href="#talks" className="hover:opacity-75 transition-opacity">강연</a>
            <a href="#contact" className="hover:opacity-75 transition-opacity">연락</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        className="py-24 px-4 text-white text-center"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">{data.name}</h1>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {data.roles.map((role) => (
              <span
                key={role}
                className="px-4 py-1.5 rounded-full text-sm font-semibold"
                style={{ backgroundColor: 'var(--color-accent)', color: '#1a1a1a' }}
              >
                {role}
              </span>
            ))}
          </div>
          <p className="text-xl sm:text-2xl font-light leading-relaxed opacity-90 max-w-2xl mx-auto">
            {data.tagline}
          </p>
        </div>
      </section>

      {/* Bio */}
      <section id="bio" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8" style={{ color: 'var(--color-primary)' }}>
            소개
          </h2>
          <p className="text-lg leading-relaxed text-gray-700">{data.bio}</p>
        </div>
      </section>

      {/* Books */}
      <section id="books" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-10" style={{ color: 'var(--color-primary)' }}>
            저서
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.books.map((book) => (
              <div
                key={book.title}
                className="border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                {book.imageUrl ? (
                  <img src={book.imageUrl} alt={book.title} className="w-full h-48 object-cover" />
                ) : (
                  <div
                    className="w-full h-48 flex items-center justify-center text-white text-4xl font-bold"
                    style={{ backgroundColor: 'var(--color-primary)' }}
                  >
                    📖
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-bold text-lg">{book.title}</h3>
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full ml-2 shrink-0"
                      style={{ backgroundColor: 'var(--color-accent)', color: '#1a1a1a' }}
                    >
                      {book.year}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm">{book.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Talks */}
      <section id="talks" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-10" style={{ color: 'var(--color-primary)' }}>
            강연
          </h2>
          <ul className="space-y-4">
            {data.talks.map((talk) => (
              <li
                key={talk.title + talk.date}
                className="flex items-start gap-4 bg-white rounded-2xl px-6 py-5 shadow-sm"
              >
                <span
                  className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  {talk.date.slice(-2)}
                </span>
                <div>
                  <p className="font-semibold text-gray-800">{talk.title}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{talk.venue} · {talk.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--color-primary)' }}>
            연락하기
          </h2>
          <p className="text-gray-500 mb-8">강연 요청, 원고 문의, 협업 제안을 환영합니다.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {data.contact.email && (
              <a
                href={`mailto:${data.contact.email}`}
                className="px-6 py-3 rounded-full text-white font-semibold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                이메일 보내기
              </a>
            )}
            {data.contact.instagram && (
              <a
                href={data.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full font-semibold border-2 hover:opacity-80 transition-opacity"
                style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
              >
                Instagram
              </a>
            )}
            {data.contact.youtube && (
              <a
                href={data.contact.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full font-semibold border-2 hover:opacity-80 transition-opacity"
                style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
              >
                YouTube
              </a>
            )}
            {data.contact.blog && (
              <a
                href={data.contact.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full font-semibold border-2 hover:opacity-80 transition-opacity"
                style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
              >
                블로그
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-8 px-4 text-center text-white text-sm"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        <p>© {new Date().getFullYear()} {data.name}. All rights reserved.</p>
        <p className="mt-1 opacity-60 text-xs">Powered by Smartact Template</p>
      </footer>
    </main>
  )
}
