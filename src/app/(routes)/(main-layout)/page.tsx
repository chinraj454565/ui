import { PostsClient } from "@/api/clients/PostClient"
import LandingTemplate from "@/modules/landing/template"
import type { FC } from "react"

interface LandingPageProps {}

const LandingPage: FC<LandingPageProps> = async () => {
  const postsClient = new PostsClient()

  const posts = await postsClient.all()

  return (
    <>
      <LandingTemplate posts={posts || []} />
    </>
  )
}

export default LandingPage
