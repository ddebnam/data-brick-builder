import { useEffect, useMemo, useRef, useState } from 'react';
import FeedbackPanel from './FeedbackPanel.jsx';
import SetBuildArea from './SetBuildArea.jsx';
import TableBrick from './TableBrick.jsx';

function includesAll(selectedIds, requiredIds = []) {
  return requiredIds.every((id) => selectedIds.includes(id));
}

function toggleId(selectedIds, id) {
  return selectedIds.includes(id)
    ? selectedIds.filter((selectedId) => selectedId !== id)
    : [...selectedIds, id];
}

function getColumnFeedback(column) {
  if (column.required) {
    return {
      tone: 'success',
      title: 'Useful column snapped in.',
      message: `${column.label} belongs in this build. ${column.explanation}`,
    };
  }

  return {
    tone: 'gentle',
    title: 'Good thinking for later.',
    message: `${column.label} is a real column, but it is optional for this first report. ${column.explanation}`,
  };
}

function getDragPayload(event) {
  const rawPayload =
    event.dataTransfer.getData('application/json') ||
    event.dataTransfer.getData('text/plain');

  try {
    return JSON.parse(rawPayload);
  } catch {
    return null;
  }
}

export default function LevelScreen({
  columns,
  completedLevelIds,
  lesson,
  onBackToMap,
  onComplete,
  onNextLevel,
  onShowSql,
  queryParts,
  relationships,
  tables,
}) {
  const [selectedTableIds, setSelectedTableIds] = useState(
    lesson.preselectedTableIds ?? [],
  );
  const [selectedColumnIds, setSelectedColumnIds] = useState(
    lesson.preselectedColumnIds ?? [],
  );
  const [selectedRelationshipIds, setSelectedRelationshipIds] = useState(
    lesson.preselectedRelationshipIds ?? [],
  );
  const [selectedQueryPartIds, setSelectedQueryPartIds] = useState(
    lesson.preselectedQueryPartIds ?? [],
  );
  const [hintIndex, setHintIndex] = useState(-1);
  const [showExplanation, setShowExplanation] = useState(false);
  const [levelCompleted, setLevelCompleted] = useState(
    completedLevelIds.includes(lesson.id),
  );
  const [feedback, setFeedback] = useState({
    tone: 'info',
    title: lesson.setName ?? lesson.title,
    message: lesson.setGoal ?? lesson.shortExplanation,
  });
  const completedOnce = useRef(completedLevelIds.includes(lesson.id));

  const tablesById = useMemo(
    () => Object.fromEntries(tables.map((table) => [table.id, table])),
    [tables],
  );
  const columnsById = useMemo(
    () => Object.fromEntries(columns.map((column) => [column.id, column])),
    [columns],
  );
  const relationshipsById = useMemo(
    () =>
      Object.fromEntries(
        relationships.map((relationship) => [relationship.id, relationship]),
      ),
    [relationships],
  );
  const queryPartsById = useMemo(
    () => Object.fromEntries(queryParts.map((part) => [part.id, part])),
    [queryParts],
  );
  const columnsByTable = useMemo(() => {
    return tables.reduce((groups, table) => {
      groups[table.id] = columns.filter((column) => column.tableId === table.id);
      return groups;
    }, {});
  }, [columns, tables]);

  const readyToComplete =
    includesAll(selectedTableIds, lesson.requiredTableIds) &&
    includesAll(selectedColumnIds, lesson.requiredColumnIds) &&
    includesAll(selectedRelationshipIds, lesson.requiredRelationshipIds) &&
    includesAll(selectedQueryPartIds, lesson.requiredQueryPartIds);

  useEffect(() => {
    setSelectedTableIds(lesson.preselectedTableIds ?? []);
    setSelectedColumnIds(lesson.preselectedColumnIds ?? []);
    setSelectedRelationshipIds(lesson.preselectedRelationshipIds ?? []);
    setSelectedQueryPartIds(lesson.preselectedQueryPartIds ?? []);
    setHintIndex(-1);
    setShowExplanation(false);
    setLevelCompleted(completedLevelIds.includes(lesson.id));
    setFeedback({
      tone: 'info',
      title: lesson.setName ?? lesson.title,
      message: lesson.setGoal ?? lesson.shortExplanation,
    });
    completedOnce.current = completedLevelIds.includes(lesson.id);
  }, [lesson]);

  // Completion is based on the teaching goal for the level, not on a score.
  useEffect(() => {
    if (!lesson.isSqlReveal && readyToComplete && !completedOnce.current) {
      completedOnce.current = true;
      setLevelCompleted(true);
      setShowExplanation(true);
      setFeedback({
        tone: 'success',
        title: lesson.completionTitle,
        message: lesson.completionMessage,
      });
      onComplete(lesson.id);
    }
  }, [lesson, onComplete, readyToComplete]);

  const startDrag = (event, type, id) => {
    event.dataTransfer.effectAllowed = 'copyMove';
    event.dataTransfer.setData('application/json', JSON.stringify({ type, id }));
  };

  const chooseTable = (tableId) => {
    const isSelected = selectedTableIds.includes(tableId);
    setSelectedTableIds((current) => toggleId(current, tableId));

    if (isSelected) {
      setFeedback({
        tone: 'info',
        title: `${tablesById[tableId].displayName} lifted off the set.`,
        message:
          'No problem. Try adding it back if the business request needs what that table stores.',
      });
      return;
    }

    setFeedback({
      tone: lesson.requiredTableIds?.includes(tableId) ? 'success' : 'gentle',
      title: `${tablesById[tableId].displayName} brick snapped in.`,
      message: lesson.feedbackByTable[tableId],
    });
  };

  const chooseColumn = (columnId) => {
    const column = columnsById[columnId];
    const isSelected = selectedColumnIds.includes(columnId);
    setSelectedColumnIds((current) => toggleId(current, columnId));

    if (isSelected) {
      setFeedback({
        tone: 'info',
        title: `${column.label} lifted off the wall.`,
        message:
          'That is fine. A focused SQL query should only keep columns that help answer the request.',
      });
      return;
    }

    setFeedback(getColumnFeedback(column));
  };

  const chooseRelationship = (relationshipId) => {
    const relationship = relationshipsById[relationshipId];
    const needsTables = [relationship.from, relationship.to].filter(
      (tableId) => !selectedTableIds.includes(tableId),
    );

    if (needsTables.length > 0) {
      setFeedback({
        tone: 'gentle',
        title: 'Bridge needs its table islands first.',
        message: `Add ${needsTables.map((id) => tablesById[id].displayName).join(' and ')} before snapping this bridge piece into place.`,
      });
      return;
    }

    const isSelected = selectedRelationshipIds.includes(relationshipId);
    setSelectedRelationshipIds((current) => toggleId(current, relationshipId));
    setFeedback({
      tone: relationship.required ? 'success' : 'info',
      title: isSelected ? 'Bridge piece removed.' : 'Bridge piece snapped.',
      message: isSelected
        ? 'You can reconnect it anytime if the report needs those two tables to work together.'
        : relationship.feedback,
    });
  };

  const chooseQueryPart = (partId) => {
    const part = queryPartsById[partId];
    const isSelected = selectedQueryPartIds.includes(partId);
    setSelectedQueryPartIds((current) => toggleId(current, partId));
    setFeedback({
      tone: isSelected ? 'info' : 'success',
      title: isSelected ? `${part.label} train car removed.` : `${part.label} train car snapped on.`,
      message: part.explanation,
    });
  };

  const rejectDrop = (title, message) => {
    setFeedback({ tone: 'gentle', title, message });
  };

  const handleDrop = (event, expectedType, targetId) => {
    event.preventDefault();
    const payload = getDragPayload(event);

    if (!payload || payload.type !== expectedType) {
      rejectDrop(
        'That piece belongs in a different set area.',
        'Try matching table bricks to table slots, bridge pieces to bridge gaps, column tiles to report slots, and train cars to the SQL track.',
      );
      return;
    }

    if (targetId && payload.id !== targetId) {
      rejectDrop(
        'Close, but that shape does not fit this slot.',
        'Look for the piece whose label matches the empty slot. The shape of the set is teaching which data belongs where.',
      );
      return;
    }

    if (payload.type === 'table') {
      if (selectedTableIds.includes(payload.id)) {
        setFeedback({
          tone: 'success',
          title: `${tablesById[payload.id].displayName} is already snapped in.`,
          message: lesson.feedbackByTable[payload.id],
        });
        return;
      }
      chooseTable(payload.id);
    }

    if (payload.type === 'column') {
      if (selectedColumnIds.includes(payload.id)) {
        setFeedback(getColumnFeedback(columnsById[payload.id]));
        return;
      }
      chooseColumn(payload.id);
    }

    if (payload.type === 'relationship') {
      if (selectedRelationshipIds.includes(payload.id)) {
        setFeedback({
          tone: 'success',
          title: 'That bridge is already snapped in.',
          message: relationshipsById[payload.id].feedback,
        });
        return;
      }
      chooseRelationship(payload.id);
    }

    if (payload.type === 'query-part') {
      if (selectedQueryPartIds.includes(payload.id)) {
        setFeedback({
          tone: 'success',
          title: `${queryPartsById[payload.id].label} is already on the train.`,
          message: queryPartsById[payload.id].explanation,
        });
        return;
      }
      chooseQueryPart(payload.id);
    }
  };

  const revealSql = () => {
    if (!readyToComplete) {
      setFeedback({
        tone: 'gentle',
        title: 'One more train car check.',
        message:
          'The reveal needs the SQL train assembled with columns, source, joins, score filter, and date filter.',
      });
      return;
    }

    setLevelCompleted(true);
    setShowExplanation(true);
    onComplete(lesson.id);
    onShowSql();
  };

  const currentHint = hintIndex >= 0 ? lesson.hints[hintIndex] : '';
  const requiredTablesSelected = (lesson.requiredTableIds ?? []).filter((id) =>
    selectedTableIds.includes(id),
  ).length;
  const requiredColumnsSelected = (lesson.requiredColumnIds ?? []).filter((id) =>
    selectedColumnIds.includes(id),
  ).length;
  const requiredRelationshipsSelected = (lesson.requiredRelationshipIds ?? []).filter(
    (id) => selectedRelationshipIds.includes(id),
  ).length;
  const requiredQueryPartsSelected = (lesson.requiredQueryPartIds ?? []).filter((id) =>
    selectedQueryPartIds.includes(id),
  ).length;

  return (
    <section className={`level-screen set-screen set-${lesson.setType}`}>
      <header className="level-header">
        <button className="text-button" type="button" onClick={onBackToMap}>
          Back to map
        </button>
        <div>
          <p className="eyebrow">Level {lesson.number} Build Set</p>
          <h1>{lesson.title}</h1>
          <p className="business-request">"{lesson.businessRequest}"</p>
        </div>
      </header>

      <section className="instruction-panel set-intro">
        <div>
          <p className="eyebrow">{lesson.setName}</p>
          <h2>{lesson.prompt}</h2>
          <p>{lesson.shortExplanation}</p>
        </div>
        <div className="goal-chips">
          {(lesson.requiredTableIds?.length ?? 0) > 0 && (
            <span>
              Tables {requiredTablesSelected}/{lesson.requiredTableIds.length}
            </span>
          )}
          {(lesson.requiredRelationshipIds?.length ?? 0) > 0 && (
            <span>
              Bridges {requiredRelationshipsSelected}/{lesson.requiredRelationshipIds.length}
            </span>
          )}
          {(lesson.requiredColumnIds?.length ?? 0) > 0 && (
            <span>
              Columns {requiredColumnsSelected}/{lesson.requiredColumnIds.length}
            </span>
          )}
          {(lesson.requiredQueryPartIds?.length ?? 0) > 0 && (
            <span>
              Train Cars {requiredQueryPartsSelected}/{lesson.requiredQueryPartIds.length}
            </span>
          )}
        </div>
      </section>

      <div className="set-layout">
        <section className="parts-bin" aria-label="Parts bin">
          <div className="section-heading">
            <p className="eyebrow">Parts Bin</p>
            <h2>Drag pieces onto the set</h2>
          </div>

          <div className="parts-section">
            <h3>Table bricks</h3>
            <div className="brick-grid compact-brick-grid">
              {tables.map((table) => (
                <TableBrick
                  draggable
                  key={table.id}
                  onChoose={chooseTable}
                  onDragStart={(event) => startDrag(event, 'table', table.id)}
                  selected={selectedTableIds.includes(table.id)}
                  table={table}
                />
              ))}
            </div>
          </div>

          {lesson.showRelationships && (
            <div className="parts-section">
              <h3>Bridge pieces</h3>
              <div className="piece-list">
                {relationships.map((relationship) => (
                  <button
                    className={`bridge-piece ${
                      selectedRelationshipIds.includes(relationship.id)
                        ? 'is-selected'
                        : ''
                    }`}
                    draggable
                    key={relationship.id}
                    type="button"
                    onClick={() => chooseRelationship(relationship.id)}
                    onDragStart={(event) =>
                      startDrag(event, 'relationship', relationship.id)
                    }
                  >
                    <span>{relationship.required ? 'Main bridge' : 'Detail bridge'}</span>
                    <strong>{relationship.label}</strong>
                  </button>
                ))}
              </div>
            </div>
          )}

          {lesson.showColumns && (
            <div className="parts-section">
              <h3>Column tiles</h3>
              <div className="column-groups compact-column-groups">
                {tables.map((table) => (
                  <div className="column-group" key={table.id}>
                    <h3>{table.displayName}</h3>
                    <div>
                      {columnsByTable[table.id].map((column) => (
                        <button
                          className={`column-chip ${
                            selectedColumnIds.includes(column.id) ? 'is-selected' : ''
                          }`}
                          draggable
                          key={column.id}
                          type="button"
                          onClick={() => chooseColumn(column.id)}
                          onDragStart={(event) =>
                            startDrag(event, 'column', column.id)
                          }
                        >
                          {column.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {lesson.isSqlReveal && (
            <div className="parts-section">
              <h3>SQL train cars</h3>
              <div className="piece-list">
                {queryParts.map((part) => (
                  <button
                    className={`train-piece ${
                      selectedQueryPartIds.includes(part.id) ? 'is-selected' : ''
                    }`}
                    draggable
                    key={part.id}
                    type="button"
                    onClick={() => chooseQueryPart(part.id)}
                    onDragStart={(event) =>
                      startDrag(event, 'query-part', part.id)
                    }
                  >
                    <strong>{part.label}</strong>
                    <span>{part.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        <SetBuildArea
          columnsById={columnsById}
          handleDrop={handleDrop}
          lesson={lesson}
          queryParts={queryParts}
          queryPartsById={queryPartsById}
          relationships={relationships}
          relationshipsById={relationshipsById}
          selectedColumnIds={selectedColumnIds}
          selectedQueryPartIds={selectedQueryPartIds}
          selectedRelationshipIds={selectedRelationshipIds}
          selectedTableIds={selectedTableIds}
          tablesById={tablesById}
        />

        <div className="coach-column">
          <FeedbackPanel
            feedback={feedback}
            hint={currentHint}
            onExplain={() => setShowExplanation((value) => !value)}
            onHint={() =>
              setHintIndex((index) => (index + 1) % lesson.hints.length)
            }
            showExplanation={showExplanation}
            whyThisMatters={lesson.whyThisMatters}
          />

          {levelCompleted && !lesson.isSqlReveal && (
            <div className="complete-panel">
              <strong>{lesson.completionTitle}</strong>
              <p>{lesson.whyThisMatters}</p>
              <button className="primary-button" type="button" onClick={onNextLevel}>
                Continue Building
              </button>
            </div>
          )}

          {lesson.isSqlReveal && (
            <div className="complete-panel">
              <strong>{readyToComplete ? 'SQL train ready.' : 'Keep building the train.'}</strong>
              <p>{lesson.whyThisMatters}</p>
              <button className="primary-button" type="button" onClick={revealSql}>
                Reveal SQL
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
