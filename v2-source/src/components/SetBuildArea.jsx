function DropSlot({
  children,
  className = '',
  handleDrop,
  label,
  targetId,
  type,
}) {
  return (
    <div
      className={`drop-slot ${className}`}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => handleDrop(event, type, targetId)}
    >
      <span className="slot-label">{label}</span>
      {children}
    </div>
  );
}

function MiniTable({ table }) {
  return (
    <div className={`mini-brick brick-${table.accent}`}>
      <span className="mini-studs" aria-hidden="true">
        <span />
        <span />
      </span>
      <strong>{table.displayName}</strong>
      <small>{table.primaryKey}</small>
    </div>
  );
}

function EmptyShape({ label }) {
  return (
    <div className="empty-shape">
      <span aria-hidden="true" />
      <strong>{label}</strong>
    </div>
  );
}

function ColumnTile({ column }) {
  return (
    <div className="wall-tile">
      <strong>{column.label}</strong>
      <span>{column.explanation}</span>
    </div>
  );
}

function BridgeModel({
  handleDrop,
  lesson,
  relationshipsById,
  selectedRelationshipIds,
  selectedTableIds,
  tablesById,
}) {
  const requiredRelationship = relationshipsById[lesson.requiredRelationshipIds[0]];
  const leftTable = tablesById[requiredRelationship.from];
  const rightTable = tablesById[requiredRelationship.to];
  const bridgeSelected = selectedRelationshipIds.includes(requiredRelationship.id);

  return (
    <div className="bridge-model">
      <DropSlot
        className="island-slot"
        handleDrop={handleDrop}
        label={`${leftTable.displayName} island`}
        targetId={leftTable.id}
        type="table"
      >
        {selectedTableIds.includes(leftTable.id) ? (
          <MiniTable table={leftTable} />
        ) : (
          <EmptyShape label={leftTable.displayName} />
        )}
      </DropSlot>

      <DropSlot
        className={`bridge-gap ${bridgeSelected ? 'is-built' : ''}`}
        handleDrop={handleDrop}
        label="Shared-key bridge"
        targetId={requiredRelationship.id}
        type="relationship"
      >
        <div className="bridge-span">
          <i aria-hidden="true" />
          <strong>
            {bridgeSelected
              ? `${requiredRelationship.fromColumn} = ${requiredRelationship.toColumn}`
              : 'Drop surveys.call_id -> calls.call_id'}
          </strong>
          <i aria-hidden="true" />
        </div>
      </DropSlot>

      <DropSlot
        className="island-slot"
        handleDrop={handleDrop}
        label={`${rightTable.displayName} island`}
        targetId={rightTable.id}
        type="table"
      >
        {selectedTableIds.includes(rightTable.id) ? (
          <MiniTable table={rightTable} />
        ) : (
          <EmptyShape label={rightTable.displayName} />
        )}
      </DropSlot>
    </div>
  );
}

function ClueBoard({ handleDrop, lesson, selectedTableIds, tablesById }) {
  const clueSlots = [
    {
      id: 'surveys',
      clue: 'Detractor status',
      hint: 'Where the NPS score lives',
    },
    {
      id: 'calls',
      clue: 'Last month',
      hint: 'Where the call date lives',
    },
  ];

  return (
    <div className="clue-board-model">
      {clueSlots.map((slot) => (
        <DropSlot
          className="clue-slot"
          handleDrop={handleDrop}
          key={slot.id}
          label={slot.clue}
          targetId={slot.id}
          type="table"
        >
          {selectedTableIds.includes(slot.id) ? (
            <MiniTable table={tablesById[slot.id]} />
          ) : (
            <EmptyShape label={slot.hint} />
          )}
        </DropSlot>
      ))}

      <div className="optional-bin">
        <span>Bonus detail bricks</span>
        {lesson.optionalTableIds.map((tableId) => (
          <div className="optional-chip" key={tableId}>
            {tablesById[tableId].displayName}
          </div>
        ))}
      </div>
    </div>
  );
}

function FoundationModel({ handleDrop, lesson, selectedTableIds, tablesById }) {
  const sourceTableId = lesson.requiredTableIds[0];
  const sourceTable = tablesById[sourceTableId];

  return (
    <div className="foundation-model">
      <div className="foundation-shadow" aria-hidden="true" />
      <DropSlot
        className="foundation-slot"
        handleDrop={handleDrop}
        label="Source of truth foundation"
        targetId={sourceTableId}
        type="table"
      >
        {selectedTableIds.includes(sourceTableId) ? (
          <MiniTable table={sourceTable} />
        ) : (
          <EmptyShape label="Drop the table that owns detractor status" />
        )}
      </DropSlot>
      <div className="foundation-note">
        <strong>Foundation rule</strong>
        <span>The source table should own the fact the question depends on.</span>
      </div>
    </div>
  );
}

function DisplayWall({ columnsById, handleDrop, lesson, selectedColumnIds }) {
  return (
    <div className="display-wall-model">
      {lesson.requiredColumnIds.map((columnId) => (
        <DropSlot
          className="report-slot"
          handleDrop={handleDrop}
          key={columnId}
          label={columnsById[columnId].name}
          targetId={columnId}
          type="column"
        >
          {selectedColumnIds.includes(columnId) ? (
            <ColumnTile column={columnsById[columnId]} />
          ) : (
            <EmptyShape label={`Drop ${columnsById[columnId].label}`} />
          )}
        </DropSlot>
      ))}
    </div>
  );
}

function SqlTrain({ handleDrop, queryParts, queryPartsById, selectedQueryPartIds }) {
  return (
    <div className="sql-train-model">
      <div className="track-line" aria-hidden="true" />
      {queryParts.map((part) => (
        <DropSlot
          className={`train-slot ${selectedQueryPartIds.includes(part.id) ? 'is-built' : ''}`}
          handleDrop={handleDrop}
          key={part.id}
          label={part.name}
          targetId={part.id}
          type="query-part"
        >
          {selectedQueryPartIds.includes(part.id) ? (
            <div className="train-car">
              <strong>{queryPartsById[part.id].label}</strong>
              <span>{queryPartsById[part.id].name}</span>
            </div>
          ) : (
            <EmptyShape label={`Drop ${part.label}`} />
          )}
        </DropSlot>
      ))}
    </div>
  );
}

export default function SetBuildArea({
  columnsById,
  handleDrop,
  lesson,
  queryParts,
  queryPartsById,
  relationshipsById,
  selectedColumnIds,
  selectedQueryPartIds,
  selectedRelationshipIds,
  selectedTableIds,
  tablesById,
}) {
  return (
    <section className="set-build-area" aria-label="Build set">
      <div className="build-area-header">
        <div>
          <p className="eyebrow">{lesson.setName}</p>
          <h2>Blueprint table</h2>
        </div>
        <span>{lesson.setGoal}</span>
      </div>

      <div className={`set-stage model-${lesson.setType}`}>
        {lesson.setType === 'clue-board' && (
          <ClueBoard
            handleDrop={handleDrop}
            lesson={lesson}
            selectedTableIds={selectedTableIds}
            tablesById={tablesById}
          />
        )}

        {lesson.setType === 'foundation' && (
          <FoundationModel
            handleDrop={handleDrop}
            lesson={lesson}
            selectedTableIds={selectedTableIds}
            tablesById={tablesById}
          />
        )}

        {lesson.setType === 'bridge' && (
          <BridgeModel
            handleDrop={handleDrop}
            lesson={lesson}
            relationshipsById={relationshipsById}
            selectedRelationshipIds={selectedRelationshipIds}
            selectedTableIds={selectedTableIds}
            tablesById={tablesById}
          />
        )}

        {lesson.setType === 'display-wall' && (
          <DisplayWall
            columnsById={columnsById}
            handleDrop={handleDrop}
            lesson={lesson}
            selectedColumnIds={selectedColumnIds}
          />
        )}

        {lesson.setType === 'sql-train' && (
          <SqlTrain
            handleDrop={handleDrop}
            queryParts={queryParts}
            queryPartsById={queryPartsById}
            selectedQueryPartIds={selectedQueryPartIds}
          />
        )}
      </div>
    </section>
  );
}
