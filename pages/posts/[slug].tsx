import { GetStaticPaths, GetStaticProps } from 'next'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { serialize } from 'next-mdx-remote/serialize'
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote'
import Layout from '../../components/Layout'

type Props = {
  source: MDXRemoteSerializeResult
  frontMatter: { [key: string]: any }
}

export default function Post({ source, frontMatter }: Props) {
  return (
    <Layout>
      <article className="prose lg:prose-xl mx-auto py-8">
        <h1>{frontMatter.title}</h1>
        <p className="text-sm text-gray-500">{frontMatter.date}</p>
        <MDXRemote {...source} />
      </article>
    </Layout>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const files = fs.readdirSync(path.join(process.cwd(), 'content/posts'))
  const paths = files.map(name => ({ params: { slug: name.replace(/\.mdx?$/, '') } }))
  return { paths, fallback: false }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug as string
  const filePath = path.join(process.cwd(), 'content/posts', `${slug}.mdx`)
  const source = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(source)
  const mdxSource = await serialize(content)
  return { props: { source: mdxSource, frontMatter: data } }
}
