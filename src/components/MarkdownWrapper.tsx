import ReactMarkdown from 'react-markdown'

export default function MarkdownWrapper({ children }: { children: string }) {
  return (
    <ReactMarkdown
    components={{
      h1: ({node, ...props}) => <h1 {...props} />,
      h2: ({node, ...props}) => <h2 {...props} />,
      h3: ({node, ...props}) => <h3 {...props} />,
      p: ({node, ...props}) => <p {...props} />,
      ul: ({node, ...props}) => <ul {...props} />,
      ol: ({node, ...props}) => <ol {...props} />,
      li: ({node, ...props}) => <li {...props} />,
      table: ({node, ...props}) => (
        <div>
          <table {...props} />
        </div>
      ),
      thead: ({node, ...props}) => <thead {...props} />,
      th: ({node, ...props}) => <th {...props} />,
      td: ({node, ...props}) => <td {...props} />,
      blockquote: ({node, ...props}) => (
        <blockquote {...props} />
      ),
      code: ({node, ...props}: any) => 
        props.inline ? (
          <code {...props} />
        ) : (
          <code {...props} />
        ),
      hr: ({node, ...props}) => <hr {...props} />,
      strong: ({node, ...props}) => <strong {...props} />,
      em: ({node, ...props}) => <em {...props} />
    }}>
    {children}
  </ReactMarkdown>
  )

}