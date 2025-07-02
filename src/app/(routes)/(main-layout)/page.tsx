import { PostsClient } from "@/api/clients/PostClient"
import ModernLandingTemplate from "@/modules/landing/templates"
import type { FC } from "react"

interface LandingPageProps {}

const LandingPage: FC<LandingPageProps> = async () => {
  const postsClient = new PostsClient()

  const posts = await postsClient.all()

  return (
    <>
      <ModernLandingTemplate posts={posts || []} />
    </>
  )
}

export default LandingPage
