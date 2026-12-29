import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { remarkSoftBreaks } from "@/lib/remarkSoftBreaks";

interface ResearchBodyProps {
  content: string;
}

export default function ResearchBody({ content }: ResearchBodyProps) {
  return (
    <section
      style={{
        fontFamily: "var(--font-mincho)",
        fontSize: "16px",
        lineHeight: 1.9,
        color: "var(--color-text)",
        maxWidth: "680px",
        margin: "0 auto",
      }}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkSoftBreaks]}
        components={{
          h2: ({ children }) => (
            <h2
              style={{
                fontSize: "19px",
                fontWeight: 600,
                marginTop: "36px",
                marginBottom: "12px",
                paddingBottom: "8px",
                borderBottom: "1px solid var(--color-border)",
                letterSpacing: "0.05em",
              }}
            >
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3
              style={{
                fontSize: "16px",
                fontWeight: 600,
                marginTop: "28px",
                marginBottom: "10px",
                color: "var(--color-accent)",
              }}
            >
              {children}
            </h3>
          ),
          // 表：幅が足りないスマートフォンでは、表だけが横にスクロールする
          table: ({ children }) => (
            <div style={{ overflowX: "auto", margin: "24px 0" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "14px",
                  lineHeight: 1.7,
                }}
              >
                {children}
              </table>
            </div>
          ),
          th: ({ children, style }) => (
            <th
              style={{
                textAlign: "left",
                ...style,
                fontWeight: 600,
                padding: "10px 12px",
                borderBottom: "2px solid var(--color-border)",
              }}
            >
              {children}
            </th>
          ),
          td: ({ children, style }) => (
            <td
              style={{
                ...style,
                padding: "10px 12px",
                borderBottom: "1px solid var(--color-border)",
                verticalAlign: "top",
              }}
            >
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </section>
  );
}
