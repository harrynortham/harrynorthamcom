import { Fragment, type CSSProperties } from "react"
import { h1Style } from "./styles"

// Big headline whose letters drop in one by one and wobble on hover. Works in server components.
export default function DropTitle({ text, style, startDelay = 0.15 }: { text: string; style?: CSSProperties; startDelay?: number }) {
    let i = 0
    return (
        <h1 aria-label={text} style={{ ...h1Style, ...style }}>
            {text.split(" ").map((word, w) => (
                <Fragment key={w}>
                {w > 0 && " "}
                <span aria-hidden="true" style={{ display: "inline-block", whiteSpace: "nowrap" }}>
                    {word.split("").map((ch, j) => (
                        <span key={j} className="rd-letter" style={{ animationDelay: `${(startDelay + 0.06 * i++).toFixed(2)}s` }}>{ch}</span>
                    ))}
                </span>
                </Fragment>
            ))}
        </h1>
    )
}
