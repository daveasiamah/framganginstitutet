import React from "react"
import {
  documentToReactComponents,
  Options,
} from "@contentful/rich-text-react-renderer"
import {
  BLOCKS,
  INLINES,
  MARKS,
  Document,
  Node,
} from "@contentful/rich-text-types"

// Define props for the component
interface RichTextRendererProps {
  richText: Document // Contentful rich text document
}

// Explicitly typing `node` and `children` parameters
const RichTextRenderer: React.FC<RichTextRendererProps> = ({ richText }) => {
  // Define options to customize rendering
  const options: Options = {
    renderMark: {
      [MARKS.BOLD]: (text) => <strong className="font-semibold">{text}</strong>,
      [MARKS.ITALIC]: (text) => <em className="italic">{text}</em>,
      [MARKS.CODE]: (text) => (
        <code className="bg-gray-100 px-1 rounded text-sm font-mono">
          {text}
        </code>
      ),
    },
    renderNode: {
      [BLOCKS.HEADING_1]: (node: Node, children: React.ReactNode) => (
        <h1 className="text-4xl font-geist font-bold mb-6">{children}</h1>
      ),
      [BLOCKS.HEADING_2]: (node: Node, children: React.ReactNode) => (
        <h2 className="text-2xl font-geist font-semibold mb-4">{children}</h2>
      ),
      [BLOCKS.HEADING_3]: (node: Node, children: React.ReactNode) => (
        <h3 className="text-xl font-geist font-semibold mb-4">{children}</h3>
      ),
      [BLOCKS.HEADING_4]: (node: Node, children: React.ReactNode) => (
        <h4 className="text-lg font-geist font-semibold mb-3">{children}</h4>
      ),
      [BLOCKS.HEADING_5]: (node: Node, children: React.ReactNode) => (
        <h5 className="text-base font-geist font-semibold mb-2">{children}</h5>
      ),
      [BLOCKS.HEADING_6]: (node: Node, children: React.ReactNode) => (
        <h6 className="text-sm font-geist font-semibold mb-2">{children}</h6>
      ),
      [BLOCKS.PARAGRAPH]: (node: Node, children: React.ReactNode) => (
        <p className="text-[15px] leading-relaxed mb-4 font-geist">
          {children}
        </p>
      ),
      [BLOCKS.UL_LIST]: (node: Node, children: React.ReactNode) => (
        <ul className="ml-6 mb-4 list-disc">{children}</ul>
      ),
      [BLOCKS.OL_LIST]: (node: Node, children: React.ReactNode) => (
        <ol className="list-decimal ml-6 mb-4">{children}</ol>
      ),
      [BLOCKS.LIST_ITEM]: (node: Node, children: React.ReactNode) => (
        <li className="mb-2">{children}</li>
      ),
      [BLOCKS.QUOTE]: (node: Node, children: React.ReactNode) => (
        <blockquote className="border-l-4 pl-4 italic text-gray-700 my-4">
          {children}
        </blockquote>
      ),
      [BLOCKS.TABLE]: (node: Node, children: React.ReactNode) => (
        <div className="overflow-x-auto my-4">
          <table className="min-w-full table-auto border-collapse">
            {children}
          </table>
        </div>
      ),
      [BLOCKS.TABLE_ROW]: (node: Node, children: React.ReactNode) => (
        <tr className="border-t">{children}</tr>
      ),
      [BLOCKS.TABLE_CELL]: (node: Node, children: React.ReactNode) => (
        <td className="p-2 align-top border">{children}</td>
      ),
      // [BLOCKS.CODE]: (node: any) => {
      //   const code = node?.content?.[0]?.value || ""
      //   const lang = node?.data?.language || ""
      //   return (
      //     <pre className="my-4 bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-sm">
      //       <code className={lang ? `language-${lang}` : undefined}>
      //         {code}
      //       </code>
      //     </pre>
      //   )
      // },
      [BLOCKS.HR]: () => <hr className="my-6 border-gray-200" />,
      [BLOCKS.EMBEDDED_ASSET]: (node: any) => {
        const target = node?.data?.target
        const url = target?.fields?.file?.url
        const alt = target?.fields?.title || target?.fields?.description || ""
        if (!url) return null
        const base = url.startsWith("http") ? url : `https:${url}`
        const widths = [320, 640, 1024, 1600]
        const srcSet = widths
          .map((w) => `${base}?w=${w}&fm=jpg&q=80 ${w}w`)
          .join(", ")
        const src = `${base}?w=1024&fm=jpg&q=80`

        return (
          <div className="my-6">
            <img
              src={src}
              srcSet={srcSet}
              sizes="(max-width: 640px) 100vw, 640px"
              alt={alt}
              loading="lazy"
              className="w-full h-auto rounded"
            />
          </div>
        )
      },
      [BLOCKS.EMBEDDED_ENTRY]: (node: any, children: React.ReactNode) => {
        // Render a generic container for embedded entries; customize as needed
        const entry = node?.data?.target
        return (
          <div className="embedded-entry my-4 p-4 border rounded bg-gray-50">
            {entry?.fields ? (
              <pre className="whitespace-pre-wrap text-sm">
                {JSON.stringify(entry.fields, null, 2)}
              </pre>
            ) : (
              children
            )}
          </div>
        )
      },
      [INLINES.HYPERLINK]: (node: Node, children: React.ReactNode) => {
        const uri = (node.data as { uri: string }).uri
        return (
          <a
            href={uri}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline hover:text-blue-800"
          >
            {children}
          </a>
        )
      },
      [INLINES.ASSET_HYPERLINK]: (node: any, children: React.ReactNode) => {
        const uri = node?.data?.target?.fields?.file?.url
        const src = uri?.startsWith("http") ? uri : `https:${uri}`
        return (
          <a href={src} target="_blank" rel="noopener noreferrer">
            {children}
          </a>
        )
      },
      [INLINES.ENTRY_HYPERLINK]: (node: any, children: React.ReactNode) => {
        // Link to internal entry – attempt to resolve slug/title if present
        const target = node?.data?.target
        const url = target?.fields?.slug ? `/${target.fields.slug}` : undefined
        return url ? (
          <a href={url} className="underline text-blue-600">
            {children}
          </a>
        ) : (
          <span>{children}</span>
        )
      },
    },
  }

  return (
    <div className="rich-text-content font-geist [&>*]:font-geist">
      {documentToReactComponents(richText, options)}
    </div>
  )
}

export default RichTextRenderer
