import Head from 'next/head'
import Link from 'next/link'
import { getAllPosts } from '../lib/posts'

export default function Home({ posts }: { posts: {slug:string,title:string,date:string|null}[] }) {
  return (
    <div className="container mx-auto p-6">
      <Head><title>我的博客</title></Head>
      <h1 className="text-3xl font-bold mb-4">我的博客</h1>
      <ul>
        {posts.map(p=>(
          <li key={p.slug} className="mb-3">
            <Link href={`/posts/${p.slug}`} className="text-blue-600 hover:underline">{p.title}</Link>
            <div className="text-sm text-gray-500">{p.date}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export async function getStaticProps() {
  const posts = getAllPosts()
  return { props: { posts } }
}
