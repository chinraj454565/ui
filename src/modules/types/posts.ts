export type WordpressPost = {
  id: number
  date: string
  date_gmt: string
  guid: {
    rendered: string
  }
  modified: string
  modified_gmt: string
  slug: string
  status: string
  type: string
  link: string
  title: {
    rendered: string
  }
  content: {
    rendered: string
    protected: boolean
  }
  excerpt: {
    rendered: string
    protected: boolean
  }
  author: number
  featured_media: number
  comment_status: string
  ping_status: string
  sticky: boolean
  template: string
  format: string
  meta: {
    _mo_disable_npp: string
    footnotes: string
  }
  categories: number[]
  tags: number[]
  class_list: string[]
  _links: {
    self: Array<{
      href: string
    }>
    collection: Array<{
      href: string
    }>
    about: Array<{
      href: string
    }>
    author: Array<{
      embeddable: boolean
      href: string
    }>
    replies: Array<{
      embeddable: boolean
      href: string
    }>
    "version-history": Array<{
      count: number
      href: string
    }>
    "predecessor-version": Array<{
      id: number
      href: string
    }>
    "wp:featuredmedia": Array<{
      embeddable: boolean
      href: string
    }>
    "wp:attachment": Array<{
      href: string
    }>
    "wp:term": Array<{
      taxonomy: string
      embeddable: boolean
      href: string
    }>
    curies: Array<{
      name: string
      href: string
      templated: boolean
    }>
  }
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      id: number
      date: string
      slug: string
      type: string
      link: string
      title: {
        rendered: string
      }
      author: number
      featured_media: number
      caption: {
        rendered: string
      }
      alt_text: string
      media_type: string
      mime_type: string
      media_details: {
        width: number
        height: number
        file: string
        filesize: number
        sizes: {
          medium: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          large: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          thumbnail: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          medium_large: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          pixelwars_core_image_size_1: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          pixelwars_core_image_size_2: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          pixelwars_core_image_size_3: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          fiat_thumb: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          theblogger_image_size_1: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          theblogger_image_size_2: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          theblogger_image_size_3: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          theblogger_image_size_4: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          theblogger_image_size_5: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          theblogger_image_size_6: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          tptn_thumbnail: {
            file: string
            width: number
            height: number
            filesize: number
            mime_type: string
            source_url: string
          }
          full: {
            file: string
            width: number
            height: number
            mime_type: string
            source_url: string
          }
        }
        image_meta: {
          aperture: string
          credit: string
          camera: string
          caption: string
          created_timestamp: string
          copyright: string
          focal_length: string
          iso: string
          shutter_speed: string
          title: string
          orientation: string
          keywords: string[]
        }
      }
      source_url: string
      _links: {
        self: Array<{
          href: string
        }>
        collection: Array<{
          href: string
        }>
        about: Array<{
          href: string
        }>
        author: Array<{
          embeddable: boolean
          href: string
        }>
        replies: Array<{
          embeddable: boolean
          href: string
        }>
      }
    }>
    "wp:term": Array<
      Array<{
        id: number
        link: string
        name: string
        slug: string
        taxonomy: "category" | "post_tag"
        embeddable: boolean
        href: string
        _links: {
          self: Array<{
            href: string
          }>
          collection: Array<{
            href: string
          }>
          about: Array<{
            href: string
          }>
          "wp:post_type": Array<{
            href: string
          }>
          curies: Array<{
            name: string
            href: string
            templated: boolean
          }>
        }
      }>
    >
  }
}
