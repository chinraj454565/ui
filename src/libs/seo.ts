import { Metadata } from "next"

interface GetSeoMetadataProps extends Metadata {
  title: string
  description: string
}
export const getSeoMetadata = ({
  title,
  description,
}: GetSeoMetadataProps): Metadata => {
  return {
    title,
    description,
  }
}
