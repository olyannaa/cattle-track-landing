import instructionsHtml from '@/content/instructions.html?raw'

export default function Instructions() {
  return (
    <div
      className="instructions-page"
      dangerouslySetInnerHTML={{ __html: instructionsHtml }}
    />
  )
}
