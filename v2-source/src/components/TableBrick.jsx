const iconMap = {
  person: 'ID',
  phone: 'DT',
  score: 'NPS',
  headset: 'AG',
};

export default function TableBrick({
  draggable = false,
  onDragStart,
  onChoose,
  selected,
  table,
}) {
  return (
    <button
      aria-pressed={selected}
      className={`table-brick brick-${table.accent} ${selected ? 'is-selected' : ''}`}
      draggable={draggable}
      type="button"
      onClick={() => onChoose(table.id)}
      onDragStart={onDragStart}
    >
      <span className="brick-studs" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="brick-main">
        <span className="brick-icon" aria-hidden="true">
          {iconMap[table.icon]}
        </span>
        <span>
          <strong>{table.displayName}</strong>
          <small>{table.name}</small>
        </span>
      </span>
      <span className="brick-columns">
        PK: <strong>{table.primaryKey}</strong>
      </span>
    </button>
  );
}
