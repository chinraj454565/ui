import { PostsClient } from "@/api/clients/PostClient"
import LandingTemplate from "@/modules/old-landing/template"
import type { FC } from "react"

interface ModernLandingPageProps {}

const ModernLandingPage: FC<ModernLandingPageProps> = async () => {
  const postsClient = new PostsClient()

  const posts = await postsClient.all()

  return (
    <>
      <LandingTemplate posts={posts || []} />
    </>
  )
}

export default ModernLandingPage
