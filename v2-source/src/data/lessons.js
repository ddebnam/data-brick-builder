export const STORAGE_KEY = 'data-brick-builder-progress-v2';

export const tables = [
  {
    id: 'customers',
    name: 'customers',
    displayName: 'Customers',
    icon: 'person',
    accent: 'customer',
    primaryKey: 'customer_id',
    columns: ['customer_id', 'customer_name', 'region'],
    description: 'Who the caller is and where they belong.',
    helpfulWhen: 'Use this when the report needs customer names or customer segments.',
  },
  {
    id: 'calls',
    name: 'calls',
    displayName: 'Calls',
    icon: 'phone',
    accent: 'call',
    primaryKey: 'call_id',
    columns: ['call_id', 'customer_id', 'agent_id', 'call_date', 'call_reason'],
    description: 'When each interaction happened and who was involved.',
    helpfulWhen: 'Use this when the request depends on dates, call details, customers, or agents.',
  },
  {
    id: 'surveys',
    name: 'surveys',
    displayName: 'Surveys',
    icon: 'score',
    accent: 'survey',
    primaryKey: 'survey_id',
    columns: ['survey_id', 'call_id', 'nps_score', 'feedback_text'],
    description: 'How customers scored the call and what they said afterward.',
    helpfulWhen: 'Use this when the request depends on NPS, detractor status, or survey feedback.',
  },
  {
    id: 'agents',
    name: 'agents',
    displayName: 'Agents',
    icon: 'headset',
    accent: 'agent',
    primaryKey: 'agent_id',
    columns: ['agent_id', 'agent_name', 'team'],
    description: 'Employee details for the person who handled the call.',
    helpfulWhen: 'Use this when the report needs employee names or teams.',
  },
];

export const relationships = [
  {
    id: 'surveys-calls',
    from: 'surveys',
    to: 'calls',
    fromColumn: 'call_id',
    toColumn: 'call_id',
    required: true,
    label: 'surveys.call_id -> calls.call_id',
    feedback:
      'Nice connection. The survey tells us the score, and call_id lets us bring in the call date from calls.',
  },
  {
    id: 'calls-customers',
    from: 'calls',
    to: 'customers',
    fromColumn: 'customer_id',
    toColumn: 'customer_id',
    required: false,
    label: 'calls.customer_id -> customers.customer_id',
    feedback:
      'Helpful add-on. Customer details do not define detractors, but this join lets the final report show who called.',
  },
  {
    id: 'calls-agents',
    from: 'calls',
    to: 'agents',
    fromColumn: 'agent_id',
    toColumn: 'agent_id',
    required: false,
    label: 'calls.agent_id -> agents.agent_id',
    feedback:
      'Helpful add-on. Agent details do not define detractors, but this join lets the final report show who handled the call.',
  },
];

export const columns = [
  {
    id: 'call_id',
    tableId: 'calls',
    label: 'c.call_id',
    name: 'call_id',
    required: true,
    explanation: 'Gives each detractor call a stable identifier.',
  },
  {
    id: 'call_date',
    tableId: 'calls',
    label: 'c.call_date',
    name: 'call_date',
    required: true,
    explanation: 'Lets us filter to last month and show when the call happened.',
  },
  {
    id: 'customer_name',
    tableId: 'customers',
    label: 'cu.customer_name',
    name: 'customer_name',
    required: true,
    explanation: 'Adds a friendly customer detail to the report output.',
  },
  {
    id: 'agent_name',
    tableId: 'agents',
    label: 'a.agent_name',
    name: 'agent_name',
    required: true,
    explanation: 'Adds the employee detail requested for the report output.',
  },
  {
    id: 'nps_score',
    tableId: 'surveys',
    label: 's.nps_score',
    name: 'nps_score',
    required: true,
    explanation: 'Defines detractor status because detractors have scores from 0 to 6.',
  },
  {
    id: 'feedback_text',
    tableId: 'surveys',
    label: 's.feedback_text',
    name: 'feedback_text',
    required: true,
    explanation: 'Shows what the detractor said after the call.',
  },
  {
    id: 'region',
    tableId: 'customers',
    label: 'cu.region',
    name: 'region',
    required: false,
    explanation: 'Useful for segmentation later, but the first request does not ask for regions.',
  },
  {
    id: 'call_reason',
    tableId: 'calls',
    label: 'c.call_reason',
    name: 'call_reason',
    required: false,
    explanation: 'Useful context, but it is not needed to find last month detractor calls.',
  },
  {
    id: 'team',
    tableId: 'agents',
    label: 'a.team',
    name: 'team',
    required: false,
    explanation: 'Useful for team rollups later, but the first report only needs agent name.',
  },
  {
    id: 'survey_id',
    tableId: 'surveys',
    label: 's.survey_id',
    name: 'survey_id',
    required: false,
    explanation: 'Identifies the survey row, but the call_id is the better report identifier here.',
  },
];

export const queryParts = [
  {
    id: 'select-car',
    label: 'SELECT',
    name: 'Column cargo',
    explanation: 'The SELECT car carries the report columns she chose.',
  },
  {
    id: 'from-car',
    label: 'FROM surveys',
    name: 'Source engine',
    explanation: 'The FROM engine starts with surveys because NPS score defines detractors.',
  },
  {
    id: 'join-car',
    label: 'JOIN bridges',
    name: 'Bridge cars',
    explanation: 'JOIN cars connect surveys to calls, customers, and agents through matching keys.',
  },
  {
    id: 'where-score-car',
    label: 'WHERE score',
    name: 'Detractor gate',
    explanation: 'The score gate keeps NPS values from 0 through 6.',
  },
  {
    id: 'where-date-car',
    label: 'WHERE date',
    name: 'Last-month gate',
    explanation: 'The date gate keeps only calls from last month.',
  },
];

export const lessons = [
  {
    id: 'data-needed',
    number: 1,
    title: 'What Data Do We Need?',
    shortTitle: 'Data Need',
    setName: 'Mission Clue Board Set',
    setType: 'clue-board',
    setGoal: 'Pull the clue bricks out of the request and snap them onto the mission board.',
    businessRequest: 'Find all detractor calls from last month.',
    prompt:
      'Start by finding the bricks that contain the two clues in the request: detractor and last month.',
    shortExplanation:
      'A business question usually hides a few data clues. Detractor points to scores. Last month points to dates.',
    requiredTableIds: ['surveys', 'calls'],
    optionalTableIds: ['customers', 'agents'],
    hints: [
      'Detractor is not a call type. It comes from a score.',
      'Last month needs a date, so look for the table that stores call timing.',
      'Customer and agent details can enrich the report after the main facts are found.',
    ],
    whyThisMatters:
      'Starting with the business words keeps you from grabbing random tables. First identify the facts the request depends on, then look for where those facts live.',
    completionTitle: 'Great build. You found the score brick and the date brick.',
    completionMessage:
      'Surveys tell us who is a detractor, and calls tell us whether the call happened last month.',
    feedbackByTable: {
      surveys:
        'Great. Surveys are where the score lives, and detractor status is based on NPS score.',
      calls:
        'Calls are important because they tell us when the interaction happened. That is how we handle last month.',
      customers:
        'Customers may be helpful if the final report needs names or regions, but they do not tell us detractor status.',
      agents:
        'Agents may be useful if the report needs employee details, but they do not define whether a call is a detractor.',
    },
  },
  {
    id: 'source-truth',
    number: 2,
    title: 'Find the Source of Truth',
    shortTitle: 'Source Table',
    setName: 'Source Foundation Set',
    setType: 'foundation',
    setGoal: 'Place the table that owns detractor status as the foundation brick.',
    businessRequest: 'Find all detractor calls from last month.',
    prompt:
      'Choose the source table that decides whether a call is a detractor.',
    shortExplanation:
      'The source of truth is the table that owns the fact the question is really asking about.',
    requiredTableIds: ['surveys'],
    optionalTableIds: ['calls'],
    hints: [
      'A detractor is an NPS score from 0 to 6.',
      'Look for the table with nps_score.',
      'Calls matter soon, but the score decides detractor status.',
    ],
    whyThisMatters:
      'Choosing the source of truth first gives your query a strong starting point. Here, surveys is the anchor because the score creates the detractor rule.',
    completionTitle: 'Source found.',
    completionMessage:
      'Surveys is the anchor table because s.nps_score tells us which rows are detractors.',
    feedbackByTable: {
      surveys:
        'Great. Surveys are the source of truth for detractor status because detractors are based on NPS score.',
      calls:
        'Close. Calls are important for the date, but detractor status comes from survey scores. Let us also find where the score lives.',
      customers:
        'Customer details can make the final report more readable, but customers do not store the score.',
      agents:
        'Agent details can answer who handled the call, but they do not store the NPS score.',
    },
  },
  {
    id: 'relationships',
    number: 3,
    title: 'Connect the Tables',
    shortTitle: 'Relationships',
    setName: 'Join Bridge Set',
    setType: 'bridge',
    setGoal: 'Set the table islands, then snap the shared-key bridge between them.',
    businessRequest: 'Find all detractor calls from last month.',
    prompt:
      'Bring surveys and calls onto the build plate, then connect them through the shared key.',
    shortExplanation:
      'Relationships are the snaps between bricks. Keys tell SQL which rows belong together.',
    requiredTableIds: ['surveys', 'calls'],
    optionalTableIds: ['customers', 'agents'],
    requiredRelationshipIds: ['surveys-calls'],
    showRelationships: true,
    hints: [
      'Surveys has call_id, and calls also has call_id.',
      'Use surveys.call_id to reach the matching call row.',
      'Customer and agent joins are optional add-ons for richer report details.',
    ],
    whyThisMatters:
      'Primary keys and foreign keys keep joins honest. Without the call_id bridge, the score and call date would live in separate places.',
    completionTitle: 'Tables snapped together.',
    completionMessage:
      'surveys.call_id connects to calls.call_id, so the query can combine score and date correctly.',
    feedbackByTable: {
      surveys:
        'Good anchor. Surveys brings in the score rule for detractors.',
      calls:
        'Good match. Calls brings in call_date for the last month filter.',
      customers:
        'Customers can join through calls.customer_id if you want customer names in the final output.',
      agents:
        'Agents can join through calls.agent_id if you want employee details in the final output.',
    },
  },
  {
    id: 'columns',
    number: 4,
    title: 'Choose the Columns',
    shortTitle: 'Columns',
    setName: 'Report Display Wall Set',
    setType: 'display-wall',
    setGoal: 'Fill the display wall with only the columns that make the report useful.',
    businessRequest: 'Find all detractor calls from last month.',
    prompt:
      'Pick the columns that should appear in the report or support the filters.',
    shortExplanation:
      'Columns are the specific studs on each table brick. Some appear in SELECT, and some help the WHERE clause.',
    requiredTableIds: ['surveys', 'calls'],
    optionalTableIds: ['customers', 'agents'],
    requiredColumnIds: [
      'call_id',
      'call_date',
      'customer_name',
      'agent_name',
      'nps_score',
      'feedback_text',
    ],
    showColumns: true,
    preselectedTableIds: ['surveys', 'calls', 'customers', 'agents'],
    hints: [
      'nps_score is needed for both the output and the detractor filter.',
      'call_date is needed for the last month filter.',
      'customer_name, agent_name, and feedback_text make the results easier to read.',
    ],
    whyThisMatters:
      'Picking columns last prevents the query from becoming noisy. You can keep the output focused while still using filter columns to answer the question.',
    completionTitle: 'Column set complete.',
    completionMessage:
      'You selected the identifiers, dates, names, score, and feedback needed for a clear detractor-call report.',
    feedbackByTable: {
      surveys:
        'Surveys contributes nps_score and feedback_text, which carry the detractor evidence.',
      calls:
        'Calls contributes call_id and call_date, which identify and time-box the interaction.',
      customers:
        'Customers contributes customer_name for a friendlier report.',
      agents:
        'Agents contributes agent_name so the report shows who handled the call.',
    },
  },
  {
    id: 'sql-reveal',
    number: 5,
    title: 'Reveal the SQL',
    shortTitle: 'SQL',
    setName: 'SQL Train Set',
    setType: 'sql-train',
    setGoal: 'Assemble the query train cars in the order SQL needs them.',
    businessRequest: 'Find all detractor calls from last month.',
    prompt:
      'Review the finished build, then reveal the SQL that the bricks created.',
    shortExplanation:
      'The final query starts from the source table, joins the related tables, chooses useful columns, and filters to detractors last month.',
    requiredTableIds: ['surveys', 'calls', 'customers', 'agents'],
    requiredRelationshipIds: ['surveys-calls', 'calls-customers', 'calls-agents'],
    requiredColumnIds: [
      'call_id',
      'call_date',
      'customer_name',
      'agent_name',
      'nps_score',
      'feedback_text',
    ],
    requiredQueryPartIds: [
      'select-car',
      'from-car',
      'join-car',
      'where-score-car',
      'where-date-car',
    ],
    preselectedTableIds: ['surveys', 'calls', 'customers', 'agents'],
    preselectedRelationshipIds: ['surveys-calls', 'calls-customers', 'calls-agents'],
    preselectedColumnIds: [
      'call_id',
      'call_date',
      'customer_name',
      'agent_name',
      'nps_score',
      'feedback_text',
    ],
    showRelationships: true,
    showColumns: true,
    isSqlReveal: true,
    hints: [
      'The FROM table is surveys because that is the source of truth for detractors.',
      'The calls join brings in call_date for last month.',
      'The customer and agent joins make the final output more useful to a human reader.',
    ],
    whyThisMatters:
      'SQL is easier to write when the discovery work is already done. The query is just the build plan translated into clauses.',
    completionTitle: 'Ready to reveal.',
    completionMessage:
      'The build has the source table, relationships, columns, and filters needed for the final SQL.',
    feedbackByTable: {
      surveys:
        'Surveys stays first because it owns the NPS score and the detractor rule.',
      calls:
        'Calls joins in because call_date is needed for the last month window.',
      customers:
        'Customers joins in because customer_name makes the final result readable.',
      agents:
        'Agents joins in because agent_name makes the final result useful for operations.',
    },
  },
];

export const finalSql = `SELECT
  c.call_id,
  c.call_date,
  cu.customer_name,
  a.agent_name,
  s.nps_score,
  s.feedback_text
FROM surveys s
JOIN calls c
  ON s.call_id = c.call_id
JOIN customers cu
  ON c.customer_id = cu.customer_id
JOIN agents a
  ON c.agent_id = a.agent_id
WHERE s.nps_score BETWEEN 0 AND 6
  AND c.call_date >= '2025-05-01'
  AND c.call_date < '2025-06-01';`;

export const sqlExplanation = [
  {
    clause: 'SELECT',
    text: 'Lists the columns we want to see in the report: call ID, date, customer, agent, score, and feedback.',
  },
  {
    clause: 'FROM surveys s',
    text: 'Starts from surveys because nps_score is the source of truth for detractor status.',
  },
  {
    clause: 'JOIN calls c',
    text: 'Connects each survey to its call so we can use call_date and call identifiers.',
  },
  {
    clause: 'JOIN customers cu',
    text: 'Adds customer_name by following calls.customer_id to customers.customer_id.',
  },
  {
    clause: 'JOIN agents a',
    text: 'Adds agent_name by following calls.agent_id to agents.agent_id.',
  },
  {
    clause: 'WHERE s.nps_score BETWEEN 0 AND 6',
    text: 'Keeps only detractor surveys. In NPS, detractors are scores from 0 through 6.',
  },
  {
    clause: "AND c.call_date >= '2025-05-01'",
    text: 'Starts the reporting window at the first day of last month in this sample scenario.',
  },
  {
    clause: "AND c.call_date < '2025-06-01'",
    text: 'Stops before the first day of the next month, which keeps the date range clean.',
  },
];

export const practicedTopics = [
  'Finding source tables',
  'Identifying related tables',
  'Understanding primary keys and foreign keys',
  'Choosing columns',
  'Translating business questions into SQL',
];
