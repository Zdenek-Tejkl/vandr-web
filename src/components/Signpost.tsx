// Rozcestník: tabulka se špičkou a pásová turistická značka. Podpis webu, používej jen na části cesty.
export function Signpost({ title, note, as: Tag = "p" }: { title: string; note?: string; as?: "p" | "h2" }) {
  return (
    <div className="signpost">
      <span className="trail-mark" aria-hidden="true" />
      <Tag className="signpost-board">
        <span className="signpost-title">{title}</span>
        {note ? <small className="signpost-note">{note}</small> : null}
      </Tag>
    </div>
  );
}
