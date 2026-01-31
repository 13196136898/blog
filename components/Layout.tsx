import Link from 'next/link'

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div>
    <header className="bg-gray-100 py-4">
      <div className="container mx-auto px-4">
        <Link href="/"><h2 className="text-xl font-semibold">我的博客</h2></Link>
      </div>
    </header>
    <main>{children}</main>
    <footer className="text-center text-sm text-gray-500 py-8">© {new Date().getFullYear()} 我的博客</footer>
  </div>
)

export default Layout
