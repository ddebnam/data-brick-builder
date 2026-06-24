export default function BuildArea({
  relationships,
  selectedRelationshipIds,
  selectedTableIds,
  tablesById,
}) {
  const activeRelationships = relationships.filter((relationship) =>
    selectedRelationshipIds.includes(relationship.id),
  );

  return (
    <section className="build-area" aria-label="Build area">
      <div className="build-area-header">
        <div>
          <p className="eyebrow">Build Area</p>
          <h2>Snapped bricks</h2>
        </div>
        <span>{selectedTableIds.length} table bricks</span>
      </div>

      <div className={`build-plate ${selectedTableIds.length === 0 ? 'is-empty' : ''}`}>
        {selectedTableIds.length === 0 && (
          <p className="empty-build">Choose a table brick to place it here.</p>
        )}

        {selectedTableIds.map((tableId) => {
          const table = tablesById[tableId];
          return (
            <div className={`mini-brick brick-${table.accent}`} key={table.id}>
              <span className="mini-studs" aria-hidden="true">
                <span />
                <span />
              </span>
              <strong>{table.displayName}</strong>
              <small>{table.primaryKey}</small>
            </div>
          );
        })}
      </div>

      <div className="relationship-lines">
        <h3>Connection lines</h3>
        {activeRelationships.length === 0 ? (
          <p>No relationship lines snapped in yet.</p>
        ) : (
          activeRelationships.map((relationship) => (
            <div className="relationship-line" key={relationship.id}>
              <span>{tablesById[relationship.from].name}</span>
              <i aria-hidden="true" />
              <strong>
                {relationship.fromColumn} = {relationship.toColumn}
              </strong>
              <i aria-hidden="true" />
              <span>{tablesById[relationship.to].name}</span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
