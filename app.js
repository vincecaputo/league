const STORAGE_KEY_GAMES = "league-wide-games-v4";
const STORAGE_KEY_PLAYERS = "league-wide-players-v3";
const STORAGE_KEY_TEAMS = "league-wide-teams-v3";
const STORAGE_KEY_FIELDS = "league-wide-fields-v2";
const STORAGE_KEY_COACHES = "league-wide-coaches-v1";
const STORAGE_KEY_SEASONS = "league-wide-seasons-v1";
const STORAGE_KEY_TEAM_COACHES = "league-wide-team-coaches-v1";
const STORAGE_KEY_ASSIGNMENTS = "league-wide-player-assignments-v1";
const STORAGE_KEY_ACTION_LOG = "league-wide-action-log-v1";
const API_PATH = "/api/data";
const DEFAULT_LINEUP_SIZE = 13;
const MAX_DRAFT_ROUNDS = 13;
const PICKS_PER_ROUND = 18;
const CURRENT_YEAR = new Date().getFullYear();
const ADMIN_PASSCODE = "mbsoftball";
const ADMIN_UNLOCK_KEY = "league-wide-admin-unlocked";
const TEAM_DIVISION_OPTIONS = ["East", "West", "Central", "Unassigned"];

const form = document.getElementById("game-form");
const formErrorEl = document.getElementById("form-error");
const saveGameBtn = document.getElementById("save-game-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");

const teamASelectEl = document.getElementById("team-a-select");
const teamBSelectEl = document.getElementById("team-b-select");
const fieldSelectEl = document.getElementById("field-select");
const playersDatalistEl = document.getElementById("players-datalist");
const teamATitleEl = document.getElementById("team-a-title");
const teamBTitleEl = document.getElementById("team-b-title");

const teamARowsEl = document.getElementById("team-a-rows");
const teamBRowsEl = document.getElementById("team-b-rows");
const addTeamARowBtn = document.getElementById("add-team-a-row");
const addTeamBRowBtn = document.getElementById("add-team-b-row");


const seasonFilterEl = document.getElementById("season-filter");
const scopeFilterEl = document.getElementById("scope-filter");
const summaryCardsEl = document.getElementById("summary-cards");
const leaderboardNoteEl = document.getElementById("leaderboard-note");
const leaderboardHeadEl = document.getElementById("leaderboard-head");
const leaderboardBodyEl = document.getElementById("leaderboard-body");
const gamesLogBodyEl = document.getElementById("games-log-body");

const toggleInputBtn = document.getElementById("toggle-input");
const toggleManageBtn = document.getElementById("toggle-manage");
const manageMenuEl = document.getElementById("manage-menu");
const adminPageLinkEl = document.getElementById("admin-page-link");
const inputPanelEl = document.getElementById("input-panel");
const managePanelEl = document.getElementById("manage-panel");
const gamesPanelEl = document.getElementById("games-panel");

const teamForm = document.getElementById("team-form");
const newTeamNameEl = document.getElementById("new-team-name");
const newTeamDraftEl = document.getElementById("new-team-draft");
const newTeamYearEl = document.getElementById("new-team-year");
const newTeamDivisionEl = document.getElementById("new-team-division");
const newTeamCoachEl = document.getElementById("new-team-coach");
const teamFormErrorEl = document.getElementById("team-form-error");
const teamsListEl = document.getElementById("teams-list");

const playerForm = document.getElementById("player-form");
const newPlayerFirstEl = document.getElementById("new-player-first");
const newPlayerLastEl = document.getElementById("new-player-last");
const playerFormErrorEl = document.getElementById("player-form-error");
const playersListEl = document.getElementById("players-list");

const coachForm = document.getElementById("coach-form");
const newCoachFirstEl = document.getElementById("new-coach-first");
const newCoachLastEl = document.getElementById("new-coach-last");
const coachFormErrorEl = document.getElementById("coach-form-error");
const coachesListEl = document.getElementById("coaches-list");

const fieldForm = document.getElementById("field-form");
const newFieldNameEl = document.getElementById("new-field-name");
const newFieldInfieldEl = document.getElementById("new-field-infield");
const newFieldFenceEl = document.getElementById("new-field-fence");
const fieldFormErrorEl = document.getElementById("field-form-error");
const fieldsListEl = document.getElementById("fields-list");

const seasonForm = document.getElementById("season-form");
const showAddSeasonBtn = document.getElementById("show-add-season");
const addSeasonWrapEl = document.getElementById("add-season-wrap");
const newSeasonYearEl = document.getElementById("new-season-year");
const seasonYearsDatalistEl = document.getElementById("season-years-datalist");
const seasonFormErrorEl = document.getElementById("season-form-error");
const onboardingSeasonSelectEl = document.getElementById("onboarding-season-select");
const deleteSeasonBtn = document.getElementById("delete-season-btn");
const onboardingTeamFormEl = document.getElementById("onboarding-team-form");
const onboardingTeamNameEl = document.getElementById("onboarding-team-name");
const onboardingTeamDraftEl = document.getElementById("onboarding-team-draft");
const onboardingTeamDivisionEl = document.getElementById("onboarding-team-division");
const onboardingTeamsBodyEl = document.getElementById("onboarding-teams-body");
const teamCoachBodyEl = document.getElementById("team-coach-body");
const saveCoachAssignmentsBtn = document.getElementById("save-coach-assignments");
const draftRoundSelectEl = document.getElementById("draft-round-select");
const draftBoardBodyEl = document.getElementById("draft-board-body");
const draftBoardErrorEl = document.getElementById("draft-board-error");
const saveDraftBoardBtn = document.getElementById("save-draft-board");

const playerPanelEl = document.getElementById("player-panel");
const playerTitleEl = document.getElementById("player-title");
const playerMetaEl = document.getElementById("player-meta");
const playerSplitToggleEl = document.getElementById("player-split-toggle");
const playerSplitWrapEl = document.getElementById("player-split-wrap");
const playerSplitBodyEl = document.getElementById("player-split-body");
const playerSummaryCardsEl = document.getElementById("player-summary-cards");
const playerLogBodyEl = document.getElementById("player-log-body");
const closePlayerBtn = document.getElementById("close-player");

const coachPanelEl = document.getElementById("coach-panel");
const coachTitleEl = document.getElementById("coach-title");
const coachSummaryCardsEl = document.getElementById("coach-summary-cards");
const coachViewToggleEl = document.getElementById("coach-view-toggle");
const coachSplitWrapEl = document.getElementById("coach-split-wrap");
const coachSeasonBodyEl = document.getElementById("coach-season-body");
const closeCoachBtn = document.getElementById("close-coach");

const adminGateEl = document.getElementById("admin-gate");
const adminGateFormEl = document.getElementById("admin-gate-form");
const adminPasscodeEl = document.getElementById("admin-passcode");
const adminGateErrorEl = document.getElementById("admin-gate-error");

const managePageSelectEl = document.getElementById("manage-page-select");
const heroSectionEl = document.getElementById("hero-section");
const controlsSectionEl = document.getElementById("controls-section");
const summaryPanelEl = document.getElementById("summary-panel");
const standingsPanelEl = document.getElementById("standings-panel");
const publicDirectoryPanelEl = document.getElementById("public-directory-panel");
const publicTeamsBodyEl = document.getElementById("public-teams-body");
const publicPlayersBodyEl = document.getElementById("public-players-body");
const publicCoachesBodyEl = document.getElementById("public-coaches-body");
const publicTeamSearchEl = document.getElementById("public-team-search");
const publicPlayerSearchEl = document.getElementById("public-player-search");
const publicCoachSearchEl = document.getElementById("public-coach-search");
const publicTeamSelectedEl = document.getElementById("public-team-selected");
const publicTeamTitleEl = document.getElementById("public-team-title");
const publicTeamScopeEl = document.getElementById("public-team-scope");
const publicTeamSeasonEl = document.getElementById("public-team-season");
const publicTeamMetaEl = document.getElementById("public-team-meta");
const publicTeamPageLinkEl = document.getElementById("public-team-page-link");
const publicTeamSummaryEl = document.getElementById("public-team-summary");
const publicTeamHistoryBodyEl = document.getElementById("public-team-history-body");
const publicTeamRosterBodyEl = document.getElementById("public-team-roster-body");
const publicTeamLogBodyEl = document.getElementById("public-team-log-body");
const publicPlayerSelectedEl = document.getElementById("public-player-selected");
const publicCoachSelectedEl = document.getElementById("public-coach-selected");
const publicPlayerTitleEl = document.getElementById("public-player-title");
const publicPlayerScopeEl = document.getElementById("public-player-scope");
const publicPlayerSeasonEl = document.getElementById("public-player-season");
const publicPlayerSeasonWrapEl = publicPlayerSeasonEl?.closest("label") || null;
const publicPlayerMetaEl = document.getElementById("public-player-meta");
const publicPlayerSummaryEl = document.getElementById("public-player-summary");
const publicPlayerHistoryTitleEl = document.getElementById("public-player-history-title");
const publicPlayerHistoryWrapEl = document.getElementById("public-player-history-wrap");
const publicPlayerHistoryBodyEl = document.getElementById("public-player-history-body");
const publicPlayerLogBodyEl = document.getElementById("public-player-log-body");
const directoryNavLinks = Array.from(document.querySelectorAll(".directory-nav-link"));
const leaderboardPanelEl = document.getElementById("leaderboard-panel");
const standingsBodyEl = document.getElementById("standings-body");
const standingsNoteEl = document.getElementById("standings-note");
const standingsTeamPanelEl = document.getElementById("standings-team-panel");
const standingsTeamTitleEl = document.getElementById("standings-team-title");
const standingsTeamMetaEl = document.getElementById("standings-team-meta");
const standingsTeamLogBodyEl = document.getElementById("standings-team-log-body");
const standingsTeamRemainingBodyEl = document.getElementById("standings-team-remaining-body");
const resultsNoteEl = document.getElementById("results-note");
const resultsLogBodyEl = document.getElementById("results-log-body");
const teamPageSelectEl = document.getElementById("team-page-select");
const teamPageScopeEl = document.getElementById("team-page-scope");
const teamPageSeasonEl = document.getElementById("team-page-season");
const teamPageTitleEl = document.getElementById("team-page-title");
const teamPageMetaEl = document.getElementById("team-page-meta");
const teamPageSummaryEl = document.getElementById("team-page-summary");
const teamPageRosterHeadEl = document.getElementById("team-page-roster-head");
const teamPageHistoryBodyEl = document.getElementById("team-page-history-body");
const teamPageRosterBodyEl = document.getElementById("team-page-roster-body");
const teamPageLogBodyEl = document.getElementById("team-page-log-body");
const teamPageDivisionMetaEl = document.getElementById("team-page-division-meta");
const teamPageDivisionPanelEl = document.getElementById("team-page-division-panel");
const teamPageDivisionBodyEl = document.getElementById("team-page-division-body");
const fieldPageSelectEl = document.getElementById("field-page-select");
const fieldPageTitleEl = document.getElementById("field-page-title");
const fieldPageMetaEl = document.getElementById("field-page-meta");
const fieldPageSummaryEl = document.getElementById("field-page-summary");
const fieldPageLogBodyEl = document.getElementById("field-page-log-body");
const teamsCardEl = document.getElementById("teams-card");
const playersCardEl = document.getElementById("players-card");
const fieldsCardEl = document.getElementById("fields-card");
const coachesCardEl = document.getElementById("coaches-card");
const onboardingCardEl = document.getElementById("onboarding-card");
const recentActionsPanelEl = document.getElementById("recent-actions-panel");
const recentActionsBodyEl = document.getElementById("recent-actions-body");
const recentActionsScopeEl = document.getElementById("recent-actions-scope");

let games = loadArray(STORAGE_KEY_GAMES).map(normalizeGame);
let players = loadArray(STORAGE_KEY_PLAYERS).map(normalizePlayer).filter((p) => p.firstName && p.lastName);
let teams = loadArray(STORAGE_KEY_TEAMS).map(normalizeTeam).filter((t) => t.name);
let fields = loadArray(STORAGE_KEY_FIELDS).map(normalizeField).filter((f) => f.name);
let coaches = loadArray(STORAGE_KEY_COACHES).map(normalizeCoach).filter((c) => c.firstName && c.lastName);
let seasons = loadArray(STORAGE_KEY_SEASONS).map(normalizeSeason);
let seasonTeamCoaches = loadArray(STORAGE_KEY_TEAM_COACHES).map(normalizeSeasonTeamCoach);
let playerAssignments = loadArray(STORAGE_KEY_ASSIGNMENTS).map(normalizePlayerAssignment);
let actionLog = loadArray(STORAGE_KEY_ACTION_LOG).map(normalizeActionLogEntry);
let recentActionsScope = "season";

let scope = "season";
let inputOpen = false;
let manageOpen = false;
let editingPlayerId = "";
let editingTeamId = "";
let editingFieldId = "";
let editingCoachId = "";
let editingGameId = "";
let activeSeason = 0;
let onboardingSeason = 0;
let onboardingRound = 1;
let leaderboardSortKey = "obp";
let leaderboardSortDir = "desc";
let teamRosterSortKey = "obp";
let teamRosterSortDir = "desc";
let leaderboardSplitType = "none";
let leaderboardSplitValue = "";
let leaderboardSplitTypeEl = null;
let leaderboardSplitValueEl = null;
let hasApiBackend = false;
let syncTimer = null;
let draggingRow = null;
let successBannerEl = null;
let successTimer = null;
let publicTeamSearch = "";
let publicPlayerSearch = "";
let publicCoachSearch = "";
let lastDirectoryHashSynced = "";
let selectedPublicTeamId = "";
let selectedPublicPlayerId = "";
let selectedPublicCoachId = "";
let activeDirectoryCardType = "";
let publicTeamScope = "season";
let publicTeamSeason = 0;
let publicPlayerScope = "season";
let publicPlayerSeason = 0;
let selectedStandingsTeamId = "";
let teamPageScope = "season";
let teamPageSeason = 0;
let selectedTeamPageTeamId = "";
let teamPageDivisionOpen = false;
let teamListSeasonFilter = "all";
let selectedResultsGameId = "";
let selectedFieldPageFieldId = "";

const isAdminPage = Boolean(adminGateEl);
const isTeamsOnlyPage = location.pathname.endsWith("/teams.html");
const isPlayersOnlyPage = location.pathname.endsWith("/players.html");
const isFieldsOnlyPage = location.pathname.endsWith("/fields.html");
const isCoachesOnlyPage = location.pathname.endsWith("/coaches.html");
const isOnboardingOnlyPage = location.pathname.endsWith("/onboarding.html");
const isAdminStatsPage = location.pathname.endsWith("/admin-stats.html");
const isStandingsPage = location.pathname.endsWith("/standings.html");
const isTeamPage = location.pathname.endsWith("/team.html");
const isFieldPage = location.pathname.endsWith("/field-profile.html");
const isResultsPage = location.pathname.endsWith("/results.html");
const isManageOnlyPage =
  isTeamsOnlyPage || isPlayersOnlyPage || isFieldsOnlyPage || isCoachesOnlyPage || isOnboardingOnlyPage;
let isAdminUnlocked = !isAdminPage;

ensureDefaults();
initializePageStateFromQuery();
initializeAdminAccess();
initializeManagePageSelect();
renderSeasonSelectors();
renderTeamOptions();
renderFieldOptions();
renderTeamsList();
renderPlayersList();
renderFieldsList();
renderCoachesList();
renderOnboarding();
syncDateBounds();
ensureLineupRows(DEFAULT_LINEUP_SIZE);
refreshTeamTitles();
ensureLeaderboardSplitControls();
render();
hydrateFromApi();
updateLeaderboardSortUI();

form?.addEventListener("submit", (event) => {
  if (!canUseAdminActions()) {
    return;
  }
  event.preventDefault();
  formErrorEl.textContent = "";

  const data = new FormData(form);
  const teamAId = data.get("teamAId")?.toString() || "";
  const teamBId = data.get("teamBId")?.toString() || "";

  const game = {
    id: editingGameId || crypto.randomUUID(),
    date: data.get("date")?.toString() || "",
    season: activeSeason,
    teamAId,
    teamBId,
    scoreA: Number(data.get("scoreA") ?? 0),
    scoreB: Number(data.get("scoreB") ?? 0),
    fieldName: data.get("fieldName")?.toString().trim() || "",
    players: [
      ...readLineupRows(teamARowsEl, "A", teamAId),
      ...readLineupRows(teamBRowsEl, "B", teamBId),
    ],
  };

  const error = validateGame(game);
  if (error) {
    formErrorEl.textContent = error;
    return;
  }

  if (editingGameId) {
    recordAction("Game updated", `${game.date} • ${getTeamNameById(teamAId)} vs ${getTeamNameById(teamBId)}`);
    games = games.map((entry) => (entry.id === editingGameId ? game : entry));
  } else {
    recordAction("Game added", `${game.date} • ${getTeamNameById(teamAId)} vs ${getTeamNameById(teamBId)}`);
    games.push(game);
  }
  games.sort((a, b) => a.date.localeCompare(b.date));
  saveAll("game");
  render();
  resetFormAfterSave();
});

teamForm?.addEventListener("submit", (event) => {
  if (!canUseAdminActions()) {
    return;
  }
  event.preventDefault();
  teamFormErrorEl.textContent = "";

  const name = newTeamNameEl.value.toString().trim();
  const draftPosition = newTeamDraftEl?.value?.toString().trim() || "";
  const year = Number(newTeamYearEl?.value || activeSeason);
  const division = normalizeDivision(newTeamDivisionEl?.value?.toString().trim() || "Unassigned");
  const coachId = newTeamCoachEl?.value?.toString().trim() || "";
  if (!name) {
    teamFormErrorEl.textContent = "Enter a team name.";
    return;
  }
  if (!Number.isInteger(year) || year < 2020 || year > 2100) {
    teamFormErrorEl.textContent = "Enter a valid team year.";
    return;
  }
  if (teams.some((team) => team.name.toLowerCase() === name.toLowerCase() && team.year === year)) {
    teamFormErrorEl.textContent = "That team already exists for this year.";
    return;
  }

  teams.push({ id: crypto.randomUUID(), name, draftPosition, year, division, coachId });
  recordAction(
    "Team created",
    `${name} (${year})${draftPosition ? ` (Draft Position ${draftPosition})` : ""} • Division: ${division} • Coach: ${
      coachId ? getCoachNameById(coachId) || "Unassigned" : "Unassigned"
    }`,
    year
  );
  teams.sort((a, b) => (a.year - b.year) || a.name.localeCompare(b.name));
  saveAll("team");
  newTeamNameEl.value = "";
  if (newTeamDraftEl) {
    newTeamDraftEl.value = "";
  }
  if (newTeamDivisionEl) {
    newTeamDivisionEl.value = "Unassigned";
  }
  if (newTeamCoachEl) {
    newTeamCoachEl.value = "";
  }
  if (newTeamYearEl) {
    newTeamYearEl.value = String(activeSeason);
  }
  if (newTeamDivisionEl && !newTeamDivisionEl.value) {
    newTeamDivisionEl.value = "Unassigned";
  }
  if (newTeamCoachEl && !newTeamCoachEl.value) {
    newTeamCoachEl.value = "";
  }
  if (newTeamCoachEl) {
    const current = newTeamCoachEl.value;
    newTeamCoachEl.innerHTML = renderCoachOptions(current);
    if (current && coaches.some((coach) => coach.id === current)) {
      newTeamCoachEl.value = current;
    }
  }
  renderTeamOptions();
  renderTeamsList();
  renderOnboarding();
  refreshTeamTitles();
  render();
});

playerForm?.addEventListener("submit", (event) => {
  if (!canUseAdminActions()) {
    return;
  }
  event.preventDefault();
  playerFormErrorEl.textContent = "";

  const firstName = newPlayerFirstEl.value.toString().trim();
  const lastName = newPlayerLastEl.value.toString().trim();
  if (!firstName || !lastName) {
    playerFormErrorEl.textContent = "Enter first and last name.";
    return;
  }
  if (
    players.some(
      (entry) =>
        entry.firstName.toLowerCase() === firstName.toLowerCase() &&
        entry.lastName.toLowerCase() === lastName.toLowerCase()
    )
  ) {
    playerFormErrorEl.textContent = "That player already exists.";
    return;
  }

  players.push({ id: crypto.randomUUID(), firstName, lastName, coachId: "" });
  recordAction("Player created", `${firstName} ${lastName}`);
  players.sort(sortPeopleByName);
  saveAll("player");

  newPlayerFirstEl.value = "";
  newPlayerLastEl.value = "";
  renderPlayersList();
  refreshAllPlayerDropdowns();
  renderOnboarding();
  render();
});

coachForm?.addEventListener("submit", (event) => {
  if (!canUseAdminActions()) {
    return;
  }
  event.preventDefault();
  coachFormErrorEl.textContent = "";

  const firstName = newCoachFirstEl.value.toString().trim();
  const lastName = newCoachLastEl.value.toString().trim();
  if (!firstName || !lastName) {
    coachFormErrorEl.textContent = "Enter first and last name.";
    return;
  }
  if (
    coaches.some(
      (entry) =>
        entry.firstName.toLowerCase() === firstName.toLowerCase() &&
        entry.lastName.toLowerCase() === lastName.toLowerCase()
    )
  ) {
    coachFormErrorEl.textContent = "That coach already exists.";
    return;
  }

  coaches.push({ id: crypto.randomUUID(), firstName, lastName });
  recordAction("Coach created", `${firstName} ${lastName}`);
  coaches.sort(sortPeopleByName);
  saveAll("coach");

  newCoachFirstEl.value = "";
  newCoachLastEl.value = "";
  renderTeamOptions();
  renderCoachesList();
  renderOnboarding();
  render();
});

fieldForm?.addEventListener("submit", (event) => {
  if (!canUseAdminActions()) {
    return;
  }
  event.preventDefault();
  fieldFormErrorEl.textContent = "";

  const name = newFieldNameEl.value.toString().trim();
  const infieldSize = newFieldInfieldEl.value === "Small" ? "Small" : "Big";
  const fence = newFieldFenceEl.value === "Yes" ? "Yes" : "No";
  if (!name) {
    fieldFormErrorEl.textContent = "Enter a field name.";
    return;
  }
  if (fields.some((field) => field.name.toLowerCase() === name.toLowerCase())) {
    fieldFormErrorEl.textContent = "That field already exists.";
    return;
  }

  fields.push({ id: crypto.randomUUID(), name, infieldSize, fence });
  recordAction("Field created", `${name} • Infield ${infieldSize} • Fence ${fence}`);
  fields.sort((a, b) => a.name.localeCompare(b.name));
  saveAll("field");

  newFieldNameEl.value = "";
  newFieldInfieldEl.value = "Big";
  newFieldFenceEl.value = "No";
  renderFieldOptions();
  renderFieldsList();
  render();
});

seasonForm?.addEventListener("submit", (event) => {
  if (!canUseAdminActions()) {
    return;
  }
  event.preventDefault();
  seasonFormErrorEl.textContent = "";
  const year = Number(String(newSeasonYearEl?.value || "").trim());
  if (!Number.isInteger(year) || year < 2020 || year > 2100) {
    seasonFormErrorEl.textContent = "Enter a valid season year.";
    return;
  }
  if (seasons.some((season) => season.year === year)) {
    seasonFormErrorEl.textContent = "That season already exists.";
    return;
  }
  seasons.push({ year });
  recordAction("Season created", String(year), year);
  seasons.sort((a, b) => a.year - b.year);
  activeSeason = year;
  onboardingSeason = year;
  saveAll("season");
  if (newSeasonYearEl) {
    newSeasonYearEl.value = "";
  }
  if (addSeasonWrapEl) {
    addSeasonWrapEl.hidden = true;
  }
  renderSeasonSelectors();
  renderOnboarding();
  syncDateBounds();
  render();
});

showAddSeasonBtn?.addEventListener("click", () => {
  if (!canUseAdminActions()) {
    return;
  }
  if (!addSeasonWrapEl) {
    return;
  }
  addSeasonWrapEl.hidden = !addSeasonWrapEl.hidden;
  if (!addSeasonWrapEl.hidden && newSeasonYearEl instanceof HTMLInputElement) {
    newSeasonYearEl.focus();
  }
});

onboardingSeasonSelectEl?.addEventListener("change", () => {
  const parsed = Number(onboardingSeasonSelectEl.value);
  if (Number.isInteger(parsed)) {
    onboardingSeason = parsed;
    renderOnboarding();
  }
});

onboardingTeamFormEl?.addEventListener("submit", (event) => {
  if (!canUseAdminActions()) {
    return;
  }
  event.preventDefault();
  seasonFormErrorEl.textContent = "";
  const name = String(onboardingTeamNameEl?.value || "").trim();
  const draftPosition = String(onboardingTeamDraftEl?.value || "").trim();
  const division = normalizeDivision(String(onboardingTeamDivisionEl?.value || "Unassigned"));
  if (!name) {
    seasonFormErrorEl.textContent = "Enter a team name.";
    return;
  }
  if (
    teams.some((team) => team.year === onboardingSeason && team.name.toLowerCase() === name.toLowerCase())
  ) {
    seasonFormErrorEl.textContent = "That team already exists for this onboarding season.";
    return;
  }
  teams.push({
    id: crypto.randomUUID(),
    name,
    draftPosition,
    year: onboardingSeason,
    division,
    coachId: "",
  });
  teams.sort((a, b) => (a.year - b.year) || a.name.localeCompare(b.name));
  recordAction("Onboarding team created", `${name} (${onboardingSeason})`, onboardingSeason);
  saveAll("team");
  if (onboardingTeamNameEl) {
    onboardingTeamNameEl.value = "";
  }
  if (onboardingTeamDraftEl) {
    onboardingTeamDraftEl.value = "";
  }
  if (onboardingTeamDivisionEl) {
    onboardingTeamDivisionEl.value = "Unassigned";
  }
  renderTeamOptions();
  renderTeamsList();
  renderOnboarding();
  render();
});

onboardingTeamsBodyEl?.addEventListener("click", (event) => {
  if (!canUseAdminActions()) {
    return;
  }
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }
  const row = target.closest("tr");
  const teamId = row?.getAttribute("data-team-id") || "";
  if (!teamId) {
    return;
  }

  if (target.dataset.action === "delete-onboarding-team") {
    const usedInGames = games.some(
      (game) => game.season === onboardingSeason && (game.teamAId === teamId || game.teamBId === teamId)
    );
    if (usedInGames) {
      seasonFormErrorEl.textContent = "Cannot delete a team already used in games for this season.";
      return;
    }
    const ok = window.confirm("Delete this team from the onboarding season?");
    if (!ok) {
      return;
    }
    const deleted = teams.find((team) => team.id === teamId) || null;
    teams = teams.filter((team) => team.id !== teamId);
    playerAssignments = playerAssignments.filter(
      (entry) => !(entry.season === onboardingSeason && entry.teamId === teamId)
    );
    recordAction(
      "Onboarding team deleted",
      deleted ? `${deleted.name} (${deleted.year})` : teamId,
      onboardingSeason
    );
    saveAll("team");
    renderTeamOptions();
    renderTeamsList();
    renderOnboarding();
    render();
    return;
  }

  if (target.dataset.action !== "save-onboarding-team") {
    return;
  }
  const nameInput = row.querySelector('[data-field="onboarding-team-name"]');
  const draftInput = row.querySelector('[data-field="onboarding-team-draft"]');
  const divisionSelect = row.querySelector('[data-field="onboarding-team-division"]');
  if (
    !(nameInput instanceof HTMLInputElement) ||
    !(draftInput instanceof HTMLInputElement) ||
    !(divisionSelect instanceof HTMLSelectElement)
  ) {
    return;
  }
  const nextName = String(nameInput.value || "").trim();
  const nextDraft = String(draftInput.value || "").trim();
  const nextDivision = normalizeDivision(String(divisionSelect.value || "Unassigned"));
  if (!nextName) {
    seasonFormErrorEl.textContent = "Team name is required.";
    return;
  }
  if (
    teams.some(
      (team) =>
        team.id !== teamId &&
        team.year === onboardingSeason &&
        team.name.toLowerCase() === nextName.toLowerCase()
    )
  ) {
    seasonFormErrorEl.textContent = "Another team in this season already has that name.";
    return;
  }
  teams = teams.map((team) =>
    team.id === teamId
      ? { ...team, name: nextName, draftPosition: nextDraft, division: nextDivision, year: onboardingSeason }
      : team
  );
  recordAction("Onboarding team updated", `${nextName} (${onboardingSeason})`, onboardingSeason);
  saveAll("team");
  seasonFormErrorEl.textContent = "";
  renderTeamOptions();
  renderTeamsList();
  renderOnboarding();
  render();
});

draftRoundSelectEl?.addEventListener("change", () => {
  const parsed = Number(draftRoundSelectEl.value);
  if (Number.isInteger(parsed) && parsed >= 1 && parsed <= MAX_DRAFT_ROUNDS) {
    onboardingRound = parsed;
    renderDraftBoard();
  }
});

deleteSeasonBtn?.addEventListener("click", () => {
  if (!canUseAdminActions()) {
    return;
  }
  const seasonToDelete = onboardingSeason;
  if (!Number.isInteger(seasonToDelete)) {
    return;
  }
  if (seasons.length <= 1) {
    seasonFormErrorEl.textContent = "You must keep at least one season.";
    return;
  }
  const ok = window.confirm(
    `Delete season ${seasonToDelete}? This will remove that season's games, coach assignments, and draft board.`
  );
  if (!ok) {
    return;
  }

  seasons = seasons.filter((entry) => entry.year !== seasonToDelete);
  if (!seasons.some((entry) => entry.year === CURRENT_YEAR)) {
    seasons.push({ year: CURRENT_YEAR });
    seasons.sort((a, b) => a.year - b.year);
  }
  games = games.filter((game) => game.season !== seasonToDelete);
  seasonTeamCoaches = seasonTeamCoaches.filter((entry) => entry.season !== seasonToDelete);
  playerAssignments = playerAssignments.filter((entry) => entry.season !== seasonToDelete);

  if (activeSeason === seasonToDelete) {
    activeSeason = CURRENT_YEAR;
  }
  onboardingSeason = activeSeason;
  seasonFormErrorEl.textContent = "";
  recordAction("Season deleted", String(seasonToDelete), seasonToDelete);
  saveAll("season");
  renderSeasonSelectors();
  renderOnboarding();
  syncDateBounds();
  maybePopulateTeamRowsFromAssignments();
  render();
});

teamCoachBodyEl?.addEventListener("change", (event) => {
  if (!canUseAdminActions()) {
    return;
  }
  const target = event.target;
  if (!(target instanceof HTMLSelectElement)) {
    return;
  }
  const teamId = target.dataset.teamId || "";
  if (!teamId) {
    return;
  }

  teams = teams.map((team) => (team.id === teamId ? { ...team, coachId: target.value || "" } : team));
  recordAction(
    "Coach assignment updated",
    `Season ${onboardingSeason} • ${getTeamNameById(teamId)} -> ${target.value ? getCoachNameById(target.value) : "Unassigned"}`,
    onboardingSeason
  );
  saveAll("coach assignment");
  render();
});

saveCoachAssignmentsBtn?.addEventListener("click", () => {
  if (!canUseAdminActions()) {
    return;
  }
  recordAction("Coach assignments saved", `Season ${onboardingSeason}`, onboardingSeason);
  saveAll("coach assignments");
  render();
});

draftBoardBodyEl?.addEventListener("click", (event) => {
  if (!canUseAdminActions()) {
    return;
  }
  const target = event.target;
  const button = target instanceof HTMLElement ? target.closest("button") : null;
  if (!(button instanceof HTMLButtonElement)) {
    return;
  }
  const action = button.dataset.action;
  if (!action) {
    return;
  }
  const row = button.closest("tr");
  if (row instanceof HTMLTableRowElement) {
    if (action === "select-draft-player") {
      const playerId = button.dataset.playerId || "";
      const player = getPlayerById(playerId);
      const playerSearch = row.querySelector('[data-field="player-search"]');
      const playerIdInput = row.querySelector('[data-field="player-id"]');
      if (player && playerSearch instanceof HTMLInputElement && playerIdInput instanceof HTMLInputElement) {
        playerSearch.value = getPlayerFullName(player);
        playerIdInput.value = player.id;
        clearDraftPlayerSuggestions(row);
      }
      return;
    }
    if (action !== "clear-draft-row") {
      return;
    }
    const playerSearch = row.querySelector('[data-field="player-search"]');
    const playerId = row.querySelector('[data-field="player-id"]');
    if (playerSearch instanceof HTMLInputElement) {
      playerSearch.value = "";
    }
    if (playerId instanceof HTMLInputElement) {
      playerId.value = "";
    }
    clearDraftPlayerSuggestions(row);
  }
});

saveDraftBoardBtn?.addEventListener("click", () => {
  if (!canUseAdminActions()) {
    return;
  }
  if (draftBoardErrorEl) {
    draftBoardErrorEl.textContent = "";
  }

  const rows = Array.from(draftBoardBodyEl?.querySelectorAll("tr") || []);
  const selectedRound = Math.max(1, Number(draftRoundSelectEl?.value) || onboardingRound || 1);
  const nextAssignments = [];
  const seenPlayers = new Set();
  const existingOtherRounds = playerAssignments.filter(
    (entry) => entry.season === onboardingSeason && entry.round !== selectedRound
  );
  const seenInOtherRounds = new Set(existingOtherRounds.map((entry) => entry.playerId));
  for (const row of rows) {
    const playerSearch = row.querySelector('[data-field="player-search"]');
    const playerIdInput = row.querySelector('[data-field="player-id"]');
    const teamIdInput = row.querySelector('[data-field="team-id"]');
    const pickInput = row.querySelector('[data-field="pick-in-round"]');
    if (
      !(playerSearch instanceof HTMLInputElement) ||
      !(playerIdInput instanceof HTMLInputElement) ||
      !(teamIdInput instanceof HTMLInputElement) ||
      !(pickInput instanceof HTMLInputElement)
    ) {
      continue;
    }

    const typed = playerSearch.value.toString().trim().toLowerCase();
    const matched = findPlayerFromTypedName(typed);
    const playerId = matched ? matched.id : playerIdInput.value || "";
    if (!playerId) {
      continue;
    }
    if (seenPlayers.has(playerId)) {
      draftBoardErrorEl.textContent = "A player can only appear once per season onboarding draft.";
      return;
    }
    if (seenInOtherRounds.has(playerId)) {
      draftBoardErrorEl.textContent = "That player is already assigned in another round for this season.";
      return;
    }
    seenPlayers.add(playerId);

    const pickInRound = Math.max(1, Number(pickInput.value) || 1);
    const overall = calculateOverall(selectedRound, pickInRound);
    nextAssignments.push({
      season: onboardingSeason,
      playerId,
      teamId: teamIdInput.value,
      round: selectedRound,
      pickInRound,
      overall,
    });
  }

  playerAssignments = playerAssignments
    .filter((entry) => !(entry.season === onboardingSeason && entry.round === selectedRound))
    .concat(nextAssignments);
  playerAssignments.sort(sortAssignments);
  recordAction("Draft board round saved", `Season ${onboardingSeason} • Round ${selectedRound}`, onboardingSeason);
  saveAll("draft board round");
  renderOnboarding();
  maybePopulateTeamRowsFromAssignments();
  render();
});

addTeamARowBtn?.addEventListener("click", () => {
  if (!canUseAdminActions()) {
    return;
  }
  addLineupRow(teamARowsEl);
});

addTeamBRowBtn?.addEventListener("click", () => {
  if (!canUseAdminActions()) {
    return;
  }
  addLineupRow(teamBRowsEl);
});

cancelEditBtn?.addEventListener("click", () => {
  if (!canUseAdminActions()) {
    return;
  }
  cancelGameEdit();
});

toggleInputBtn?.addEventListener("click", () => {
  if (!canUseAdminActions()) {
    return;
  }
  inputOpen = !inputOpen;
  if (inputOpen) {
    maybePopulateTeamRowsFromAssignments();
  }
  syncPanels();
});

teamASelectEl?.addEventListener("change", () => {
  if (!canUseAdminActions()) {
    return;
  }
  enforceDifferentTeams("A");
  refreshTeamTitles();
  if (!editingGameId) {
    populateTeamRowsFromAssignments("A");
  }
});
teamBSelectEl?.addEventListener("change", () => {
  if (!canUseAdminActions()) {
    return;
  }
  enforceDifferentTeams("B");
  refreshTeamTitles();
  if (!editingGameId) {
    populateTeamRowsFromAssignments("B");
  }
});

scopeFilterEl?.addEventListener("change", () => {
  scope = scopeFilterEl.value === "all-time" ? "all-time" : "season";
  render();
});

seasonFilterEl?.addEventListener("change", () => {
  const value = seasonFilterEl.value;
  if (value === "all-time") {
    scope = "all-time";
    render();
    return;
  }
  const parsed = Number(value);
  if (!Number.isInteger(parsed)) {
    return;
  }
  scope = "season";
  activeSeason = parsed;
  if (!onboardingSeason) {
    onboardingSeason = activeSeason;
  }
  syncDateBounds();
  renderSeasonSelectors();
  renderOnboarding();
  maybePopulateTeamRowsFromAssignments();
  render();
});

draftBoardBodyEl?.addEventListener("input", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) {
    return;
  }
  if (target.dataset.field === "pick-in-round") {
    updateDraftOverallValues();
  }
  if (target.dataset.field === "player-search") {
    const row = target.closest("tr");
    if (!(row instanceof HTMLTableRowElement)) {
      return;
    }
    const hidden = row.querySelector('[data-field="player-id"]');
    if (!(hidden instanceof HTMLInputElement)) {
      return;
    }
    const typed = target.value.toString().trim().toLowerCase();
    const matched = findPlayerFromTypedName(typed);
    hidden.value = matched ? matched.id : "";
    renderDraftPlayerSuggestions(row, typed);
  }
});

draftBoardBodyEl?.addEventListener("change", (event) => {
  const target = event.target;
  if (target instanceof HTMLInputElement || target instanceof HTMLSelectElement) {
    updateDraftOverallValues();
  }
  if (target instanceof HTMLInputElement && target.dataset.field === "player-search") {
    const row = target.closest("tr");
    if (row instanceof HTMLTableRowElement) {
      clearDraftPlayerSuggestions(row);
    }
  }
});

draftBoardBodyEl?.addEventListener("focusin", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.dataset.field !== "player-search") {
    return;
  }
  const row = target.closest("tr");
  if (!(row instanceof HTMLTableRowElement)) {
    return;
  }
  renderDraftPlayerSuggestions(row, target.value.toString().trim().toLowerCase());
});

draftBoardBodyEl?.addEventListener("focusout", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.dataset.field !== "player-search") {
    return;
  }
  const row = target.closest("tr");
  if (!(row instanceof HTMLTableRowElement)) {
    return;
  }
  window.setTimeout(() => clearDraftPlayerSuggestions(row), 120);
});

teamARowsEl?.addEventListener("click", handleLineupActions);
teamBRowsEl?.addEventListener("click", handleLineupActions);
teamARowsEl?.addEventListener("input", handleLineupInput);
teamBRowsEl?.addEventListener("input", handleLineupInput);
teamARowsEl?.addEventListener("focusin", handleLineupFocusIn);
teamBRowsEl?.addEventListener("focusin", handleLineupFocusIn);
teamARowsEl?.addEventListener("focusout", handleLineupFocusOut);
teamBRowsEl?.addEventListener("focusout", handleLineupFocusOut);
teamARowsEl?.addEventListener("dragstart", handleLineupDragStart);
teamBRowsEl?.addEventListener("dragstart", handleLineupDragStart);
teamARowsEl?.addEventListener("dragover", handleLineupDragOver);
teamBRowsEl?.addEventListener("dragover", handleLineupDragOver);
teamARowsEl?.addEventListener("drop", handleLineupDrop);
teamBRowsEl?.addEventListener("drop", handleLineupDrop);
teamARowsEl?.addEventListener("dragend", handleLineupDragEnd);
teamBRowsEl?.addEventListener("dragend", handleLineupDragEnd);

teamsListEl?.addEventListener("click", handleTeamListActions);
playersListEl?.addEventListener("click", handlePlayerListActions);
fieldsListEl?.addEventListener("click", handleFieldListActions);
coachesListEl?.addEventListener("click", handleCoachListActions);
coachesListEl?.addEventListener("input", handleCoachListInput);
coachesListEl?.addEventListener("focusin", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.dataset.field !== "team-search") {
    return;
  }
  const row = target.closest("[data-coach-id]");
  if (!(row instanceof HTMLElement)) {
    return;
  }
  renderCoachTeamSuggestions(row, target.value.toString().trim().toLowerCase());
});
coachesListEl?.addEventListener("focusout", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.dataset.field !== "team-search") {
    return;
  }
  const row = target.closest("[data-coach-id]");
  if (!(row instanceof HTMLElement)) {
    return;
  }
  window.setTimeout(() => clearCoachTeamSuggestions(row), 120);
});
gamesLogBodyEl?.addEventListener("click", handleGamesLogActions);
resultsLogBodyEl?.addEventListener("click", handleResultsLogActions);

leaderboardBodyEl?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLAnchorElement)) {
    return;
  }
  const playerKey = target.dataset.playerKey;
  if (!playerKey) {
    return;
  }
  event.preventDefault();
  location.hash = `#player/${encodeURIComponent(playerKey)}`;
});

publicCoachesBodyEl?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }
  const row = target.closest("tr");
  const coachId = row?.getAttribute("data-coach-id") || "";
  if (!coachId) {
    return;
  }
  event.preventDefault();
  if (location.pathname.endsWith("/directory.html")) {
    activateDirectoryCard("coach", coachId);
    renderPublicDirectory();
    return;
  }
  location.hash = `#coach/${encodeURIComponent(coachId)}`;
});

publicPlayersBodyEl?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLAnchorElement)) {
    return;
  }
  const playerId = target.dataset.playerId;
  if (!playerId) {
    return;
  }
  event.preventDefault();
  if (location.pathname.endsWith("/directory.html")) {
    activateDirectoryCard("player", playerId);
    renderPublicDirectory();
    return;
  }
  location.hash = `#player/${encodeURIComponent(playerId)}`;
});

publicTeamsBodyEl?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }
  if (target.closest("a")) {
    event.preventDefault();
  }
  const row = target.closest("tr");
  const teamId = row?.getAttribute("data-team-id") || "";
  if (!teamId) {
    return;
  }
  activateDirectoryCard("team", teamId);
  renderPublicDirectory();
});

publicTeamSearchEl?.addEventListener("input", () => {
  publicTeamSearch = publicTeamSearchEl.value.toString().trim().toLowerCase();
  renderPublicDirectory();
});
publicTeamSearchEl?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") {
    return;
  }
  event.preventDefault();
  const match = getDirectoryTeamRows(scope === "all-time")
    .find((team) => team.name.toLowerCase().includes(publicTeamSearch));
  if (match) {
    activateDirectoryCard("team", match.id);
    renderPublicDirectory();
  }
});

publicPlayerSearchEl?.addEventListener("input", () => {
  publicPlayerSearch = publicPlayerSearchEl.value.toString().trim().toLowerCase();
  renderPublicDirectory();
});
publicPlayerSearchEl?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") {
    return;
  }
  event.preventDefault();
  const match = getDirectoryPlayerRows(scope === "all-time")
    .find((player) => getPlayerFullName(player).toLowerCase().includes(publicPlayerSearch));
  if (match) {
    activateDirectoryCard("player", match.id);
    renderPublicDirectory();
  }
});

publicCoachSearchEl?.addEventListener("input", () => {
  publicCoachSearch = publicCoachSearchEl.value.toString().trim().toLowerCase();
  renderPublicDirectory();
});
publicCoachSearchEl?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") {
    return;
  }
  event.preventDefault();
  const match = getDirectoryCoachRows(scope === "all-time")
    .find((coach) => getCoachFullName(coach).toLowerCase().includes(publicCoachSearch));
  if (match) {
    activateDirectoryCard("coach", match.id);
    renderPublicDirectory();
  }
});

publicTeamScopeEl?.addEventListener("change", () => {
  publicTeamScope = publicTeamScopeEl.value === "all-time" ? "all-time" : "season";
  renderPublicDirectory();
});

publicTeamSeasonEl?.addEventListener("change", () => {
  const parsed = Number(publicTeamSeasonEl.value);
  if (!Number.isInteger(parsed)) {
    return;
  }
  publicTeamSeason = parsed;
  renderPublicDirectory();
});

publicPlayerScopeEl?.addEventListener("change", () => {
  publicPlayerScope = publicPlayerScopeEl.value === "all-time" ? "all-time" : "season";
  renderPublicDirectory();
});

publicPlayerSeasonEl?.addEventListener("change", () => {
  const parsed = Number(publicPlayerSeasonEl.value);
  if (!Number.isInteger(parsed)) {
    return;
  }
  publicPlayerSeason = parsed;
  renderPublicDirectory();
});

teamPageScopeEl?.addEventListener("change", () => {
  teamPageScope = teamPageScopeEl.value === "all-time" ? "all-time" : "season";
  renderTeamPage();
});

teamPageSeasonEl?.addEventListener("change", () => {
  const parsed = Number(teamPageSeasonEl.value);
  if (!Number.isInteger(parsed)) {
    return;
  }
  teamPageSeason = parsed;
  teamPageDivisionOpen = false;
  renderTeamPage();
});

teamPageSelectEl?.addEventListener("change", () => {
  selectedTeamPageTeamId = teamPageSelectEl.value || "";
  teamPageDivisionOpen = false;
  if (isTeamPage) {
    const next = new URL(window.location.href);
    next.searchParams.set("teamId", selectedTeamPageTeamId);
    history.replaceState(null, "", next.toString());
  }
  renderTeamPage();
});

fieldPageSelectEl?.addEventListener("change", () => {
  selectedFieldPageFieldId = fieldPageSelectEl.value || "";
  if (isFieldPage) {
    const next = new URL(window.location.href);
    next.searchParams.set("fieldId", selectedFieldPageFieldId);
    history.replaceState(null, "", next.toString());
  }
  renderFieldPage();
});

teamPageDivisionMetaEl?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }
  const trigger = target.closest("#team-page-place-trigger");
  if (!trigger) {
    return;
  }
  event.preventDefault();
  teamPageDivisionOpen = !teamPageDivisionOpen;
  renderTeamPage();
});

for (const link of directoryNavLinks) {
  link.addEventListener("click", (event) => {
    const sectionId = link.dataset.section || "";
    const section = sectionId ? document.getElementById(sectionId) : null;
    if (!section) {
      return;
    }
    event.preventDefault();
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${sectionId}`);
  });
}

leaderboardHeadEl?.addEventListener("click", handleLeaderboardSortClick);
teamPageRosterHeadEl?.addEventListener("click", handleTeamRosterSortClick);
closePlayerBtn?.addEventListener("click", () => {
  location.hash = "";
});
playerPanelEl?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }
  const actionButton = target.closest('button[data-action="unlink-player-coach"]');
  if (!(actionButton instanceof HTMLButtonElement)) {
    return;
  }
  if (!canUseAdminActions()) {
    return;
  }
  const playerId = getHashPayload("#player/");
  if (!playerId) {
    return;
  }
  const player = getPlayerById(playerId);
  if (!player?.coachId) {
    return;
  }
  const linkedCoach = getCoachById(player.coachId);
  unlinkPlayerCoachByPlayer(playerId);
  recordAction(
    "Coach/player link removed",
    `${getPlayerFullName(player)} unlinked from ${linkedCoach ? getCoachFullName(linkedCoach) : "coach"}`
  );
  saveAll("coach link");
  renderPlayersList();
  renderCoachesList();
  renderOnboarding();
  render();
});
closeCoachBtn?.addEventListener("click", () => {
  location.hash = "";
});
coachPanelEl?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }
  const actionButton = target.closest('button[data-action="save-coach-player-link"]');
  if (!(actionButton instanceof HTMLButtonElement)) {
    return;
  }
  if (!canUseAdminActions()) {
    return;
  }

  const coachId = getHashPayload("#coach/");
  if (!coachId) {
    return;
  }
  const coach = getCoachById(coachId);
  if (!coach) {
    return;
  }

  const linkSelect = coachPanelEl.querySelector("#coach-linked-player-select");
  if (!(linkSelect instanceof HTMLSelectElement)) {
    return;
  }

  const selectedPlayerId = String(linkSelect.value || "");
  if (selectedPlayerId) {
    linkPlayerCoach(selectedPlayerId, coachId);
  } else {
    unlinkPlayerCoachByCoach(coachId);
  }

  const linkedPlayer = selectedPlayerId ? getPlayerById(selectedPlayerId) : null;
  recordAction(
    "Coach/player link updated",
    `${getCoachFullName(coach)} -> ${linkedPlayer ? getPlayerFullName(linkedPlayer) : "Unlinked"}`
  );
  saveAll("coach link");
  renderPlayersList();
  renderCoachesList();
  renderOnboarding();
  render();
});
playerSplitToggleEl?.addEventListener("change", () => {
  render();
});
coachViewToggleEl?.addEventListener("change", () => {
  render();
});
recentActionsScopeEl?.addEventListener("change", () => {
  recentActionsScope = recentActionsScopeEl.value === "all-time" ? "all-time" : "season";
  renderRecentActions();
});

window.addEventListener("hashchange", render);

function initializePageStateFromQuery() {
  if (!isTeamPage && !isStandingsPage && !isFieldPage && !isResultsPage) {
    return;
  }
  const params = new URLSearchParams(window.location.search);
  const seasonParam = Number(params.get("season"));
  if (Number.isInteger(seasonParam) && seasons.some((entry) => entry.year === seasonParam)) {
    activeSeason = seasonParam;
  }
  const scopeParam = params.get("scope");
  if (scopeParam === "all-time") {
    scope = "all-time";
  }

  if (isTeamPage) {
    const teamIdParam = params.get("teamId") || "";
    const teamSeasonParam = Number(params.get("teamSeason"));
    if (Number.isInteger(teamSeasonParam) && seasons.some((entry) => entry.year === teamSeasonParam)) {
      teamPageSeason = teamSeasonParam;
    }
    if (teamIdParam && teams.some((team) => team.id === teamIdParam)) {
      selectedTeamPageTeamId = teamIdParam;
      const team = teams.find((entry) => entry.id === teamIdParam) || null;
      if (team && !teamPageSeason) {
        teamPageSeason = team.year;
      }
    }
  }

  if (isFieldPage) {
    const fieldIdParam = params.get("fieldId") || "";
    if (fieldIdParam && fields.some((field) => field.id === fieldIdParam)) {
      selectedFieldPageFieldId = fieldIdParam;
    }
  }
}

function ensureDefaults() {
  if (!seasons.length) {
    seasons = [{ year: CURRENT_YEAR }];
  }
  seasons.sort((a, b) => a.year - b.year);

  if (!teams.length) {
    teams = [
      { id: crypto.randomUUID(), name: "Marlboro", draftPosition: "", year: CURRENT_YEAR, division: "East" },
      { id: crypto.randomUUID(), name: "Tigers", draftPosition: "", year: CURRENT_YEAR, division: "West" },
    ];
  }
  if (!players.length) {
    players = [
      { id: crypto.randomUUID(), firstName: "Vince", lastName: "Caputo", coachId: "" },
      { id: crypto.randomUUID(), firstName: "John", lastName: "Smith", coachId: "" },
    ];
  }
  if (!fields.length) {
    fields = [
      { id: crypto.randomUUID(), name: "Field 1", infieldSize: "Big", fence: "No" },
      { id: crypto.randomUUID(), name: "Field 2", infieldSize: "Small", fence: "Yes" },
    ];
  }
  if (!coaches.length) {
    coaches = [{ id: crypto.randomUUID(), firstName: "Coach", lastName: "One" }];
  }

  for (const coach of coaches) {
    if (coach.playerId && !players.some((player) => player.id === coach.playerId)) {
      coach.playerId = "";
    }
  }
  for (const player of players) {
    if (player.coachId && !coaches.some((coach) => coach.id === player.coachId)) {
      player.coachId = "";
    }
  }
  for (const coach of coaches) {
    if (coach.playerId) {
      const linkedPlayer = players.find((player) => player.id === coach.playerId);
      if (linkedPlayer && linkedPlayer.coachId !== coach.id) {
        linkedPlayer.coachId = coach.id;
      }
    }
  }
  for (const player of players) {
    if (player.coachId) {
      const linkedCoach = coaches.find((coach) => coach.id === player.coachId);
      if (linkedCoach && linkedCoach.playerId !== player.id) {
        linkedCoach.playerId = player.id;
      }
    }
  }

  teams = teams.map((team) => {
    if (team.coachId) {
      return team;
    }
    const legacy = seasonTeamCoaches.find(
      (entry) => entry.teamId === team.id && entry.season === team.year && entry.coachId
    );
    return legacy ? { ...team, coachId: legacy.coachId } : team;
  });

  for (const game of games) {
    if (!seasons.some((entry) => entry.year === game.season)) {
      seasons.push({ year: game.season });
    }
    const fieldName = game.fieldName.toLowerCase();
    if (fieldName && !fields.some((field) => field.name.toLowerCase() === fieldName)) {
      fields.push({ id: crypto.randomUUID(), name: game.fieldName, infieldSize: "Big", fence: "No" });
    }
  }

  teams.sort((a, b) => (a.year - b.year) || a.name.localeCompare(b.name));
  players.sort(sortPeopleByName);
  coaches.sort(sortPeopleByName);
  fields.sort((a, b) => a.name.localeCompare(b.name));
  if (!seasons.some((entry) => entry.year === CURRENT_YEAR)) {
    seasons.push({ year: CURRENT_YEAR });
  }
  seasons.sort((a, b) => a.year - b.year);

  activeSeason = CURRENT_YEAR;
  if (!onboardingSeason || !seasons.some((entry) => entry.year === onboardingSeason)) {
    onboardingSeason = activeSeason;
  }
}

function render() {
  if (leaderboardSplitTypeEl) {
    leaderboardSplitType = leaderboardSplitTypeEl.value || leaderboardSplitType || "none";
  }
  syncLeaderboardSplitValueOptions();
  const filteredGames = getFilteredGames();
  const leaderboardGames = applyLeaderboardSplit(filteredGames);
  const playerMap = aggregatePlayers(leaderboardGames);

  renderSummary(filteredGames, playerMap);
  renderRecentActions();
  renderPublicDirectory();
  renderTeamPage();
  renderFieldPage();
  renderLeaderboard(playerMap);
  renderStandings(filteredGames);
  renderGamesLog();
  renderResultsLog();
  renderPlayerPanel();
  renderCoachPanel();
  syncDirectorySectionFromHash();

  const scopeLabel = scope === "all-time" ? "All Time" : `Season ${activeSeason}`;
  const splitLabel = getLeaderboardSplitLabel();
  if (leaderboardNoteEl) {
    leaderboardNoteEl.textContent = `${scopeLabel} • ${splitLabel}`;
  }

  if (scopeFilterEl) {
    scopeFilterEl.value = scope;
  }
  syncAdminVisibility();
}

function ensureLeaderboardSplitControls() {
  if (!leaderboardPanelEl) {
    return;
  }
  let splitWrap = document.getElementById("leaderboard-split-controls");
  if (!splitWrap) {
    splitWrap = document.createElement("div");
    splitWrap.id = "leaderboard-split-controls";
    splitWrap.className = "filters-row";
    splitWrap.innerHTML = `
      <label class="filter-control">
        Leaderboard Split
        <select id="leaderboard-split-type">
          <option value="none">All Games In Scope</option>
          <option value="perAB">Per At-Bat Rates</option>
          <option value="fieldName">Field Name</option>
          <option value="fieldSize">Field Size</option>
          <option value="fence">Fence / No Fence</option>
          <option value="last3">Last 3 Games</option>
          <option value="last5">Last 5 Games</option>
        </select>
      </label>
      <label class="filter-control" id="leaderboard-split-value-wrap" hidden>
        Split Value
        <select id="leaderboard-split-value"></select>
      </label>
    `;
    const tableWrap = leaderboardPanelEl.querySelector(".leaderboard-table-wrap");
    leaderboardPanelEl.insertBefore(splitWrap, tableWrap || null);
  }

  leaderboardSplitTypeEl = document.getElementById("leaderboard-split-type");
  leaderboardSplitValueEl = document.getElementById("leaderboard-split-value");
  const valueWrap = document.getElementById("leaderboard-split-value-wrap");
  if (!leaderboardSplitTypeEl || !leaderboardSplitValueEl || !valueWrap) {
    return;
  }

  leaderboardSplitTypeEl.value = leaderboardSplitType;
  syncLeaderboardSplitValueOptions();

  leaderboardSplitTypeEl.addEventListener("change", () => {
    leaderboardSplitType = leaderboardSplitTypeEl.value || "none";
    syncLeaderboardSplitValueOptions();
    render();
  });
  leaderboardSplitValueEl.addEventListener("change", () => {
    leaderboardSplitValue = leaderboardSplitValueEl.value || "";
    render();
  });
}

function syncLeaderboardSplitValueOptions() {
  if (!leaderboardSplitTypeEl || !leaderboardSplitValueEl) {
    return;
  }
  const valueWrap = document.getElementById("leaderboard-split-value-wrap");
  const type = leaderboardSplitType;
  const typeNeedsValue = type === "fieldName" || type === "fieldSize" || type === "fence";
  const values = [];
  if (type === "fieldName") {
    values.push(
      ...fields
        .map((field) => field.name)
        .filter((name) => Boolean(name))
        .sort((a, b) => a.localeCompare(b))
    );
  } else if (type === "fieldSize") {
    values.push("Big", "Small");
  } else if (type === "fence") {
    values.push("Yes", "No");
  }

  if (!typeNeedsValue || !values.length) {
    leaderboardSplitValue = "";
    leaderboardSplitValueEl.innerHTML = "";
    if (valueWrap) {
      valueWrap.hidden = true;
      valueWrap.style.display = "none";
    }
    return;
  }

  if (valueWrap) {
    valueWrap.hidden = false;
    valueWrap.style.display = "";
  }
  leaderboardSplitValueEl.innerHTML = values
    .map((value) => `<option value="${escapeAttr(value)}">${escapeHtml(value)}</option>`)
    .join("");
  if (!values.includes(leaderboardSplitValue)) {
    leaderboardSplitValue = values[0];
  }
  leaderboardSplitValueEl.value = leaderboardSplitValue;
}

function applyLeaderboardSplit(gamesRows) {
  if (leaderboardSplitType === "none") {
    return gamesRows;
  }
  if (leaderboardSplitType === "last3" || leaderboardSplitType === "last5") {
    const count = leaderboardSplitType === "last3" ? 3 : 5;
    return [...gamesRows].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count);
  }
  if (leaderboardSplitType === "fieldName") {
    if (!leaderboardSplitValue) {
      return [];
    }
    return gamesRows.filter((game) => game.fieldName.toLowerCase() === leaderboardSplitValue.toLowerCase());
  }
  if (leaderboardSplitType === "fieldSize") {
    if (!leaderboardSplitValue) {
      return [];
    }
    return gamesRows.filter((game) => {
      const field = getFieldByName(game.fieldName);
      return field?.infieldSize === leaderboardSplitValue;
    });
  }
  if (leaderboardSplitType === "fence") {
    if (!leaderboardSplitValue) {
      return [];
    }
    return gamesRows.filter((game) => {
      const field = getFieldByName(game.fieldName);
      return field?.fence === leaderboardSplitValue;
    });
  }
  return gamesRows;
}

function getLeaderboardSplitLabel() {
  if (leaderboardSplitType === "none") {
    return "All Games In Scope";
  }
  if (leaderboardSplitType === "perAB") {
    return "Per At-Bat Rates";
  }
  if (leaderboardSplitType === "last3") {
    return "Last 3 Games";
  }
  if (leaderboardSplitType === "last5") {
    return "Last 5 Games";
  }
  if (leaderboardSplitType === "fieldName") {
    return `Field Name: ${leaderboardSplitValue || "-"}`;
  }
  if (leaderboardSplitType === "fieldSize") {
    return `Field Size: ${leaderboardSplitValue || "-"}`;
  }
  if (leaderboardSplitType === "fence") {
    return `Fence: ${leaderboardSplitValue || "-"}`;
  }
  return "All Games In Scope";
}

function activateDirectoryCard(type, id) {
  activeDirectoryCardType = type;
  selectedPublicTeamId = type === "team" ? id : "";
  selectedPublicPlayerId = type === "player" ? id : "";
  selectedPublicCoachId = type === "coach" ? id : "";
}

function syncDirectorySectionFromHash() {
  if (!location.pathname.endsWith("/directory.html")) {
    return;
  }
  const raw = (location.hash || "").replace("#", "");
  if (!raw) {
    lastDirectoryHashSynced = "";
    return;
  }
  if (raw === lastDirectoryHashSynced) {
    return;
  }
  if (!["teams-section", "players-section", "coaches-section"].includes(raw)) {
    return;
  }
  const section = document.getElementById(raw);
  if (!section) {
    return;
  }
  lastDirectoryHashSynced = raw;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderSeasonSelectors() {
  if (seasonFilterEl) {
    const seasonOptions = seasons.map((entry) => `<option value="${entry.year}">${entry.year}</option>`).join("");
    seasonFilterEl.innerHTML = isAdminPage
      ? seasonOptions
      : `<option value="all-time">All Time</option>${seasonOptions}`;
    seasonFilterEl.value = scope === "all-time" ? "all-time" : String(activeSeason);
  }

  if (onboardingSeasonSelectEl) {
    onboardingSeasonSelectEl.innerHTML = seasons
      .map((entry) => `<option value="${entry.year}">${entry.year}</option>`)
      .join("");
    onboardingSeasonSelectEl.value = String(onboardingSeason);
  }

  if (deleteSeasonBtn) {
    deleteSeasonBtn.disabled = seasons.length <= 1;
  }

  if (coachViewToggleEl) {
    const seasonOption = coachViewToggleEl.querySelector('option[value="season"]');
    if (seasonOption) {
      seasonOption.textContent = `Season ${activeSeason}`;
    }
  }

  if (newTeamYearEl) {
    newTeamYearEl.value = String(activeSeason);
  }

  if (publicPlayerSeasonEl) {
    publicPlayerSeasonEl.innerHTML = seasons
      .map((entry) => `<option value="${entry.year}">${entry.year}</option>`)
      .join("");
    if (!publicPlayerSeason || !seasons.some((entry) => entry.year === publicPlayerSeason)) {
      publicPlayerSeason = activeSeason;
    }
    publicPlayerSeasonEl.value = String(publicPlayerSeason);
  }

  if (publicTeamSeasonEl) {
    publicTeamSeasonEl.innerHTML = seasons
      .map((entry) => `<option value="${entry.year}">${entry.year}</option>`)
      .join("");
    if (!publicTeamSeason || !seasons.some((entry) => entry.year === publicTeamSeason)) {
      publicTeamSeason = activeSeason;
    }
    publicTeamSeasonEl.value = String(publicTeamSeason);
  }

  if (teamPageSeasonEl) {
    teamPageSeasonEl.innerHTML = seasons
      .map((entry) => `<option value="${entry.year}">${entry.year}</option>`)
      .join("");
    if (!teamPageSeason || !seasons.some((entry) => entry.year === teamPageSeason)) {
      teamPageSeason = activeSeason;
    }
    teamPageSeasonEl.value = String(teamPageSeason);
  }
}

function renderSummary(filteredGames, playerMap) {
  if (!summaryCardsEl) {
    return;
  }
  const totals = totalsFromGames(filteredGames);
  const hits = totals.singles + totals.doubles + totals.triples + totals.hr;
  const totalBases = totals.singles + totals.doubles * 2 + totals.triples * 3 + totals.hr * 4;
  const obp = rate(hits + totals.bb, totals.ab + totals.bb + totals.sf);
  const slg = rate(totalBases, totals.ab);
  const ops = addRates(obp, slg);
  const topRuns = getTopRunsScoredTeams(filteredGames);
  const hottest = getTopStreakTeams(filteredGames, "W");
  const coldest = getTopStreakTeams(filteredGames, "L");
  const seasonStandings = scope === "season" ? getSeasonStandingsRows(activeSeason) : [];
  const meetsSeasonStreakMinGames =
    scope !== "season" ||
    (seasonStandings.length > 0 && seasonStandings.every((teamRow) => Number(teamRow.g || 0) >= 5));

  const cards = [
    ["Season", scope === "all-time" ? "All Time" : String(activeSeason)],
    ["Players", playerMap.size],
    ["Games Played", filteredGames.length],
    ["League AVG", rate(hits, totals.ab)],
    ["League OBP", obp],
    ["League SLG", slg],
    ["League OPS", ops],
    [
      "Most Runs Scored",
      topRuns.value > 0 ? `${topRuns.value} (${topRuns.teams.join(", ")})` : "No games",
    ],
    [
      "Hottest Team",
      !meetsSeasonStreakMinGames
        ? "Available after all teams reach 5 GP"
        : hottest.value > 0
        ? `W${hottest.value} (${hottest.teams.join(", ")})`
        : "No win streak yet",
    ],
    [
      "Coldest Team",
      !meetsSeasonStreakMinGames
        ? "Available after all teams reach 5 GP"
        : coldest.value > 0
        ? `L${coldest.value} (${coldest.teams.join(", ")})`
        : "No loss streak yet",
    ],
  ];

  summaryCardsEl.innerHTML = cards
    .map(([label, value]) => `<article class="card"><h3>${label}</h3><p>${value}</p></article>`)
    .join("");
}

function getTopRunsScoredTeams(gameRows) {
  const teamRuns = new Map();
  for (const game of gameRows) {
    if (!game.teamAId || !game.teamBId) {
      continue;
    }
    const { scoreA, scoreB } = getGameTeamScores(game);
    teamRuns.set(game.teamAId, (teamRuns.get(game.teamAId) || 0) + scoreA);
    teamRuns.set(game.teamBId, (teamRuns.get(game.teamBId) || 0) + scoreB);
  }
  let maxRuns = 0;
  for (const total of teamRuns.values()) {
    if (total > maxRuns) {
      maxRuns = total;
    }
  }
  const leaders = [...teamRuns.entries()]
    .filter(([, total]) => total === maxRuns)
    .map(([teamId]) => getTeamNameById(teamId) || "Unknown")
    .sort((a, b) => a.localeCompare(b));
  return { value: maxRuns, teams: leaders };
}

function getTopStreakTeams(gameRows, targetResult = "W") {
  const byTeam = new Map();
  for (const game of [...gameRows].sort((a, b) => a.date.localeCompare(b.date))) {
    if (!game.teamAId || !game.teamBId) {
      continue;
    }
    const { scoreA, scoreB } = getGameTeamScores(game);
    const resultA = scoreA === scoreB ? "T" : scoreA > scoreB ? "W" : "L";
    const resultB = scoreA === scoreB ? "T" : scoreB > scoreA ? "W" : "L";
    if (!byTeam.has(game.teamAId)) {
      byTeam.set(game.teamAId, []);
    }
    if (!byTeam.has(game.teamBId)) {
      byTeam.set(game.teamBId, []);
    }
    byTeam.get(game.teamAId).push(resultA);
    byTeam.get(game.teamBId).push(resultB);
  }

  let best = 0;
  const leaders = [];
  for (const [teamId, results] of byTeam.entries()) {
    let current = 0;
    let max = 0;
    for (const result of results) {
      if (result === targetResult) {
        current += 1;
        if (current > max) {
          max = current;
        }
      } else {
        current = 0;
      }
    }
    if (max > best) {
      best = max;
      leaders.length = 0;
      leaders.push(teamId);
    } else if (max === best && max > 0) {
      leaders.push(teamId);
    }
  }
  return {
    value: best,
    teams: leaders.map((teamId) => getTeamNameById(teamId) || "Unknown").sort((a, b) => a.localeCompare(b)),
  };
}

function renderRecentActions() {
  if (!recentActionsBodyEl) {
    return;
  }
  if (recentActionsScopeEl) {
    recentActionsScopeEl.value = recentActionsScope;
  }
  const rows = [...actionLog]
    .filter((entry) => (recentActionsScope === "all-time" ? true : Number(entry.season) === activeSeason))
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 15);
  recentActionsBodyEl.innerHTML = rows.length
    ? rows
        .map(
          (entry) => `
        <tr>
          <td>${escapeHtml(formatActionTime(entry.at))}</td>
          <td>${escapeHtml(entry.season || "-")}</td>
          <td>${escapeHtml(entry.action)}</td>
          <td>${escapeHtml(entry.details || "-")}</td>
        </tr>
      `
        )
        .join("")
    : `<tr><td colspan="4" class="muted">No actions recorded in this scope.</td></tr>`;
}

function renderPublicDirectory() {
  const teamSearch = publicTeamSearch;
  const playerSearch = publicPlayerSearch;
  const coachSearch = publicCoachSearch;
  const isAllTimeDirectory = scope === "all-time";
  if (publicTeamsBodyEl) {
    const teamRows = getDirectoryTeamRows(isAllTimeDirectory)
      .filter((team) => team.name.toLowerCase().includes(teamSearch));
    const visibleRows = teamSearch ? teamRows : teamRows.slice(0, 5);
    publicTeamsBodyEl.innerHTML = teamRows.length
      ? visibleRows
          .map(
            (team) =>
              `<tr data-team-id="${escapeAttr(team.id)}"><td><a class="player-link" href="#" data-team-id="${escapeAttr(
                team.id
              )}">${escapeHtml(team.name)}</a></td><td>${team.year}</td><td>${escapeHtml(
                team.draftPosition || "-"
              )}</td></tr>`
          )
          .join("")
      : `<tr><td colspan="3" class="muted">No teams match the search.</td></tr>`;

    if (publicTeamSelectedEl) {
      const selectedTeam = teamRows.find((team) => team.id === selectedPublicTeamId) || null;
      if (selectedTeam && activeDirectoryCardType === "team") {
        const scopedGames = games.filter(
          (game) => game.season === selectedTeam.year && (game.teamAId === selectedTeam.id || game.teamBId === selectedTeam.id)
        );
        const record = getTeamRecordFromGames(selectedTeam.id, scopedGames);
        const runDiff = record.rf - record.ra;
        const coachId = selectedTeam.coachId || "";
        const seasonStandings = getSeasonStandingsRows(selectedTeam.year);
        const standingRow = seasonStandings.find((entry) => entry.teamId === selectedTeam.id) || null;
        const standingsRank = standingRow ? `${standingRow.rank} of ${seasonStandings.length}` : "-";
        if (publicTeamTitleEl) {
          publicTeamTitleEl.textContent = `${selectedTeam.name} (${selectedTeam.year}) Team Card`;
        }
        if (publicTeamPageLinkEl) {
          publicTeamPageLinkEl.href = `team.html?teamId=${encodeURIComponent(selectedTeam.id)}&teamSeason=${encodeURIComponent(
            selectedTeam.year
          )}`;
        }
        if (publicTeamMetaEl) {
          publicTeamMetaEl.textContent = `Season ${selectedTeam.year} • Draft Position: ${
            selectedTeam.draftPosition || "-"
          } • Coach: ${coachId ? getCoachNameById(coachId) || "Unassigned" : "Unassigned"} • Standings Rank: ${standingsRank}`;
        }
        if (publicTeamSummaryEl) {
          publicTeamSummaryEl.innerHTML = [
            ["Games", record.g],
            ["W", record.w],
            ["L", record.l],
            ["T", record.t],
            ["PCT", ratePct(record.pct)],
            ["RF", record.rf],
            ["RA", record.ra],
            ["RD", runDiff],
            ["Coach", coachId ? getCoachNameById(coachId) || "Unassigned" : "Unassigned"],
          ]
            .map(([label, value]) => `<article class="card"><h3>${label}</h3><p>${escapeHtml(value)}</p></article>`)
            .join("");
        }
        if (publicTeamHistoryBodyEl) {
          const historyRows = getTeamsWithSameName(selectedTeam.name);
          publicTeamHistoryBodyEl.innerHTML = historyRows.length
            ? historyRows
                .map((team) => {
                  const seasonGamesForTeam = games.filter(
                    (game) => game.season === team.year && (game.teamAId === team.id || game.teamBId === team.id)
                  );
                  const seasonRecord = getTeamRecordFromGames(team.id, seasonGamesForTeam);
                  const mappingCoachId = team.coachId || "";
                  return `<tr>
                    <td>${team.year}</td>
                    <td>${escapeHtml(team.name)}</td>
                    <td>${escapeHtml(mappingCoachId ? getCoachNameById(mappingCoachId) || "Unassigned" : "Unassigned")}</td>
                    <td>${seasonRecord.w}-${seasonRecord.l}-${seasonRecord.t}</td>
                  </tr>`;
                })
                .join("")
            : `<tr><td colspan="4" class="muted">No team history.</td></tr>`;
        }
        if (publicTeamRosterBodyEl) {
          const roster = aggregateTeamRoster(selectedTeam.id, scopedGames);
          publicTeamRosterBodyEl.innerHTML = roster.length
            ? roster
                .map((row) => `<tr>
                  <td>${escapeHtml(row.playerName)}</td>
                  <td>${row.games}</td>
                  <td>${row.ab}</td>
                  <td>${row.hits}</td>
                  <td>${row.avg}</td>
                  <td>${row.ops}</td>
                </tr>`)
                .join("")
            : `<tr><td colspan="6" class="muted">No roster stats in this view.</td></tr>`;
        }
        if (publicTeamLogBodyEl) {
          publicTeamLogBodyEl.innerHTML = scopedGames.length
            ? scopedGames
                .sort((a, b) => b.date.localeCompare(a.date))
                .map((game) => {
                  const teamIsA = game.teamAId === selectedTeam.id;
                  const opponentId = teamIsA ? game.teamBId : game.teamAId;
                  const { scoreA, scoreB } = getGameTeamScores(game);
                  const teamScore = teamIsA ? scoreA : scoreB;
                  const oppScore = teamIsA ? scoreB : scoreA;
                  const result = teamScore === oppScore ? "T" : teamScore > oppScore ? "W" : "L";
                  const field = getFieldByName(game.fieldName);
                  const fieldCell = field
                    ? `<a class="player-link" href="field-profile.html?fieldId=${encodeURIComponent(field.id)}">${escapeHtml(
                        field.name
                      )}</a>`
                    : escapeHtml(game.fieldName);
                  return `<tr>
                    <td>${shortDate(game.date)}</td>
                    <td>${selectedTeam.year}</td>
                    <td>${escapeHtml(getTeamNameById(opponentId))}</td>
                    <td>${result}</td>
                    <td>${teamScore}-${oppScore}</td>
                    <td>${fieldCell}</td>
                  </tr>`;
                })
                .join("")
            : `<tr><td colspan="6" class="muted">No games in this view.</td></tr>`;
        }
        publicTeamSelectedEl.hidden = false;
      } else {
        publicTeamSelectedEl.hidden = true;
        if (publicTeamPageLinkEl) {
          publicTeamPageLinkEl.href = "team.html";
        }
        if (publicTeamMetaEl) {
          publicTeamMetaEl.textContent = "";
        }
        if (publicTeamSummaryEl) {
          publicTeamSummaryEl.innerHTML = "";
        }
        if (publicTeamHistoryBodyEl) {
          publicTeamHistoryBodyEl.innerHTML = "";
        }
        if (publicTeamRosterBodyEl) {
          publicTeamRosterBodyEl.innerHTML = "";
        }
        if (publicTeamLogBodyEl) {
          publicTeamLogBodyEl.innerHTML = "";
        }
      }
    }
  }

  if (publicPlayersBodyEl) {
    const playerRows = getDirectoryPlayerRows(isAllTimeDirectory)
      .filter((player) => getPlayerFullName(player).toLowerCase().includes(playerSearch));
    const visibleRows = playerSearch ? playerRows : playerRows.slice(0, 5);
    publicPlayersBodyEl.innerHTML = playerRows.length
      ? visibleRows
          .map((player) => {
            const teamRef = getPlayerDisplayTeamRef(player.id, isAllTimeDirectory);
            return `<tr>
              <td><a class="player-link" href="#" data-player-id="${escapeAttr(
                player.id
              )}">${escapeHtml(getPlayerFullName(player))}</a></td>
              <td>${escapeHtml(teamRef.label)}</td>
              <td><a class="player-link" href="index.html#player/${encodeURIComponent(player.id)}">Open Card</a></td>
            </tr>`;
          })
          .join("")
      : `<tr><td colspan="3" class="muted">No players match the search.</td></tr>`;

    if (publicPlayerSelectedEl) {
      const selectedPlayer = playerRows.find((player) => player.id === selectedPublicPlayerId) || null;
      if (selectedPlayer && activeDirectoryCardType === "player") {
        if (!publicPlayerSeason || !seasons.some((entry) => entry.year === publicPlayerSeason)) {
          publicPlayerSeason = activeSeason;
        }
        if (publicPlayerSeasonEl) {
          publicPlayerSeasonEl.value = String(publicPlayerSeason);
        }
        if (publicPlayerScopeEl) {
          publicPlayerScopeEl.value = publicPlayerScope;
        }
        if (publicPlayerSeasonWrapEl) {
          publicPlayerSeasonWrapEl.hidden = publicPlayerScope === "all-time";
        }

        const scopedGames =
          publicPlayerScope === "all-time"
            ? games
            : games.filter((game) => game.season === publicPlayerSeason);
        const logs = getPlayerLogs(scopedGames, selectedPlayer.id);
        const totals = totalsFromLines(logs);
        const hits = totals.singles + totals.doubles + totals.triples + totals.hr;
        const totalBases = totals.singles + totals.doubles * 2 + totals.triples * 3 + totals.hr * 4;
        const obp = rate(hits + totals.bb, totals.ab + totals.bb + totals.sf);
        const slg = rate(totalBases, totals.ab);
        const allTime = getPlayerRecord(selectedPlayer.id, null);
        const seasonRecord = getPlayerRecord(selectedPlayer.id, publicPlayerSeason);

        if (publicPlayerTitleEl) {
          publicPlayerTitleEl.textContent = `${getPlayerFullName(selectedPlayer)} Player Card`;
        }
        if (publicPlayerMetaEl) {
          if (publicPlayerScope === "all-time") {
            publicPlayerMetaEl.textContent = `All-Time Record: ${allTime.w}-${allTime.l}-${allTime.t}`;
          } else {
            const seasonAssignment = getPlayerAssignment(publicPlayerSeason, selectedPlayer.id);
            const seasonTeamId = seasonAssignment?.teamId || getPlayerSeasonTeamId(selectedPlayer.id, publicPlayerSeason);
            const teamLabel = seasonTeamId
              ? `<a class="player-link" href="team.html?teamId=${encodeURIComponent(
                  seasonTeamId
                )}&teamSeason=${encodeURIComponent(publicPlayerSeason)}">${escapeHtml(
                  getTeamNameById(seasonTeamId) || "Unassigned"
                )}</a>`
              : "Unassigned";
            const draftLabel = seasonAssignment
              ? `Round ${seasonAssignment.round} • Pick ${seasonAssignment.pickInRound} • Overall ${seasonAssignment.overall}`
              : "Draft Unassigned";
            publicPlayerMetaEl.innerHTML = `Season ${escapeHtml(publicPlayerSeason)} • Team ${teamLabel} • ${escapeHtml(
              draftLabel
            )} • Record ${escapeHtml(`${seasonRecord.w}-${seasonRecord.l}-${seasonRecord.t}`)}`;
          }
        }
        if (publicPlayerSummaryEl) {
          publicPlayerSummaryEl.innerHTML = [
            ["Games", logs.length],
            ["AB", totals.ab],
            ["H", hits],
            ["1B", totals.singles],
            ["2B", totals.doubles],
            ["3B", totals.triples],
            ["HR", totals.hr],
            ["RBI", totals.rbi],
            ["R", totals.runs],
            ["AVG", rate(hits, totals.ab)],
            ["OBP", obp],
            ["SLG", slg],
            ["OPS", addRates(obp, slg)],
          ]
            .map(([label, value]) => `<article class="card"><h3>${label}</h3><p>${value}</p></article>`)
            .join("");
        }
        if (publicPlayerHistoryBodyEl) {
          const historySeasons =
            publicPlayerScope === "all-time"
              ? [...seasons].sort((a, b) => b.year - a.year)
              : [{ year: publicPlayerSeason }];
          publicPlayerHistoryBodyEl.innerHTML = historySeasons
            .map((season) => {
              const assignment = getPlayerAssignment(season.year, selectedPlayer.id);
              const record = getPlayerRecord(selectedPlayer.id, season.year);
              const draftText = assignment
                ? `R${assignment.round} P${assignment.pickInRound} (${assignment.overall})`
                : "-";
              return `<tr>
                <td>${season.year}</td>
                <td>${escapeHtml(assignment ? getTeamNameById(assignment.teamId) : "-")}</td>
                <td>${escapeHtml(draftText)}</td>
                <td>${record.w}-${record.l}-${record.t}</td>
              </tr>`;
            })
            .join("");
        }
        if (publicPlayerHistoryTitleEl) {
          publicPlayerHistoryTitleEl.hidden = publicPlayerScope !== "all-time";
        }
        if (publicPlayerHistoryWrapEl) {
          publicPlayerHistoryWrapEl.hidden = publicPlayerScope !== "all-time";
        }
        if (publicPlayerLogBodyEl) {
          publicPlayerLogBodyEl.innerHTML =
            publicPlayerScope === "all-time"
              ? renderPublicPlayerAllTimeLogRows(logs)
              : renderPublicPlayerSeasonLogRows(logs);
        }

        publicPlayerSelectedEl.hidden = false;
      } else {
        publicPlayerSelectedEl.hidden = true;
        if (publicPlayerSeasonWrapEl) {
          publicPlayerSeasonWrapEl.hidden = false;
        }
        if (publicPlayerMetaEl) {
          publicPlayerMetaEl.textContent = "";
        }
        if (publicPlayerSummaryEl) {
          publicPlayerSummaryEl.innerHTML = "";
        }
        if (publicPlayerHistoryBodyEl) {
          publicPlayerHistoryBodyEl.innerHTML = "";
        }
        if (publicPlayerHistoryTitleEl) {
          publicPlayerHistoryTitleEl.hidden = false;
        }
        if (publicPlayerHistoryWrapEl) {
          publicPlayerHistoryWrapEl.hidden = false;
        }
        if (publicPlayerLogBodyEl) {
          publicPlayerLogBodyEl.innerHTML = "";
        }
      }
    }
  }

  if (publicCoachesBodyEl) {
    const seasonTeams = getTeamsForSeason(activeSeason);
    const coachRows = getDirectoryCoachRows(isAllTimeDirectory)
      .filter((coach) => getCoachFullName(coach).toLowerCase().includes(coachSearch));
    const visibleRows = coachSearch ? coachRows : coachRows.slice(0, 5);
    publicCoachesBodyEl.innerHTML = coachRows.length
      ? visibleRows
          .map((coach) => {
            const teamLabel = isAllTimeDirectory
              ? getCoachLatestTeamLabel(coach.id)
              : (() => {
                  const team = seasonTeams.find((entry) => entry.coachId === coach.id);
                  const teamName = team ? team.name : "-";
                  return teamName === "-" ? "-" : `${teamName} (${activeSeason})`;
                })();
            return `<tr data-coach-id="${escapeAttr(coach.id)}"><td><a class="player-link" href="#" data-coach-id="${escapeAttr(
              coach.id
            )}">${escapeHtml(getCoachFullName(coach))}</a></td><td>${escapeHtml(teamLabel)}</td></tr>`;
          })
          .join("")
      : `<tr><td colspan="2" class="muted">No coaches match the search.</td></tr>`;

    if (publicCoachSelectedEl) {
      const selectedCoach = coachRows.find((coach) => coach.id === selectedPublicCoachId) || null;
      if (selectedCoach && activeDirectoryCardType === "coach") {
        const teamHistory = getCoachTeamHistory(selectedCoach.id)
          .map(
            (entry) =>
              `<li>${entry.season}: ${escapeHtml(getTeamNameById(entry.teamId) || "-")} • ${
                getCoachRecord(selectedCoach.id, entry.season).w
              }-${getCoachRecord(selectedCoach.id, entry.season).l}-${getCoachRecord(selectedCoach.id, entry.season).t}</li>`
          )
          .join("");
        const overall = getCoachRecord(selectedCoach.id, null);
        publicCoachSelectedEl.hidden = false;
        publicCoachSelectedEl.innerHTML = `
          <h4>${escapeHtml(getCoachFullName(selectedCoach))}</h4>
          <p>All-Time Record: ${overall.w}-${overall.l}-${overall.t}</p>
          <p>Team History</p>
          <ul>${teamHistory || "<li>None</li>"}</ul>
        `;
      } else {
        publicCoachSelectedEl.hidden = true;
        publicCoachSelectedEl.innerHTML = "";
      }
    }
  }
}

function syncTeamPageQueryParams() {
  if (!isTeamPage) {
    return;
  }
  const next = new URL(window.location.href);
  next.searchParams.set("teamId", selectedTeamPageTeamId || "");
  next.searchParams.set("teamSeason", String(teamPageSeason || activeSeason));
  history.replaceState(null, "", next.toString());
}

function renderTeamPage() {
  if (
    !teamPageSelectEl &&
    !teamPageTitleEl &&
    !teamPageMetaEl &&
    !teamPageSummaryEl &&
    !teamPageRosterBodyEl &&
    !teamPageLogBodyEl &&
    !teamPageDivisionMetaEl &&
    !teamPageDivisionPanelEl &&
    !teamPageDivisionBodyEl
  ) {
    return;
  }
  updateTeamRosterSortUI();

  if (!teamPageSeason || !seasons.some((entry) => entry.year === teamPageSeason)) {
    teamPageSeason = activeSeason;
  }
  if (teamPageSeasonEl) {
    teamPageSeasonEl.value = String(teamPageSeason);
  }

  const availableTeams = getTeamsForSeason(teamPageSeason).sort((a, b) => a.name.localeCompare(b.name));

  if (teamPageSelectEl) {
    teamPageSelectEl.innerHTML = availableTeams
      .map((team) => `<option value="${escapeAttr(team.id)}">${escapeHtml(team.name)}</option>`)
      .join("");
  }

  if (!selectedTeamPageTeamId || !availableTeams.some((team) => team.id === selectedTeamPageTeamId)) {
    selectedTeamPageTeamId = availableTeams[0]?.id || "";
    teamPageDivisionOpen = false;
  }
  if (teamPageSelectEl) {
    teamPageSelectEl.value = selectedTeamPageTeamId;
  }
  syncTeamPageQueryParams();

  const selectedTeam = teams.find((team) => team.id === selectedTeamPageTeamId) || null;
  if (!selectedTeam) {
    if (teamPageTitleEl) {
      teamPageTitleEl.textContent = "Team Page";
    }
    if (teamPageMetaEl) {
      teamPageMetaEl.textContent = `No teams found for season ${teamPageSeason}.`;
    }
    if (teamPageSummaryEl) {
      teamPageSummaryEl.innerHTML = "";
    }
    if (teamPageDivisionMetaEl) {
      teamPageDivisionMetaEl.textContent = "";
    }
    if (teamPageDivisionPanelEl) {
      teamPageDivisionPanelEl.hidden = true;
    }
    if (teamPageDivisionBodyEl) {
      teamPageDivisionBodyEl.innerHTML = "";
    }
    if (teamPageRosterBodyEl) {
      teamPageRosterBodyEl.innerHTML = `<tr><td colspan="15" class="muted">No roster stats in this view.</td></tr>`;
    }
    if (teamPageLogBodyEl) {
      teamPageLogBodyEl.innerHTML = `<tr><td colspan="6" class="muted">No games in this view.</td></tr>`;
    }
    return;
  }

  const scopedGames = games.filter(
    (game) => game.season === selectedTeam.year && (game.teamAId === selectedTeam.id || game.teamBId === selectedTeam.id)
  );
  const record = getTeamRecordFromGames(selectedTeam.id, scopedGames);
  const runDiff = record.rf - record.ra;
  const divisionName = normalizeDivision(selectedTeam.division);
  const divisionStandings = getDivisionStandingsForSeason(selectedTeam.year, divisionName);
  const placeEntry = divisionStandings.find((entry) => entry.teamId === selectedTeam.id) || null;
  const coachId = selectedTeam.coachId || "";

  if (teamPageTitleEl) {
    teamPageTitleEl.textContent = `${selectedTeam.name} (${selectedTeam.year}) Team Page`;
  }
  if (teamPageMetaEl) {
    teamPageMetaEl.textContent = "";
  }
  if (teamPageDivisionMetaEl) {
    if (placeEntry) {
      teamPageDivisionMetaEl.innerHTML = `Division: <strong>${escapeHtml(divisionName)}</strong> • Place: <button id="team-page-place-trigger" type="button" class="link-button">${placeEntry.place} of ${divisionStandings.length}</button>`;
    } else {
      teamPageDivisionMetaEl.innerHTML = `Division: <strong>${escapeHtml(divisionName)}</strong> • Place: -`;
    }
  }
  if (teamPageDivisionPanelEl) {
    teamPageDivisionPanelEl.hidden = !teamPageDivisionOpen || !divisionStandings.length;
  }
  if (teamPageDivisionBodyEl) {
    teamPageDivisionBodyEl.innerHTML = divisionStandings.length
      ? divisionStandings
          .map(
            (row) => `<tr${row.teamId === selectedTeam.id ? ' class="highlight-row"' : ""}>
              <td>${row.place}</td>
              <td>${escapeHtml(row.teamName)}</td>
              <td>${row.w}-${row.l}-${row.t}</td>
              <td>${ratePct(row.pct)}</td>
              <td>${row.rf}</td>
              <td>${row.ra}</td>
            </tr>`
          )
          .join("")
      : `<tr><td colspan="6" class="muted">No division standings available.</td></tr>`;
  }
  if (teamPageSummaryEl) {
    const runsPerGame = record.g ? (record.rf / record.g).toFixed(2) : "0.00";
    const runsAgainstPerGame = record.g ? (record.ra / record.g).toFixed(2) : "0.00";
    teamPageSummaryEl.innerHTML = [
      ["Games", record.g],
      ["Record", `${record.w}-${record.l}-${record.t}`],
      ["PCT", ratePct(record.pct)],
      ["RF", record.rf],
      ["RA", record.ra],
      ["R/G", runsPerGame],
      ["RA/G", runsAgainstPerGame],
      ["RD", runDiff],
      ["Coach", coachId ? getCoachNameById(coachId) || "Unassigned" : "Unassigned"],
    ]
      .map(([label, value]) => `<article class="card"><h3>${label}</h3><p>${escapeHtml(value)}</p></article>`)
      .join("");
  }
  if (teamPageRosterBodyEl) {
    const roster = sortTeamRosterRows(aggregateTeamRoster(selectedTeam.id, scopedGames));
    teamPageRosterBodyEl.innerHTML = roster.length
      ? roster
          .map(
            (row) => `<tr>
              <td>${escapeHtml(row.playerName)}</td>
              <td>${row.games}</td>
              <td>${row.ab}</td>
              <td>${row.hits}</td>
              <td>${row.singles}</td>
              <td>${row.doubles}</td>
              <td>${row.triples}</td>
              <td>${row.hr}</td>
              <td>${row.bb}</td>
              <td>${row.rbi}</td>
              <td>${row.runs}</td>
              <td>${row.avg}</td>
              <td>${row.obp}</td>
              <td>${row.slg}</td>
              <td>${row.ops}</td>
            </tr>`
          )
          .join("")
      : `<tr><td colspan="15" class="muted">No roster stats in this view.</td></tr>`;
  }
  if (teamPageLogBodyEl) {
    teamPageLogBodyEl.innerHTML = scopedGames.length
      ? scopedGames
          .sort((a, b) => b.date.localeCompare(a.date))
          .map((game) => {
            const teamIsA = game.teamAId === selectedTeam.id;
            const opponentId = teamIsA ? game.teamBId : game.teamAId;
            const { scoreA, scoreB } = getGameTeamScores(game);
            const teamScore = teamIsA ? scoreA : scoreB;
            const oppScore = teamIsA ? scoreB : scoreA;
            const result = teamScore === oppScore ? "T" : teamScore > oppScore ? "W" : "L";
            const field = getFieldByName(game.fieldName);
            const fieldCell = field
              ? `<a class="player-link" href="field-profile.html?fieldId=${encodeURIComponent(field.id)}">${escapeHtml(
                  field.name
                )}</a>`
              : escapeHtml(game.fieldName);
            return `<tr>
              <td>${shortDate(game.date)}</td>
              <td>${game.season}</td>
              <td>${escapeHtml(getTeamNameById(opponentId))}</td>
              <td>${result}</td>
              <td>${teamScore}-${oppScore}</td>
              <td>${fieldCell}</td>
            </tr>`;
          })
          .join("")
      : `<tr><td colspan="6" class="muted">No games in this view.</td></tr>`;
  }
}

function syncFieldPageQueryParams() {
  if (!isFieldPage) {
    return;
  }
  const next = new URL(window.location.href);
  next.searchParams.set("fieldId", selectedFieldPageFieldId || "");
  if (scope === "all-time") {
    next.searchParams.set("scope", "all-time");
  } else {
    next.searchParams.delete("scope");
    next.searchParams.set("season", String(activeSeason));
  }
  history.replaceState(null, "", next.toString());
}

function renderFieldPage() {
  if (!fieldPageSelectEl && !fieldPageTitleEl && !fieldPageMetaEl && !fieldPageSummaryEl && !fieldPageLogBodyEl) {
    return;
  }

  if (fieldPageSelectEl) {
    fieldPageSelectEl.innerHTML = [...fields]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((field) => `<option value="${escapeAttr(field.id)}">${escapeHtml(field.name)}</option>`)
      .join("");
  }

  if (!selectedFieldPageFieldId || !fields.some((field) => field.id === selectedFieldPageFieldId)) {
    selectedFieldPageFieldId = [...fields].sort((a, b) => a.name.localeCompare(b.name))[0]?.id || "";
  }
  if (fieldPageSelectEl) {
    fieldPageSelectEl.value = selectedFieldPageFieldId;
  }
  syncFieldPageQueryParams();

  const selectedField = fields.find((field) => field.id === selectedFieldPageFieldId) || null;
  if (!selectedField) {
    if (fieldPageTitleEl) {
      fieldPageTitleEl.textContent = "Field Profile";
    }
    if (fieldPageMetaEl) {
      fieldPageMetaEl.textContent = "No fields available.";
    }
    if (fieldPageSummaryEl) {
      fieldPageSummaryEl.innerHTML = "";
    }
    if (fieldPageLogBodyEl) {
      fieldPageLogBodyEl.innerHTML = `<tr><td colspan="8" class="muted">No games found.</td></tr>`;
    }
    return;
  }

  const scopedGames = games
    .filter((game) => (scope === "season" ? game.season === activeSeason : true))
    .filter((game) => String(game.fieldName || "").trim().toLowerCase() === String(selectedField.name).trim().toLowerCase())
    .sort((a, b) => b.date.localeCompare(a.date));

  const teamCount = new Set(scopedGames.flatMap((game) => [game.teamAId, game.teamBId]).filter((id) => Boolean(id))).size;
  const totalRuns = scopedGames.reduce((sum, game) => {
    const { scoreA, scoreB } = getGameTeamScores(game);
    return sum + scoreA + scoreB;
  }, 0);
  const avgRuns = scopedGames.length ? (totalRuns / scopedGames.length).toFixed(2) : "0.00";

  if (fieldPageTitleEl) {
    fieldPageTitleEl.textContent = `${selectedField.name} Field Profile`;
  }
  if (fieldPageMetaEl) {
    fieldPageMetaEl.textContent = `${scope === "all-time" ? "All Time" : `Season ${activeSeason}`} • Infield: ${
      selectedField.infieldSize
    } • Fence: ${selectedField.fence}`;
  }
  if (fieldPageSummaryEl) {
    fieldPageSummaryEl.innerHTML = [
      ["Games", scopedGames.length],
      ["Teams", teamCount],
      ["Total Runs", totalRuns],
      ["Avg Runs/Game", avgRuns],
    ]
      .map(([label, value]) => `<article class="card"><h3>${label}</h3><p>${escapeHtml(value)}</p></article>`)
      .join("");
  }

  if (!fieldPageLogBodyEl) {
    return;
  }
  if (!scopedGames.length) {
    fieldPageLogBodyEl.innerHTML = `<tr><td colspan="8" class="muted">No games found for this field and scope.</td></tr>`;
    return;
  }

  fieldPageLogBodyEl.innerHTML = scopedGames
    .map((game) => {
      const teamAName = getTeamNameById(game.teamAId) || "Home";
      const teamBName = getTeamNameById(game.teamBId) || "Away";
      const { scoreA, scoreB } = getGameTeamScores(game);
      const teamALink = `<a class="player-link" href="team.html?teamId=${encodeURIComponent(
        game.teamAId
      )}&teamSeason=${encodeURIComponent(game.season)}">${escapeHtml(teamAName)}</a>`;
      const teamBLink = `<a class="player-link" href="team.html?teamId=${encodeURIComponent(
        game.teamBId
      )}&teamSeason=${encodeURIComponent(game.season)}">${escapeHtml(teamBName)}</a>`;
      const topA = getTopPlayerLineForGameTeam(game, game.teamAId);
      const topB = getTopPlayerLineForGameTeam(game, game.teamBId);
      const topALink = topA?.playerId
        ? `<a class="player-link" href="index.html#player/${encodeURIComponent(topA.playerId)}">${escapeHtml(
            getPlayerFullName(getPlayerById(topA.playerId) || { firstName: "Unknown", lastName: "" })
          )}</a>`
        : "-";
      const topBLink = topB?.playerId
        ? `<a class="player-link" href="index.html#player/${encodeURIComponent(topB.playerId)}">${escapeHtml(
            getPlayerFullName(getPlayerById(topB.playerId) || { firstName: "Unknown", lastName: "" })
          )}</a>`
        : "-";
      return `<tr>
        <td>${shortDate(game.date)}</td>
        <td>${game.season}</td>
        <td>${teamALink}</td>
        <td>${teamBLink}</td>
        <td>${scoreA}-${scoreB}</td>
        <td>${topALink}</td>
        <td>${topBLink}</td>
        <td><a class="player-link" href="results.html">${escapeHtml("View in Results")}</a></td>
      </tr>`;
    })
    .join("");
}

function renderLeaderboard(playerMap) {
  if (!leaderboardBodyEl) {
    return;
  }
  syncLeaderboardHeaderLabels();
  if (!playerMap.size) {
    leaderboardBodyEl.innerHTML = `<tr><td colspan="16" class="muted">No games match these filters.</td></tr>`;
    return;
  }
  const rows = sortLeaderboardRows(getLeaderboardDisplayRows(Array.from(playerMap.values())));
  leaderboardBodyEl.innerHTML = rows
    .map(
      (row) => `
      <tr>
        <td><a class="player-link" href="#player/${encodeURIComponent(row.key)}" data-player-key="${escapeAttr(
          row.key
        )}">${escapeHtml(row.fullName)}</a></td>
        <td>${escapeHtml(row.teams)}</td>
        <td>${row.games}</td>
        <td>${row.ab}</td>
        <td>${formatLeaderboardStatValue(row.hits, "hits")}</td>
        <td>${formatLeaderboardStatValue(row.singles, "singles")}</td>
        <td>${formatLeaderboardStatValue(row.doubles, "doubles")}</td>
        <td>${formatLeaderboardStatValue(row.triples, "triples")}</td>
        <td>${formatLeaderboardStatValue(row.hr, "hr")}</td>
        <td>${formatLeaderboardStatValue(row.bb, "bb")}</td>
        <td>${formatLeaderboardStatValue(row.rbi, "rbi")}</td>
        <td>${formatLeaderboardStatValue(row.runs, "runs")}</td>
        <td>${row.avg}</td>
        <td>${row.obp}</td>
        <td>${row.slg}</td>
        <td>${row.ops}</td>
      </tr>
    `
    )
    .join("");
}

function getLeaderboardDisplayRows(rows) {
  if (leaderboardSplitType !== "perAB") {
    return rows;
  }
  return rows.map((row) => {
    const denominator = Number(row.ab) || 0;
    const perAbPercent = (value) => (denominator ? ((Number(value) || 0) / denominator) * 100 : 0);
    return {
      ...row,
      hits: perAbPercent(row.hits),
      singles: perAbPercent(row.singles),
      doubles: perAbPercent(row.doubles),
      triples: perAbPercent(row.triples),
      hr: perAbPercent(row.hr),
      bb: perAbPercent(row.bb),
      rbi: perAbPercent(row.rbi),
      runs: perAbPercent(row.runs),
    };
  });
}

function syncLeaderboardHeaderLabels() {
  if (!leaderboardHeadEl) {
    return;
  }
  const cells = Array.from(leaderboardHeadEl.querySelectorAll("th"));
  if (cells.length < 16) {
    return;
  }
  const perAbMode = leaderboardSplitType === "perAB";
  cells[4].textContent = perAbMode ? "H%" : "H";
  cells[5].textContent = perAbMode ? "1B%" : "1B";
  cells[6].textContent = perAbMode ? "2B%" : "2B";
  cells[7].textContent = perAbMode ? "3B%" : "3B";
  cells[8].textContent = perAbMode ? "HR%" : "HR";
  cells[9].textContent = perAbMode ? "BB%" : "BB";
  cells[10].textContent = perAbMode ? "RBI%" : "RBI";
  cells[11].textContent = perAbMode ? "R%" : "R";
}

function isPerAbPercentKey(key) {
  return ["hits", "singles", "doubles", "triples", "hr", "bb", "rbi", "runs"].includes(key);
}

function formatLeaderboardStatValue(value, key) {
  if (leaderboardSplitType === "perAB" && isPerAbPercentKey(key)) {
    const numeric = Number(value);
    return `${Number.isFinite(numeric) ? numeric.toFixed(1) : "0.0"}%`;
  }
  return value;
}

function renderStandings(filteredGames) {
  if (!standingsBodyEl) {
    return;
  }
  const standings = new Map();
  for (const game of filteredGames) {
    if (!game.teamAId || !game.teamBId) {
      continue;
    }
    const teamA = standings.get(game.teamAId) || emptyStanding(game.teamAId);
    const teamB = standings.get(game.teamBId) || emptyStanding(game.teamBId);
    const { scoreA, scoreB } = getGameTeamScores(game);
    teamA.rf += scoreA;
    teamA.ra += scoreB;
    teamB.rf += scoreB;
    teamB.ra += scoreA;
    teamA.g += 1;
    teamB.g += 1;
    if (scoreA === scoreB) {
      teamA.t += 1;
      teamB.t += 1;
    } else if (scoreA > scoreB) {
      teamA.w += 1;
      teamB.l += 1;
    } else {
      teamA.l += 1;
      teamB.w += 1;
    }
    standings.set(game.teamAId, teamA);
    standings.set(game.teamBId, teamB);
  }
  const rows = [...standings.values()].sort((a, b) => {
    const pctDiff = standingPct(b) - standingPct(a);
    if (pctDiff !== 0) {
      return pctDiff;
    }
    if (b.w !== a.w) {
      return b.w - a.w;
    }
    if (b.rf !== a.rf) {
      return b.rf - a.rf;
    }
    return getTeamNameById(a.teamId).localeCompare(getTeamNameById(b.teamId));
  });

  if (!rows.length) {
    standingsBodyEl.innerHTML = `<tr><td colspan="9" class="muted">No games in this scope.</td></tr>`;
  } else if (isStandingsPage) {
    const grouped = new Map();
    for (const row of rows) {
      const team = teams.find((entry) => entry.id === row.teamId);
      const division = normalizeDivision(team?.division);
      if (!grouped.has(division)) {
        grouped.set(division, []);
      }
      grouped.get(division).push(row);
    }
    const orderedDivisions = [...grouped.keys()].sort((a, b) => {
      if (a === "Unassigned" && b !== "Unassigned") {
        return 1;
      }
      if (b === "Unassigned" && a !== "Unassigned") {
        return -1;
      }
      return a.localeCompare(b);
    });

    standingsBodyEl.innerHTML = orderedDivisions
      .map((division) => {
        const divisionRows = grouped.get(division);
        const sectionRows = divisionRows
          .map(
            (row, index) => `<tr>
              <td>${index + 1}</td>
              <td><a class="player-link" href="team.html?teamId=${encodeURIComponent(row.teamId)}">${escapeHtml(
                getTeamNameById(row.teamId) || "-"
              )}</a></td>
              <td>${row.g}</td>
              <td>${row.w}</td>
              <td>${row.l}</td>
              <td>${row.t}</td>
              <td>${ratePct(standingPct(row))}</td>
              <td>${row.rf}</td>
              <td>${row.ra}</td>
            </tr>`
          )
          .join("");
        return `<tr class="section-header-row"><td colspan="9"><strong>${escapeHtml(
          division
        )} Division</strong></td></tr>${sectionRows}`;
      })
      .join("");
  } else {
    standingsBodyEl.innerHTML = rows
      .map(
        (row, index) => `<tr>
          <td>${index + 1}</td>
          <td><a class="player-link" href="team.html?teamId=${encodeURIComponent(row.teamId)}">${escapeHtml(
            getTeamNameById(row.teamId) || "-"
          )}</a></td>
          <td>${row.g}</td>
          <td>${row.w}</td>
          <td>${row.l}</td>
          <td>${row.t}</td>
          <td>${ratePct(standingPct(row))}</td>
          <td>${row.rf}</td>
          <td>${row.ra}</td>
        </tr>`
      )
      .join("");
  }

  if (standingsNoteEl) {
    standingsNoteEl.textContent = `${scope === "all-time" ? "All Time" : `Season ${activeSeason}`}${
      isStandingsPage ? " • Grouped By Division" : ""
    }`;
  }
}

function renderPublicPlayerLogLineRow(line) {
  const hits = line.singles + line.doubles + line.triples + line.hr;
  const totalBases = line.singles + line.doubles * 2 + line.triples * 3 + line.hr * 4;
  const avg = rate(hits, line.ab);
  const obp = rate(hits + line.bb, line.ab + line.bb + line.sf);
  const slg = rate(totalBases, line.ab);
  const ops = addRates(obp, slg);
  return `<tr>
    <td>${shortDate(line.date)}</td>
    <td>${escapeHtml(line.teamName)}</td>
    <td>${escapeHtml(line.fieldName)}</td>
    <td>${escapeHtml(line.matchup)}</td>
    <td>${line.ab}</td>
    <td>${hits}</td>
    <td>${line.singles}</td>
    <td>${line.doubles}</td>
    <td>${line.triples}</td>
    <td>${line.hr}</td>
    <td>${line.bb}</td>
    <td>${line.rbi}</td>
    <td>${line.runs}</td>
    <td>${avg}</td>
    <td>${ops}</td>
  </tr>`;
}

function renderPublicPlayerSeasonLogRows(logs) {
  const sorted = [...logs].sort((a, b) => b.date.localeCompare(a.date));
  if (!sorted.length) {
    return `<tr><td colspan="15" class="muted">No games in this season.</td></tr>`;
  }
  return sorted.map((line) => renderPublicPlayerLogLineRow(line)).join("");
}

function renderPublicPlayerAllTimeLogRows(logs) {
  if (!logs.length) {
    return `<tr><td colspan="15" class="muted">No games across all time.</td></tr>`;
  }
  const bySeason = new Map();
  for (const line of logs) {
    if (!bySeason.has(line.season)) {
      bySeason.set(line.season, []);
    }
    bySeason.get(line.season).push(line);
  }
  const seasonYears = [...bySeason.keys()].sort((a, b) => b - a);
  return seasonYears
    .map((season) => {
      const seasonLines = bySeason.get(season).sort((a, b) => b.date.localeCompare(a.date));
      const totals = totalsFromLines(seasonLines);
      const hits = totals.singles + totals.doubles + totals.triples + totals.hr;
      const totalBases = totals.singles + totals.doubles * 2 + totals.triples * 3 + totals.hr * 4;
      const obp = rate(hits + totals.bb, totals.ab + totals.bb + totals.sf);
      const slg = rate(totalBases, totals.ab);
      const seasonRows = seasonLines.map((line) => renderPublicPlayerLogLineRow(line)).join("");
      const totalRow = `<tr class="section-total-row">
        <td><strong>${season} Totals</strong></td>
        <td>-</td>
        <td>-</td>
        <td>-</td>
        <td>${totals.ab}</td>
        <td>${hits}</td>
        <td>${totals.singles}</td>
        <td>${totals.doubles}</td>
        <td>${totals.triples}</td>
        <td>${totals.hr}</td>
        <td>${totals.bb}</td>
        <td>${totals.rbi}</td>
        <td>${totals.runs}</td>
        <td>${rate(hits, totals.ab)}</td>
        <td>${addRates(obp, slg)}</td>
      </tr>`;
      return `<tr class="section-header-row"><td colspan="15"><strong>${season}</strong></td></tr>${seasonRows}${totalRow}`;
    })
    .join("");
}

function renderGamesLog() {
  if (!gamesLogBodyEl) {
    return;
  }
  if (!games.length) {
    gamesLogBodyEl.innerHTML = `<tr><td colspan="7" class="muted">No games saved yet.</td></tr>`;
    return;
  }

  const rows = [...games]
    .filter((game) => (scope === "season" ? game.season === activeSeason : true))
    .sort((a, b) => b.date.localeCompare(a.date));

  gamesLogBodyEl.innerHTML = rows
    .map((game) => {
      const teamA = getTeamNameById(game.teamAId) || "Home";
      const teamB = getTeamNameById(game.teamBId) || "Away";
      const { scoreA, scoreB } = getGameTeamScores(game);
      const field = getFieldByName(game.fieldName);
      const fieldCell = field
        ? `<a class="player-link" href="field-profile.html?fieldId=${encodeURIComponent(field.id)}">${escapeHtml(
            field.name
          )}</a>`
        : escapeHtml(game.fieldName);
      const actionsCell = canUseAdminActions() && !isAdminStatsPage
        ? `<button type="button" data-action="edit-game" data-game-id="${escapeAttr(
            game.id
          )}">Edit</button>
            <button type="button" class="remove-entity" data-action="delete-game" data-game-id="${escapeAttr(
              game.id
            )}">Delete</button>`
        : `<span class="muted">View Only</span>`;

      return `
        <tr>
          <td>${shortDate(game.date)}</td>
          <td>${escapeHtml(`${teamA} vs ${teamB}`)}</td>
          <td>${scoreA}-${scoreB}</td>
          <td>${fieldCell}</td>
          <td>${game.players.length}</td>
          <td>${actionsCell}</td>
        </tr>
      `;
    })
    .join("");
}

function renderResultsLog() {
  if (!resultsLogBodyEl) {
    return;
  }

  const rows = [...games]
    .filter((game) => (scope === "season" ? game.season === activeSeason : true))
    .sort((a, b) => b.date.localeCompare(a.date));

  if (resultsNoteEl) {
    resultsNoteEl.textContent = `${scope === "all-time" ? "All Time" : `Season ${activeSeason}`} • ${rows.length} game${
      rows.length === 1 ? "" : "s"
    }`;
  }

  if (!rows.length) {
    selectedResultsGameId = "";
    resultsLogBodyEl.innerHTML = `<tr><td colspan="8" class="muted">No games found for this selection.</td></tr>`;
    return;
  }
  if (selectedResultsGameId && !rows.some((game) => game.id === selectedResultsGameId)) {
    selectedResultsGameId = "";
  }

  resultsLogBodyEl.innerHTML = rows
    .map((game) => {
      const teamA = getTeamNameById(game.teamAId) || "Home";
      const teamB = getTeamNameById(game.teamBId) || "Away";
      const { scoreA, scoreB } = getGameTeamScores(game);
      const isOpen = selectedResultsGameId === game.id;
      const teamALink = `<a class="player-link" href="team.html?teamId=${encodeURIComponent(
        game.teamAId
      )}&teamSeason=${encodeURIComponent(game.season)}">${escapeHtml(teamA)}</a>`;
      const teamBLink = `<a class="player-link" href="team.html?teamId=${encodeURIComponent(
        game.teamBId
      )}&teamSeason=${encodeURIComponent(game.season)}">${escapeHtml(teamB)}</a>`;
      const coachAId = teams.find((team) => team.id === game.teamAId && team.year === game.season)?.coachId || "";
      const coachBId = teams.find((team) => team.id === game.teamBId && team.year === game.season)?.coachId || "";
      const coachALink = coachAId
        ? `<a class="player-link" href="index.html#coach/${encodeURIComponent(coachAId)}">${escapeHtml(
            getCoachNameById(coachAId) || "Coach"
          )}</a>`
        : "Unassigned";
      const coachBLink = coachBId
        ? `<a class="player-link" href="index.html#coach/${encodeURIComponent(coachBId)}">${escapeHtml(
            getCoachNameById(coachBId) || "Coach"
          )}</a>`
        : "Unassigned";
      const topA = getTopPlayerLineForGameTeam(game, game.teamAId);
      const topB = getTopPlayerLineForGameTeam(game, game.teamBId);
      const topALink = topA?.playerId
        ? `<a class="player-link" href="index.html#player/${encodeURIComponent(topA.playerId)}">${escapeHtml(
            getPlayerFullName(getPlayerById(topA.playerId) || { firstName: "Unknown", lastName: "" })
          )}</a>`
        : "-";
      const topBLink = topB?.playerId
        ? `<a class="player-link" href="index.html#player/${encodeURIComponent(topB.playerId)}">${escapeHtml(
            getPlayerFullName(getPlayerById(topB.playerId) || { firstName: "Unknown", lastName: "" })
          )}</a>`
        : "-";
      const seasonStandings = getSeasonStandingsRows(game.season);
      const teamARank = seasonStandings.find((row) => row.teamId === game.teamAId)?.rank || "-";
      const teamBRank = seasonStandings.find((row) => row.teamId === game.teamBId)?.rank || "-";
      const standingTextA = teamARank === "-" ? "-" : `#${teamARank}`;
      const standingTextB = teamBRank === "-" ? "-" : `#${teamBRank}`;
      const standingsCell = `${teamALink} ${escapeHtml(standingTextA)} • ${teamBLink} ${escapeHtml(standingTextB)}`;
      const field = getFieldByName(game.fieldName);
      const fieldCell = field
        ? `<a class="player-link" href="field-profile.html?fieldId=${encodeURIComponent(field.id)}">${escapeHtml(
            field.name
          )}</a>`
        : escapeHtml(game.fieldName || "-");
      const seasonCell = `<a class="player-link" href="results.html?season=${encodeURIComponent(game.season)}">${escapeHtml(
        game.season
      )}</a>`;
      const summaryRow = `<tr data-game-id="${escapeAttr(game.id)}" class="${isOpen ? "highlight-row" : ""}">
        <td>${shortDate(game.date)}</td>
        <td>${seasonCell}</td>
        <td>${teamALink}<br /><small>${coachALink}</small></td>
        <td>${teamBLink}<br /><small>${coachBLink}</small></td>
        <td>${scoreA}-${scoreB}</td>
        <td>${fieldCell}</td>
        <td>${topALink} / ${topBLink}</td>
        <td>${standingsCell}</td>
      </tr>`;
      if (!isOpen) {
        return summaryRow;
      }
      return `${summaryRow}<tr class="results-detail-row">
        <td colspan="8">
          ${renderResultsGameDetail(game)}
        </td>
      </tr>`;
    })
    .join("");
}

function handleResultsLogActions(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }
  if (target.closest("a")) {
    return;
  }
  const closeButton = target.closest('button[data-action="close-results-game"]');
  if (closeButton) {
    selectedResultsGameId = "";
    renderResultsLog();
    return;
  }
  const row = target.closest("tr[data-game-id]");
  const gameId = row?.getAttribute("data-game-id") || "";
  if (!gameId) {
    return;
  }
  selectedResultsGameId = selectedResultsGameId === gameId ? "" : gameId;
  renderResultsLog();
}

function renderResultsGameDetail(game) {
  const teamAName = getTeamNameById(game.teamAId) || "Home";
  const teamBName = getTeamNameById(game.teamBId) || "Away";
  const teamAHtml = renderResultsTeamDetailTable(game, game.teamAId, teamAName);
  const teamBHtml = renderResultsTeamDetailTable(game, game.teamBId, teamBName);
  return `<div class="public-selection-detail">
    <div class="panel-header">
      <h4>Game Detail: ${escapeHtml(teamAName)} vs ${escapeHtml(teamBName)}</h4>
      <button type="button" data-action="close-results-game">Hide Details</button>
    </div>
    <div class="directory-grid">
      <article>
        ${teamAHtml}
      </article>
      <article>
        ${teamBHtml}
      </article>
    </div>
  </div>`;
}

function renderResultsTeamDetailTable(game, teamId, teamName) {
  const seasonRosterAssignments = playerAssignments
    .filter((entry) => entry.season === game.season && entry.teamId === teamId)
    .sort((a, b) => {
      if (a.round !== b.round) {
        return a.round - b.round;
      }
      if (a.pickInRound !== b.pickInRound) {
        return a.pickInRound - b.pickInRound;
      }
      return (getPlayerFullName(getPlayerById(a.playerId) || { firstName: "", lastName: "" }) || "").localeCompare(
        getPlayerFullName(getPlayerById(b.playerId) || { firstName: "", lastName: "" }) || ""
      );
    });
  const gamePlayerIds = new Set((game.players || []).filter((line) => line.teamId === teamId).map((line) => line.playerId));
  const missedAssignments = seasonRosterAssignments.filter((entry) => !gamePlayerIds.has(entry.playerId));
  const missedMarkup = missedAssignments.length
    ? `<ul>${missedAssignments
        .map((entry) => {
          const player = getPlayerById(entry.playerId);
          const playerLabel = player
            ? `<a class="player-link" href="index.html#player/${encodeURIComponent(entry.playerId)}">${escapeHtml(
                getPlayerFullName(player)
              )}</a>`
            : "Unknown Player";
          return `<li>${playerLabel} (${escapeHtml(`R${entry.round}`)})</li>`;
        })
        .join("")}</ul>`
    : `<p class="muted">None</p>`;

  const lines = [...(game.players || [])]
    .filter((line) => line.teamId === teamId)
    .sort((a, b) => Number(a.lineupOrder || 99) - Number(b.lineupOrder || 99));

  if (!lines.length) {
    return `<h4>${escapeHtml(teamName)}</h4>
      <p class="muted">No player lines logged.</p>
      <h4>Missed This Game</h4>
      ${missedMarkup}`;
  }

  const rows = lines
    .map((line) => {
      const hits = line.singles + line.doubles + line.triples + line.hr;
      const player = getPlayerById(line.playerId);
      const playerName = player ? getPlayerFullName(player) : "Unknown";
      const playerCell = line.playerId
        ? `<a class="player-link" href="index.html#player/${encodeURIComponent(line.playerId)}">${escapeHtml(
            playerName
          )}</a>`
        : escapeHtml(playerName);
      return `<tr>
        <td>${line.lineupOrder || "-"}</td>
        <td>${playerCell}</td>
        <td>${line.ab}</td>
        <td>${hits}</td>
        <td>${line.singles}</td>
        <td>${line.doubles}</td>
        <td>${line.triples}</td>
        <td>${line.hr}</td>
        <td>${line.bb}</td>
        <td>${line.rbi}</td>
        <td>${line.runs}</td>
      </tr>`;
    })
    .join("");

  const totals = totalsFromLines(lines);
  const totalHits = totals.singles + totals.doubles + totals.triples + totals.hr;

  return `<h4>${escapeHtml(teamName)}</h4>
    <div class="leaderboard-table-wrap">
      <table class="leaderboard-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Player</th>
            <th>AB</th>
            <th>H</th>
            <th>1B</th>
            <th>2B</th>
            <th>3B</th>
            <th>HR</th>
            <th>BB</th>
            <th>RBI</th>
            <th>R</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
          <tr class="section-total-row">
            <td>-</td>
            <td><strong>Totals</strong></td>
            <td>${totals.ab}</td>
            <td>${totalHits}</td>
            <td>${totals.singles}</td>
            <td>${totals.doubles}</td>
            <td>${totals.triples}</td>
            <td>${totals.hr}</td>
            <td>${totals.bb}</td>
            <td>${totals.rbi}</td>
            <td>${totals.runs}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <h4>Missed This Game</h4>
    ${missedMarkup}`;
}

function getTopPlayerLineForGameTeam(game, teamId) {
  if (!game || !teamId || !Array.isArray(game.players)) {
    return null;
  }
  const teamLines = game.players.filter((line) => line.teamId === teamId && line.playerId);
  if (!teamLines.length) {
    return null;
  }
  return [...teamLines].sort((a, b) => {
    const aHits = a.singles + a.doubles + a.triples + a.hr;
    const bHits = b.singles + b.doubles + b.triples + b.hr;
    const aBases = a.singles + a.doubles * 2 + a.triples * 3 + a.hr * 4;
    const bBases = b.singles + b.doubles * 2 + b.triples * 3 + b.hr * 4;
    const aSlg = Number(rate(aBases, a.ab));
    const bSlg = Number(rate(bBases, b.ab));
    if (bSlg !== aSlg) {
      return bSlg - aSlg;
    }
    if (bBases !== aBases) {
      return bBases - aBases;
    }
    if (bHits !== aHits) {
      return bHits - aHits;
    }
    if (b.rbi !== a.rbi) {
      return b.rbi - a.rbi;
    }
    return a.lineupOrder - b.lineupOrder;
  })[0];
}

function renderPlayerPanel() {
  if (!playerPanelEl) {
    return;
  }

  const playerKey = getHashPayload("#player/");
  if (!playerKey) {
    playerPanelEl.hidden = true;
    return;
  }

  const player = players.find((entry) => entry.id === playerKey);
  if (!player) {
    playerPanelEl.hidden = true;
    return;
  }

  playerPanelEl.hidden = false;
  playerTitleEl.textContent = getPlayerFullName(player);

  const splitMode = playerSplitToggleEl?.value || "season";
  const baseGames = splitMode === "all-time" || splitMode === "splits" ? games : getFilteredGames();

  const logs = getPlayerLogs(baseGames, player.id);
  const totals = totalsFromLines(logs);
  const hits = totals.singles + totals.doubles + totals.triples + totals.hr;
  const totalBases = totals.singles + totals.doubles * 2 + totals.triples * 3 + totals.hr * 4;
  const seasonRecord = getPlayerRecord(player.id, activeSeason);
  const allTimeRecord = getPlayerRecord(player.id, null);

  const cards = [
    ["Games", logs.length],
    ["AB", totals.ab],
    ["H", hits],
    ["1B", totals.singles],
    ["2B", totals.doubles],
    ["3B", totals.triples],
    ["HR", totals.hr],
    ["RBI", totals.rbi],
    ["R", totals.runs],
    ["Season Record", `${seasonRecord.w}-${seasonRecord.l}-${seasonRecord.t}`],
    ["All-Time Record", `${allTimeRecord.w}-${allTimeRecord.l}-${allTimeRecord.t}`],
    ["AVG", rate(hits, totals.ab)],
    ["OBP", rate(hits + totals.bb, totals.ab + totals.bb + totals.sf)],
    ["SLG", rate(totalBases, totals.ab)],
    ["OPS", addRates(rate(hits + totals.bb, totals.ab + totals.bb + totals.sf), rate(totalBases, totals.ab))],
  ];

  playerSummaryCardsEl.innerHTML = cards
    .map(([label, value]) => `<article class="card"><h3>${label}</h3><p>${value}</p></article>`)
    .join("");

  const assignment = getPlayerAssignment(activeSeason, player.id);
  const teamMeta =
    assignment && assignment.teamId
      ? `<a class="player-link" href="team.html?teamId=${encodeURIComponent(assignment.teamId)}&teamSeason=${encodeURIComponent(
          activeSeason
        )}">${escapeHtml(getTeamNameById(assignment.teamId) || "Unassigned")}</a>`
      : "Unassigned";
  const baseMeta = assignment
    ? `Season ${escapeHtml(activeSeason)} • Team: ${teamMeta} • Draft: R${escapeHtml(assignment.round)} P${escapeHtml(
        assignment.pickInRound
      )} (Overall ${escapeHtml(assignment.overall)}) • Record: ${escapeHtml(`${seasonRecord.w}-${seasonRecord.l}-${seasonRecord.t}`)}`
    : `Season ${escapeHtml(activeSeason)} • No team assignment yet • Record: ${escapeHtml(
        `${seasonRecord.w}-${seasonRecord.l}-${seasonRecord.t}`
      )}`;
  const linkedCoach = player.coachId ? getCoachById(player.coachId) : null;
  playerMetaEl.innerHTML = linkedCoach
    ? `${baseMeta} • Coach: <a class="player-link" href="#coach/${encodeURIComponent(linkedCoach.id)}">${escapeHtml(
        getCoachFullName(linkedCoach)
      )}</a>${
        canUseAdminActions()
          ? ` <button type="button" data-action="unlink-player-coach" class="remove-entity">Unlink Coach</button>`
          : ""
      }`
    : baseMeta;

  if (splitMode === "splits") {
    playerSplitWrapEl.hidden = false;
    renderPlayerSeasonSplits(player.id);
  } else {
    playerSplitWrapEl.hidden = true;
  }

  playerLogBodyEl.innerHTML = logs.length
    ? logs
        .map((line) => {
          const h = line.singles + line.doubles + line.triples + line.hr;
          const tb = line.singles + line.doubles * 2 + line.triples * 3 + line.hr * 4;
          const avg = rate(h, line.ab);
          const obp = rate(h + line.bb, line.ab + line.bb + line.sf);
          const slg = rate(tb, line.ab);
          return `
          <tr>
            <td>${shortDate(line.date)}</td>
            <td>${escapeHtml(line.teamName)}</td>
            <td>${escapeHtml(line.matchup)}</td>
            <td>${escapeHtml(line.fieldName)}</td>
            <td>${line.ab}</td>
            <td>${h}</td>
            <td>${line.singles}</td>
            <td>${line.doubles}</td>
            <td>${line.triples}</td>
            <td>${line.hr}</td>
            <td>${line.bb}</td>
            <td>${line.rbi}</td>
            <td>${line.runs}</td>
            <td>${avg}</td>
            <td>${obp}</td>
            <td>${slg}</td>
            <td>${addRates(obp, slg)}</td>
          </tr>
        `;
        })
        .join("")
    : `<tr><td colspan="17" class="muted">No logs for this player in current view.</td></tr>`;

  if (coachPanelEl) {
    coachPanelEl.hidden = true;
  }
}

function renderPlayerSeasonSplits(playerId) {
  if (!playerSplitBodyEl) {
    return;
  }
  const grouped = new Map();

  for (const game of games) {
    for (const line of game.players) {
      if (line.playerId !== playerId) {
        continue;
      }
      const key = String(game.season);
      if (!grouped.has(key)) {
        const assignment = getPlayerAssignment(game.season, playerId);
        grouped.set(key, {
          season: game.season,
          teamId: line.teamId,
          draftRound: assignment?.round || 0,
          draftPickInRound: assignment?.pickInRound || 0,
          draftOverall: assignment?.overall || 0,
          games: 0,
          ab: 0,
          singles: 0,
          doubles: 0,
          triples: 0,
          hr: 0,
          bb: 0,
          sf: 0,
        });
      }
      const row = grouped.get(key);
      row.games += 1;
      row.ab += line.ab;
      row.singles += line.singles;
      row.doubles += line.doubles;
      row.triples += line.triples;
      row.hr += line.hr;
      row.bb += line.bb;
      row.sf += line.sf;
      if (!row.teamId) {
        row.teamId = line.teamId;
      }
    }
  }

  const rows = Array.from(grouped.values()).sort((a, b) => a.season - b.season);
  playerSplitBodyEl.innerHTML = rows.length
    ? rows
        .map((row) => {
          const hits = row.singles + row.doubles + row.triples + row.hr;
          const tb = row.singles + row.doubles * 2 + row.triples * 3 + row.hr * 4;
          const avg = rate(hits, row.ab);
          const obp = rate(hits + row.bb, row.ab + row.bb + row.sf);
          const slg = rate(tb, row.ab);
          const record = getPlayerRecord(playerId, row.season);
          const draftText =
            row.draftRound && row.draftPickInRound && row.draftOverall
              ? `R${row.draftRound} P${row.draftPickInRound} (${row.draftOverall})`
              : "-";
          return `<tr>
            <td>${row.season}</td>
            <td>${escapeHtml(getTeamNameById(row.teamId) || "-")}</td>
            <td>${escapeHtml(draftText)}</td>
            <td>${record.w}-${record.l}-${record.t}</td>
            <td>${row.games}</td>
            <td>${row.ab}</td>
            <td>${hits}</td>
            <td>${avg}</td>
            <td>${addRates(obp, slg)}</td>
          </tr>`;
        })
        .join("")
    : `<tr><td colspan="9" class="muted">No season splits available.</td></tr>`;
}

function renderCoachPanel() {
  if (!coachPanelEl) {
    return;
  }

  const coachId = getHashPayload("#coach/");
  if (!coachId) {
    coachPanelEl.hidden = true;
    return;
  }

  const coach = coaches.find((entry) => entry.id === coachId);
  if (!coach) {
    coachPanelEl.hidden = true;
    return;
  }

  coachPanelEl.hidden = false;
  coachTitleEl.textContent = getCoachFullName(coach);

  const coachLogs = getCoachGameLogs(coachId);
  const overall = getCoachRecord(coachId, null);
  const seasonRecord = getCoachRecord(coachId, activeSeason);
  const teamHistory = getCoachTeamHistory(coachId);
  const championships = getInferredChampionCoachIds().filter((id) => id === coachId).length;
  const overallRf = coachLogs.reduce((sum, row) => sum + row.rf, 0);
  const overallRa = coachLogs.reduce((sum, row) => sum + row.ra, 0);
  const avgRf = coachLogs.length ? (overallRf / coachLogs.length).toFixed(2) : "0.00";
  const avgRa = coachLogs.length ? (overallRa / coachLogs.length).toFixed(2) : "0.00";

  const cards = [
    [`Season ${activeSeason}`, `${seasonRecord.w}-${seasonRecord.l}-${seasonRecord.t}`],
    ["Overall", `${overall.w}-${overall.l}-${overall.t}`],
    ["Avg RF", avgRf],
    ["Avg RA", avgRa],
    ["Teams Coached", teamHistory.length],
    ["Championships", championships],
  ];

  coachSummaryCardsEl.innerHTML = cards
    .map(([label, value]) => `<article class="card"><h3>${label}</h3><p>${value}</p></article>`)
    .join("");

  const enhanced = ensureCoachPanelEnhancements();
  if (enhanced.linkSelect) {
    enhanced.linkSelect.innerHTML = `<option value="">Unlinked</option>${players
      .map(
        (player) =>
          `<option value="${escapeAttr(player.id)}"${coach.playerId === player.id ? " selected" : ""}>${escapeHtml(
            getPlayerFullName(player)
          )}</option>`
      )
      .join("")}`;
  }
  if (enhanced.linkStatus) {
    const linkedPlayer = coach.playerId ? getPlayerById(coach.playerId) : null;
    enhanced.linkStatus.innerHTML = linkedPlayer
      ? `Linked Player: <a class="player-link" href="#player/${encodeURIComponent(linkedPlayer.id)}">${escapeHtml(
          getPlayerFullName(linkedPlayer)
        )}</a>`
      : "Linked Player: None";
  }
  if (enhanced.linkControls) {
    enhanced.linkControls.hidden = !canUseAdminActions();
  }

  const seasonRows = getCoachSeasonRows(coachLogs);
  if (coachSplitWrapEl) {
    coachSplitWrapEl.hidden = false;
  }
  const seasonTable = coachSplitWrapEl?.querySelector("table");
  const seasonHead = seasonTable?.querySelector("thead tr");
  if (seasonHead) {
    seasonHead.innerHTML = "<th>Season</th><th>Record</th><th>Avg RF</th><th>Avg RA</th><th>Games</th>";
  }
  coachSeasonBodyEl.innerHTML = seasonRows.length
    ? seasonRows
        .map(
          (row) => `<tr>
            <td>${row.season}</td>
            <td>${row.w}-${row.l}-${row.t}</td>
            <td>${row.avgRf}</td>
            <td>${row.avgRa}</td>
            <td>${row.g}</td>
          </tr>`
        )
        .join("")
    : `<tr><td colspan="5" class="muted">No coach season stats yet.</td></tr>`;

  if (enhanced.gameLogBody) {
    enhanced.gameLogBody.innerHTML = coachLogs.length
      ? coachLogs
          .sort((a, b) => b.date.localeCompare(a.date))
          .map(
            (row) => `<tr>
              <td>${shortDate(row.date)}</td>
              <td>${row.season}</td>
              <td>${escapeHtml(row.teamName)}</td>
              <td>${escapeHtml(row.matchup)}</td>
              <td>${row.result}</td>
              <td>${row.rf}-${row.ra}</td>
              <td>${escapeHtml(row.fieldName)}</td>
            </tr>`
          )
          .join("")
      : `<tr><td colspan="7" class="muted">No coach game logs yet.</td></tr>`;
  }

  if (playerPanelEl) {
    playerPanelEl.hidden = true;
  }
}

function renderOnboarding() {
  if (!onboardingSeasonSelectEl) {
    return;
  }

  const season = onboardingSeason;
  const seasonTeams = getTeamsForSeason(season);

  if (seasonYearsDatalistEl) {
    const knownYears = [...new Set(seasons.map((entry) => entry.year).concat([CURRENT_YEAR, CURRENT_YEAR + 1]))]
      .sort((a, b) => a - b);
    seasonYearsDatalistEl.innerHTML = knownYears
      .map((year) => `<option value="${escapeAttr(year)}"></option>`)
      .join("");
  }

  if (teamCoachBodyEl) {
    teamCoachBodyEl.innerHTML = seasonTeams
      .map((team) => {
        const options = renderCoachOptions(team.coachId);
        return `<tr><td>${escapeHtml(team.name)}</td><td><select data-team-id="${escapeAttr(
          team.id
        )}">${options}</select></td></tr>`;
      })
      .join("") || `<tr><td colspan="2" class="muted">No teams added for ${season}.</td></tr>`;
  }

  if (onboardingTeamsBodyEl) {
    onboardingTeamsBodyEl.innerHTML = seasonTeams.length
      ? seasonTeams
          .map((team) => {
            const divisionOptions = TEAM_DIVISION_OPTIONS.map(
              (division) =>
                `<option value="${escapeAttr(division)}"${(team.division || "Unassigned") === division ? " selected" : ""}>${escapeHtml(
                  division
                )}</option>`
            ).join("");
            return `<tr data-team-id="${escapeAttr(team.id)}">
              <td><input data-field="onboarding-team-name" type="text" value="${escapeAttr(team.name)}" /></td>
              <td><input data-field="onboarding-team-draft" type="number" min="1" step="1" value="${escapeAttr(
                team.draftPosition || ""
              )}" /></td>
              <td><select data-field="onboarding-team-division">${divisionOptions}</select></td>
              <td>${escapeHtml(team.coachId ? getCoachNameById(team.coachId) || "Unassigned" : "Unassigned")}</td>
              <td>
                <button type="button" data-action="save-onboarding-team">Save</button>
                <button type="button" class="remove-entity" data-action="delete-onboarding-team">Delete</button>
              </td>
            </tr>`;
          })
          .join("")
      : `<tr><td colspan="5" class="muted">No teams yet for ${season}. Add one above.</td></tr>`;
  }

  renderDraftBoard();
}

function renderDraftBoard() {
  if (!draftBoardBodyEl || !draftRoundSelectEl) {
    return;
  }
  const draftTable = draftBoardBodyEl.closest("table");
  if (draftTable) {
    draftTable.classList.add("draft-board-table");
  }
  draftRoundSelectEl.innerHTML = Array.from({ length: MAX_DRAFT_ROUNDS }, (_, idx) => idx + 1)
    .map((round) => `<option value="${round}">Round ${round}</option>`)
    .join("");
  if (onboardingRound < 1 || onboardingRound > MAX_DRAFT_ROUNDS) {
    onboardingRound = 1;
  }
  draftRoundSelectEl.value = String(onboardingRound);

  const teamOrder = getTeamsByDraftOrder(onboardingRound, onboardingSeason);
  const assignmentsByTeam = new Map(
    playerAssignments
      .filter((entry) => entry.season === onboardingSeason && entry.round === onboardingRound)
      .map((entry) => [entry.teamId, entry])
  );
  const rows = teamOrder.map((slot, index) =>
    createDraftBoardRow(
      onboardingRound,
      slot.team,
      assignmentsByTeam.get(slot.team.id)?.pickInRound || slot.pickInRound || index + 1,
      assignmentsByTeam.get(slot.team.id)
    )
  );
  draftBoardBodyEl.innerHTML = rows.join("");
  updateDraftOverallValues();
}

function createDraftBoardRow(round, team, pickInRound, assignment = null) {
  const player = assignment ? getPlayerById(assignment.playerId) : null;
  const overall = calculateOverall(round, pickInRound);
  return `
    <tr>
      <td>
        ${escapeHtml(team.name)}
        <input data-field="team-id" type="hidden" value="${escapeAttr(team.id)}" />
      </td>
      <td><input data-field="pick-in-round" type="number" min="1" step="1" value="${pickInRound}" /></td>
      <td class="draft-player-cell">
        <div class="player-search-wrap">
          <input class="player-pick" data-field="player-search" list="players-datalist" value="${escapeAttr(
            player ? getPlayerFullName(player) : ""
          )}" placeholder="Start typing player..." autocomplete="off" />
          <div class="player-suggestions" data-field="draft-player-suggestions" hidden></div>
        </div>
        <input data-field="player-id" type="hidden" value="${escapeAttr(assignment?.playerId || "")}" />
      </td>
      <td><input data-field="overall" type="number" readonly value="${overall}" /></td>
      <td><button type="button" class="remove-entity" data-action="clear-draft-row">Clear</button></td>
    </tr>
  `;
}

function updateDraftOverallValues() {
  if (!draftBoardBodyEl || !draftRoundSelectEl) {
    return;
  }
  const round = Math.max(1, Number(draftRoundSelectEl.value) || onboardingRound || 1);
  for (const row of draftBoardBodyEl.querySelectorAll("tr")) {
    const pickInput = row.querySelector('[data-field="pick-in-round"]');
    const overallInput = row.querySelector('[data-field="overall"]');
    if (!(pickInput instanceof HTMLInputElement) || !(overallInput instanceof HTMLInputElement)) {
      continue;
    }
    const pick = Math.max(1, Number(pickInput.value) || 1);
    overallInput.value = String(calculateOverall(round, pick));
  }
}

function calculateOverall(round, pickInRound) {
  return (Math.max(1, round) - 1) * PICKS_PER_ROUND + Math.max(1, pickInRound);
}

function getTeamsByDraftOrder(round = 1, seasonYear = onboardingSeason) {
  const ordered = getTeamsForSeason(seasonYear)
    .sort((a, b) => {
      const aPos = parseDraftPosition(a.draftPosition);
      const bPos = parseDraftPosition(b.draftPosition);
      if (aPos !== bPos) {
        return aPos - bPos;
      }
      return a.name.localeCompare(b.name);
    })
    .map((team, index) => ({
      team,
      pickInRound: Number.isFinite(parseDraftPosition(team.draftPosition)) ? parseDraftPosition(team.draftPosition) : index + 1,
    }));
  const isSnakeReverseRound = Math.max(1, Number(round) || 1) % 2 === 0;
  const slots = isSnakeReverseRound ? ordered.reverse() : ordered;
  return slots.map((slot, index) => ({ team: slot.team, pickInRound: index + 1 }));
}

function parseDraftPosition(value) {
  const parsed = Number.parseInt(String(value || "").trim(), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : Number.POSITIVE_INFINITY;
}

function handleTeamListActions(event) {
  if (!canUseAdminActions()) {
    return;
  }
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const item = target.closest("[data-team-id]");
  const teamId = item?.getAttribute("data-team-id") || "";
  if (!teamId) {
    return;
  }

  if (target.dataset.action === "edit-team") {
    editingTeamId = teamId;
    renderTeamsList();
    return;
  }
  if (target.dataset.action === "cancel-team") {
    editingTeamId = "";
    renderTeamsList();
    return;
  }
  if (target.dataset.action === "save-team") {
    const nameInput = item.querySelector('[data-field="team-name"]');
    const draftInput = item.querySelector('[data-field="team-draft"]');
    const yearInput = item.querySelector('[data-field="team-year"]');
    const divisionInput = item.querySelector('[data-field="team-division"]');
    const coachInput = item.querySelector('[data-field="team-coach"]');
    if (
      !(nameInput instanceof HTMLInputElement) ||
      !(draftInput instanceof HTMLInputElement) ||
      !(yearInput instanceof HTMLInputElement) ||
      !(divisionInput instanceof HTMLSelectElement) ||
      !(coachInput instanceof HTMLSelectElement)
    ) {
      return;
    }

    const nextName = nameInput.value.toString().trim();
    const nextDraft = draftInput.value.toString().trim();
    const nextYear = Number(yearInput.value);
    const nextDivision = normalizeDivision(divisionInput.value.toString().trim());
    const nextCoachId = coachInput.value.toString().trim();
    if (!nextName) {
      teamFormErrorEl.textContent = "Team name cannot be blank.";
      return;
    }
    if (!Number.isInteger(nextYear) || nextYear < 2020 || nextYear > 2100) {
      teamFormErrorEl.textContent = "Team year must be valid.";
      return;
    }
    if (
      teams.some(
        (team) => team.id !== teamId && team.name.toLowerCase() === nextName.toLowerCase() && team.year === nextYear
      )
    ) {
      teamFormErrorEl.textContent = "Another team already has this name for that year.";
      return;
    }

    const original = teams.find((team) => team.id === teamId);
    teams = teams.map((team) =>
      team.id === teamId
        ? { ...team, name: nextName, draftPosition: nextDraft, year: nextYear, division: nextDivision, coachId: nextCoachId }
        : team
    );
    teams.sort((a, b) => (a.year - b.year) || a.name.localeCompare(b.name));
    editingTeamId = "";
    teamFormErrorEl.textContent = "";
    recordAction(
      "Team updated",
      `${original?.name || "Unknown"} -> ${nextName} (${nextYear})${
        nextDraft ? ` (Draft Position ${nextDraft})` : ""
      } • Division: ${nextDivision} • Coach: ${nextCoachId ? getCoachNameById(nextCoachId) || "Unassigned" : "Unassigned"}`
    );
    saveAll("team");
    renderTeamOptions();
    refreshTeamTitles();
    renderTeamsList();
    renderOnboarding();
    render();
    return;
  }
  if (target.dataset.action === "delete-team") {
    const used = games.some((game) => game.teamAId === teamId || game.teamBId === teamId);
    if (used) {
      teamFormErrorEl.textContent = "Cannot delete a team used in games.";
      return;
    }
    const assigned = playerAssignments.some((entry) => entry.teamId === teamId);
    if (assigned) {
      teamFormErrorEl.textContent = "Remove player assignments before deleting this team.";
      return;
    }

    const ok = window.confirm("Delete this team?");
    if (!ok) {
      return;
    }
    const deletedTeam = teams.find((team) => team.id === teamId);
    teams = teams.filter((team) => team.id !== teamId);
    seasonTeamCoaches = seasonTeamCoaches.filter((entry) => entry.teamId !== teamId);
    editingTeamId = "";
    recordAction("Team deleted", deletedTeam?.name || teamId);
    saveAll("team");
    renderTeamOptions();
    refreshTeamTitles();
    renderTeamsList();
    renderOnboarding();
    render();
  }
}

function handlePlayerListActions(event) {
  if (!canUseAdminActions()) {
    return;
  }
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const item = target.closest("[data-player-id]");
  const playerId = item?.getAttribute("data-player-id") || "";
  if (!playerId) {
    return;
  }

  if (target.dataset.action === "edit-player") {
    editingPlayerId = playerId;
    renderPlayersList();
    return;
  }
  if (target.dataset.action === "view-linked-coach") {
    const coachId = players.find((entry) => entry.id === playerId)?.coachId || "";
    if (coachId) {
      location.hash = `#coach/${encodeURIComponent(coachId)}`;
    }
    return;
  }
  if (target.dataset.action === "make-player-coach") {
    const player = players.find((entry) => entry.id === playerId);
    if (!player) {
      return;
    }
    let coach = coaches.find((entry) => entry.playerId === playerId) || null;
    if (!coach) {
      coach = {
        id: crypto.randomUUID(),
        firstName: player.firstName,
        lastName: player.lastName,
        playerId,
      };
      coaches.push(coach);
      coaches.sort(sortPeopleByName);
    }
    linkPlayerCoach(playerId, coach.id);
    playerFormErrorEl.textContent = "";
    recordAction("Coach created from player", `${getPlayerFullName(player)} linked as coach`);
    saveAll("coach");
    renderPlayersList();
    renderCoachesList();
    renderOnboarding();
    render();
    return;
  }
  if (target.dataset.action === "cancel-player") {
    editingPlayerId = "";
    renderPlayersList();
    return;
  }
  if (target.dataset.action === "save-player") {
    const firstInput = item.querySelector('[data-field="first-name"]');
    const lastInput = item.querySelector('[data-field="last-name"]');
    if (!(firstInput instanceof HTMLInputElement) || !(lastInput instanceof HTMLInputElement)) {
      return;
    }

    const firstName = firstInput.value.toString().trim();
    const lastName = lastInput.value.toString().trim();
    if (!firstName || !lastName) {
      playerFormErrorEl.textContent = "First and last name are required.";
      return;
    }

    const original = players.find((entry) => entry.id === playerId);
    players = players.map((entry) => (entry.id === playerId ? { ...entry, firstName, lastName } : entry));
    players.sort(sortPeopleByName);
    editingPlayerId = "";
    playerFormErrorEl.textContent = "";
    recordAction(
      "Player updated",
      `${original ? getPlayerFullName(original) : "Unknown"} -> ${firstName} ${lastName}`
    );
    saveAll("player");
    renderPlayersList();
    refreshAllPlayerDropdowns();
    renderOnboarding();
    render();
    return;
  }
  if (target.dataset.action === "delete-player") {
    const used = games.some((game) => game.players.some((line) => line.playerId === playerId));
    if (used) {
      playerFormErrorEl.textContent = "Cannot delete a player used in games.";
      return;
    }

    const ok = window.confirm("Delete this player?");
    if (!ok) {
      return;
    }
    const deletedPlayer = players.find((entry) => entry.id === playerId);
    unlinkPlayerCoachByPlayer(playerId);
    players = players.filter((entry) => entry.id !== playerId);
    playerAssignments = playerAssignments.filter((entry) => entry.playerId !== playerId);
    editingPlayerId = "";
    recordAction("Player deleted", deletedPlayer ? getPlayerFullName(deletedPlayer) : playerId);
    saveAll("player");
    renderPlayersList();
    renderCoachesList();
    refreshAllPlayerDropdowns();
    renderOnboarding();
    render();
  }
}

function handleCoachListActions(event) {
  if (!canUseAdminActions()) {
    return;
  }
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const item = target.closest("[data-coach-id]");
  const coachId = item?.getAttribute("data-coach-id") || "";
  if (!coachId) {
    return;
  }

  if (target.dataset.action === "edit-coach") {
    editingCoachId = coachId;
    renderCoachesList();
    return;
  }
  if (target.dataset.action === "unlink-coach-team") {
    const teamId = target.dataset.teamId || "";
    if (!teamId) {
      return;
    }
    const team = teams.find((entry) => entry.id === teamId) || null;
    if (!team || team.coachId !== coachId) {
      return;
    }
    teams = teams.map((entry) => (entry.id === teamId ? { ...entry, coachId: "" } : entry));
    recordAction("Coach/team link removed", `${getCoachFullName(coaches.find((c) => c.id === coachId) || { firstName: "", lastName: "" })} unlinked from ${team.name} (${team.year})`, team.year);
    saveAll("coach team link");
    renderTeamOptions();
    renderTeamsList();
    renderCoachesList();
    renderOnboarding();
    render();
    return;
  }
  if (target.dataset.action === "select-coach-team") {
    const selectedTeamId = target.dataset.teamId || "";
    const selectedTeam = teams.find((team) => team.id === selectedTeamId) || null;
    if (!selectedTeam) {
      return;
    }
    const teamSearchInput = item.querySelector('[data-field="team-search"]');
    const teamIdInput = item.querySelector('[data-field="team-id"]');
    if (!(teamSearchInput instanceof HTMLInputElement) || !(teamIdInput instanceof HTMLInputElement)) {
      return;
    }
    teamSearchInput.value = formatTeamSearchLabel(selectedTeam);
    teamIdInput.value = selectedTeam.id;
    clearCoachTeamSuggestions(item);
    return;
  }
  if (target.dataset.action === "create-linked-player") {
    const coach = coaches.find((entry) => entry.id === coachId);
    if (!coach) {
      return;
    }
    let player =
      players.find(
        (entry) =>
          entry.firstName.toLowerCase() === coach.firstName.toLowerCase() &&
          entry.lastName.toLowerCase() === coach.lastName.toLowerCase()
      ) || null;
    if (!player) {
      player = { id: crypto.randomUUID(), firstName: coach.firstName, lastName: coach.lastName, coachId: "" };
      players.push(player);
      players.sort(sortPeopleByName);
    }
    linkPlayerCoach(player.id, coachId);
    recordAction("Player created from coach", `${getCoachFullName(coach)} linked to ${getPlayerFullName(player)}`);
    saveAll("player");
    renderPlayersList();
    renderCoachesList();
    refreshAllPlayerDropdowns();
    renderOnboarding();
    render();
    return;
  }
  if (target.dataset.action === "view-linked-player") {
    const playerId = coaches.find((entry) => entry.id === coachId)?.playerId || "";
    if (playerId) {
      location.hash = `#player/${encodeURIComponent(playerId)}`;
    }
    return;
  }
  if (target.dataset.action === "cancel-coach") {
    editingCoachId = "";
    renderCoachesList();
    return;
  }
  if (target.dataset.action === "save-coach") {
    const firstInput = item.querySelector('[data-field="first-name"]');
    const lastInput = item.querySelector('[data-field="last-name"]');
    const linkedPlayerSelect = item.querySelector('[data-field="linked-player-id"]');
    const teamSearchInput = item.querySelector('[data-field="team-search"]');
    const teamIdInput = item.querySelector('[data-field="team-id"]');
    if (
      !(firstInput instanceof HTMLInputElement) ||
      !(lastInput instanceof HTMLInputElement) ||
      !(linkedPlayerSelect instanceof HTMLSelectElement) ||
      !(teamSearchInput instanceof HTMLInputElement) ||
      !(teamIdInput instanceof HTMLInputElement)
    ) {
      return;
    }
    const firstName = firstInput.value.toString().trim();
    const lastName = lastInput.value.toString().trim();
    const linkedPlayerId = linkedPlayerSelect.value ? String(linkedPlayerSelect.value) : "";
    const teamFromTyped = findTeamFromSearchValue(teamSearchInput.value.toString().trim());
    const selectedTeamId = teamFromTyped?.id || (teamIdInput.value ? String(teamIdInput.value) : "");
    if (!firstName || !lastName) {
      coachFormErrorEl.textContent = "First and last name are required.";
      return;
    }
    if (teamSearchInput.value.toString().trim() && !selectedTeamId) {
      coachFormErrorEl.textContent = "Pick a valid team from search suggestions.";
      return;
    }

    const original = coaches.find((entry) => entry.id === coachId);
    coaches = coaches.map((entry) => (entry.id === coachId ? { ...entry, firstName, lastName } : entry));
    coaches.sort(sortPeopleByName);
    editingCoachId = "";
    coachFormErrorEl.textContent = "";
    recordAction(
      "Coach updated",
      `${original ? getCoachFullName(original) : "Unknown"} -> ${firstName} ${lastName}`
    );
    if (linkedPlayerId) {
      linkPlayerCoach(linkedPlayerId, coachId);
    } else {
      unlinkPlayerCoachByCoach(coachId);
    }
    if (selectedTeamId) {
      teams = teams.map((team) => (team.id === selectedTeamId ? { ...team, coachId } : team));
    }
    saveAll("coach");
    renderPlayersList();
    renderTeamOptions();
    renderTeamsList();
    renderCoachesList();
    renderOnboarding();
    render();
    return;
  }
  if (target.dataset.action === "delete-coach") {
    const used = teams.some((team) => team.coachId === coachId);
    if (used) {
      coachFormErrorEl.textContent = "Unassign this coach from teams before deleting.";
      return;
    }
    const ok = window.confirm("Delete this coach?");
    if (!ok) {
      return;
    }
    const deletedCoach = coaches.find((entry) => entry.id === coachId);
    unlinkPlayerCoachByCoach(coachId);
    coaches = coaches.filter((entry) => entry.id !== coachId);
    editingCoachId = "";
    recordAction("Coach deleted", deletedCoach ? getCoachFullName(deletedCoach) : coachId);
    saveAll("coach");
    renderCoachesList();
    renderOnboarding();
    render();
  }
}

function handleCoachListInput(event) {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.dataset.field !== "team-search") {
    return;
  }
  const item = target.closest("[data-coach-id]");
  if (!(item instanceof HTMLElement)) {
    return;
  }
  const teamIdInput = item.querySelector('[data-field="team-id"]');
  if (!(teamIdInput instanceof HTMLInputElement)) {
    return;
  }
  const matched = findTeamFromSearchValue(target.value.toString().trim());
  teamIdInput.value = matched ? matched.id : "";
  renderCoachTeamSuggestions(item, target.value.toString().trim().toLowerCase());
}

function handleFieldListActions(event) {
  if (!canUseAdminActions()) {
    return;
  }
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const item = target.closest("[data-field-id]");
  const fieldId = item?.getAttribute("data-field-id") || "";
  if (!fieldId) {
    return;
  }

  if (target.dataset.action === "edit-field") {
    editingFieldId = fieldId;
    renderFieldsList();
    return;
  }
  if (target.dataset.action === "cancel-field") {
    editingFieldId = "";
    renderFieldsList();
    return;
  }
  if (target.dataset.action === "save-field") {
    const nameInput = item.querySelector('[data-field="field-name"]');
    const infieldInput = item.querySelector('[data-field="field-infield"]');
    const fenceInput = item.querySelector('[data-field="field-fence"]');
    if (
      !(nameInput instanceof HTMLInputElement) ||
      !(infieldInput instanceof HTMLSelectElement) ||
      !(fenceInput instanceof HTMLSelectElement)
    ) {
      return;
    }

    const nextName = nameInput.value.toString().trim();
    const nextInfield = infieldInput.value === "Small" ? "Small" : "Big";
    const nextFence = fenceInput.value === "Yes" ? "Yes" : "No";

    if (!nextName) {
      fieldFormErrorEl.textContent = "Field name cannot be blank.";
      return;
    }
    if (fields.some((entry) => entry.id !== fieldId && entry.name.toLowerCase() === nextName.toLowerCase())) {
      fieldFormErrorEl.textContent = "Another field already has this name.";
      return;
    }

    const original = fields.find((entry) => entry.id === fieldId);
    fields = fields.map((entry) =>
      entry.id === fieldId
        ? { ...entry, name: nextName, infieldSize: nextInfield, fence: nextFence }
        : entry
    );
    if (original?.name) {
      games = games.map((game) =>
        game.fieldName.toLowerCase() === original.name.toLowerCase() ? { ...game, fieldName: nextName } : game
      );
    }

    fields.sort((a, b) => a.name.localeCompare(b.name));
    editingFieldId = "";
    fieldFormErrorEl.textContent = "";
    recordAction(
      "Field updated",
      `${original?.name || "Unknown"} -> ${nextName} • Infield ${nextInfield} • Fence ${nextFence}`
    );
    saveAll("field");
    renderFieldOptions();
    renderFieldsList();
    render();
    return;
  }
  if (target.dataset.action === "delete-field") {
    const field = fields.find((entry) => entry.id === fieldId);
    if (!field) {
      return;
    }
    const used = games.some((game) => game.fieldName.toLowerCase() === field.name.toLowerCase());
    if (used) {
      fieldFormErrorEl.textContent = "Cannot delete a field used in game logs.";
      return;
    }

    const ok = window.confirm("Delete this field?");
    if (!ok) {
      return;
    }
    fields = fields.filter((entry) => entry.id !== fieldId);
    editingFieldId = "";
    recordAction("Field deleted", field.name);
    saveAll("field");
    renderFieldOptions();
    renderFieldsList();
    render();
  }
}

function renderTeamsList() {
  if (!teamsListEl) {
    return;
  }
  ensureTeamListSeasonFilterControl();
  if (!teams.length) {
    teamsListEl.innerHTML = `<article class="entity-item"><div class="entity-meta">No teams added yet.</div></article>`;
    return;
  }

  const filteredTeams =
    teamListSeasonFilter === "all" ? [...teams] : teams.filter((team) => String(team.year) === String(teamListSeasonFilter));
  const groupedBySeason = new Map();
  for (const team of filteredTeams.sort((a, b) => b.year - a.year || a.name.localeCompare(b.name))) {
    if (!groupedBySeason.has(team.year)) {
      groupedBySeason.set(team.year, []);
    }
    groupedBySeason.get(team.year).push(team);
  }

  if (!filteredTeams.length) {
    teamsListEl.innerHTML = `<article class="entity-item"><div class="entity-meta">No teams found for selected season.</div></article>`;
    return;
  }

  teamsListEl.innerHTML = Array.from(groupedBySeason.entries())
    .map(([seasonYear, seasonTeams]) => {
      const seasonHeader = teamListSeasonFilter === "all" ? `<p class="note"><strong>${seasonYear}</strong> • ${seasonTeams.length} team(s)</p>` : "";
      const seasonItems = seasonTeams
        .map((team) => {
          if (editingTeamId === team.id) {
            return `
              <article class="entity-item" data-team-id="${escapeAttr(team.id)}">
                <div class="entity-edit">
                  <input data-field="team-name" type="text" value="${escapeAttr(team.name)}" />
                  <input data-field="team-draft" type="text" value="${escapeAttr(team.draftPosition || "")}" placeholder="Draft Position" />
                  <input data-field="team-year" type="number" min="2020" step="1" value="${escapeAttr(team.year || activeSeason)}" placeholder="Year" />
                  <select data-field="team-division">
                    ${renderDivisionOptions(team.division)}
                  </select>
                  <select data-field="team-coach">
                    ${renderCoachOptions(team.coachId)}
                  </select>
                  <div class="entity-actions">
                    <button type="button" data-action="save-team">Save</button>
                    <button type="button" data-action="cancel-team">Cancel</button>
                  </div>
                </div>
              </article>
            `;
          }

          return `
            <article class="entity-item" data-team-id="${escapeAttr(team.id)}">
              <div class="entity-meta">${escapeHtml(team.name)} <small>Year: ${team.year} • Draft Position: ${escapeHtml(
                team.draftPosition || "-"
              )} • Division: ${escapeHtml(team.division || "Unassigned")} • Coach: ${escapeHtml(
                team.coachId ? getCoachNameById(team.coachId) || "Unassigned" : "Unassigned"
              )}</small></div>
              <div class="entity-actions">
                <button type="button" data-action="edit-team">Edit</button>
                <button type="button" class="remove-entity" data-action="delete-team">Delete</button>
              </div>
            </article>
          `;
        })
        .join("");
      return `${seasonHeader}${seasonItems}`;
    })
    .join("");
}

function ensureTeamListSeasonFilterControl() {
  if (!teamsCardEl || !teamsListEl) {
    return;
  }
  let wrap = document.getElementById("team-list-season-filter-wrap");
  let select = document.getElementById("team-list-season-filter");
  if (!wrap || !select) {
    wrap = document.createElement("div");
    wrap.id = "team-list-season-filter-wrap";
    wrap.className = "filters-row";
    wrap.innerHTML = `
      <label class="filter-control">
        Team List Season
        <select id="team-list-season-filter"></select>
      </label>
    `;
    teamsCardEl.insertBefore(wrap, teamsListEl);
    select = wrap.querySelector("#team-list-season-filter");
    select?.addEventListener("change", () => {
      const next = String(select.value || "all");
      teamListSeasonFilter = next;
      renderTeamsList();
    });
  }

  if (!(select instanceof HTMLSelectElement)) {
    return;
  }

  const seasonOptions = [...new Set(teams.map((team) => team.year).concat(seasons.map((s) => s.year)))]
    .sort((a, b) => b - a)
    .map((year) => `<option value="${year}">${year}</option>`)
    .join("");
  select.innerHTML = `<option value="all">All Seasons</option>${seasonOptions}`;
  const validValues = ["all", ...new Set(teams.map((team) => String(team.year)).concat(seasons.map((s) => String(s.year))))];
  if (!validValues.includes(String(teamListSeasonFilter))) {
    teamListSeasonFilter = "all";
  }
  select.value = String(teamListSeasonFilter);
}

function renderPlayersList() {
  if (!playersListEl) {
    return;
  }
  if (!players.length) {
    playersListEl.innerHTML = `<article class="entity-item"><div class="entity-meta">No players added yet.</div></article>`;
    return;
  }

  playersListEl.innerHTML = players
    .map((player) => {
      const fullName = getPlayerFullName(player);
      if (editingPlayerId === player.id) {
        return `
          <article class="entity-item" data-player-id="${escapeAttr(player.id)}">
            <div class="entity-edit">
              <input data-field="first-name" type="text" value="${escapeAttr(player.firstName)}" />
              <input data-field="last-name" type="text" value="${escapeAttr(player.lastName)}" />
              <div class="entity-actions">
                <button type="button" data-action="save-player">Save</button>
                <button type="button" data-action="cancel-player">Cancel</button>
              </div>
            </div>
          </article>
        `;
      }

      return `
        <article class="entity-item" data-player-id="${escapeAttr(player.id)}">
          <div class="entity-meta">${escapeHtml(fullName)}</div>
          <div class="entity-actions">
            ${
              player.coachId && getCoachById(player.coachId)
                ? `<button type="button" data-action="view-linked-coach">Coach Profile</button>`
                : `<button type="button" data-action="make-player-coach">Make Coach</button>`
            }
            <a class="button-link" href="index.html#player/${encodeURIComponent(player.id)}">Player Card Page</a>
            <button type="button" data-action="edit-player">Edit</button>
            <button type="button" class="remove-entity" data-action="delete-player">Delete</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCoachesList() {
  if (!coachesListEl) {
    return;
  }
  if (!coaches.length) {
    coachesListEl.innerHTML = `<article class="entity-item"><div class="entity-meta">No coaches added yet.</div></article>`;
    return;
  }

  coachesListEl.innerHTML = coaches
    .map((coach) => {
      if (editingCoachId === coach.id) {
        ensureCoachTeamSearchDatalist();
        const selectedTeam =
          teams.find((team) => team.coachId === coach.id && team.year === activeSeason) ||
          [...teams].filter((team) => team.coachId === coach.id).sort((a, b) => b.year - a.year)[0] ||
          null;
        const linkedTeams = [...teams]
          .filter((team) => team.coachId === coach.id)
          .sort((a, b) => b.year - a.year || a.name.localeCompare(b.name));
        const selectedTeamId = selectedTeam?.id || "";
        const selectedTeamLabel = selectedTeam ? formatTeamSearchLabel(selectedTeam) : "";
        const playerOptions = [`<option value="">Unlinked</option>`]
          .concat(
            players.map(
              (player) =>
                `<option value="${escapeAttr(player.id)}"${coach.playerId === player.id ? " selected" : ""}>${escapeHtml(
                  getPlayerFullName(player)
                )}</option>`
            )
          )
          .join("");
        return `
          <article class="entity-item" data-coach-id="${escapeAttr(coach.id)}">
            <div class="entity-edit">
              <input data-field="first-name" type="text" value="${escapeAttr(coach.firstName)}" />
              <input data-field="last-name" type="text" value="${escapeAttr(coach.lastName)}" />
              <select data-field="linked-player-id">${playerOptions}</select>
              <div class="player-search-wrap">
                <input data-field="team-search" type="text" list="coach-team-datalist" value="${escapeAttr(
                  selectedTeamLabel
                )}" placeholder="Search any team..." autocomplete="off" />
                <div class="player-suggestions" data-field="coach-team-suggestions" hidden></div>
              </div>
                <input data-field="team-id" type="hidden" value="${escapeAttr(selectedTeamId)}" />
                <div class="entity-actions">
                  ${
                    linkedTeams.length
                      ? linkedTeams
                          .map(
                            (team) =>
                              `<button type="button" class="remove-entity" data-action="unlink-coach-team" data-team-id="${escapeAttr(
                                team.id
                              )}">Unlink ${escapeHtml(team.name)} (${team.year})</button>`
                          )
                          .join("")
                      : `<span class="muted">No linked teams</span>`
                  }
                </div>
                <div class="entity-actions">
                  <button type="button" data-action="save-coach">Save</button>
                  <button type="button" data-action="cancel-coach">Cancel</button>
                </div>
              </div>
          </article>
        `;
      }
      return `
        <article class="entity-item" data-coach-id="${escapeAttr(coach.id)}">
          <div class="entity-meta">${escapeHtml(getCoachFullName(coach))} <small>Linked Player: ${escapeHtml(
            coach.playerId ? getPlayerFullName(getPlayerById(coach.playerId) || { firstName: "", lastName: "" }) || "Unknown" : "None"
          )}</small></div>
          <div class="entity-actions">
            ${
              coach.playerId && getPlayerById(coach.playerId)
                ? `<button type="button" data-action="view-linked-player">Player Profile</button>`
                : `<button type="button" data-action="create-linked-player">Create Linked Player</button>`
            }
            <button type="button" data-action="edit-coach">Edit</button>
            <button type="button" class="remove-entity" data-action="delete-coach">Delete</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderFieldsList() {
  if (!fieldsListEl) {
    return;
  }
  if (!fields.length) {
    fieldsListEl.innerHTML = `<article class="entity-item"><div class="entity-meta">No fields added yet.</div></article>`;
    return;
  }

  fieldsListEl.innerHTML = fields
    .map((field) => {
      if (editingFieldId === field.id) {
        return `
          <article class="entity-item" data-field-id="${escapeAttr(field.id)}">
            <div class="entity-edit">
              <input data-field="field-name" type="text" value="${escapeAttr(field.name)}" />
              <select data-field="field-infield">
                <option value="Big"${field.infieldSize === "Big" ? " selected" : ""}>Big</option>
                <option value="Small"${field.infieldSize === "Small" ? " selected" : ""}>Small</option>
              </select>
              <select data-field="field-fence">
                <option value="Yes"${field.fence === "Yes" ? " selected" : ""}>Yes</option>
                <option value="No"${field.fence === "No" ? " selected" : ""}>No</option>
              </select>
              <div class="entity-actions">
                <button type="button" data-action="save-field">Save</button>
                <button type="button" data-action="cancel-field">Cancel</button>
              </div>
            </div>
          </article>
        `;
      }

      return `
        <article class="entity-item" data-field-id="${escapeAttr(field.id)}">
          <div class="entity-meta">${escapeHtml(field.name)} <small>Infield: ${escapeHtml(
            field.infieldSize
          )} • Fence: ${escapeHtml(field.fence)}</small></div>
          <div class="entity-actions">
            <button type="button" data-action="edit-field">Edit</button>
            <button type="button" class="remove-entity" data-action="delete-field">Delete</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function handleGamesLogActions(event) {
  if (!canUseAdminActions()) {
    return;
  }
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const action = target.dataset.action;
  const gameId = target.dataset.gameId || "";
  if (!gameId) {
    return;
  }

  if (action === "edit-game") {
    startGameEdit(gameId);
    return;
  }
  if (action === "delete-game") {
    const ok = window.confirm("Delete this game?");
    if (!ok) {
      return;
    }
    const game = games.find((entry) => entry.id === gameId);
    games = games.filter((entry) => entry.id !== gameId);
    if (editingGameId === gameId) {
      cancelGameEdit();
    }
    if (game) {
      recordAction("Game deleted", `${game.date} • ${getTeamNameById(game.teamAId)} vs ${getTeamNameById(game.teamBId)}`);
    }
    saveAll("game");
    render();
  }
}

function startGameEdit(gameId) {
  const game = games.find((entry) => entry.id === gameId);
  if (!game) {
    return;
  }

  editingGameId = game.id;
  inputOpen = true;
  syncPanels();

  activeSeason = game.season;
  renderSeasonSelectors();
  syncDateBounds();

  form.elements.date.value = game.date;
  if (form.elements.scoreA) {
    form.elements.scoreA.value = Number.isFinite(game.scoreA) ? String(game.scoreA) : "";
  }
  if (form.elements.scoreB) {
    form.elements.scoreB.value = Number.isFinite(game.scoreB) ? String(game.scoreB) : "";
  }

  renderTeamOptions();
  renderFieldOptions();
  setTeamSelection("A", game.teamAId);
  setTeamSelection("B", game.teamBId);
  setFieldSelectionByName(game.fieldName);

  enforceDifferentTeams();
  refreshTeamTitles();

  teamARowsEl.innerHTML = "";
  teamBRowsEl.innerHTML = "";

  for (const line of game.players.filter((line) => line.teamSlot === "A")) {
    addLineupRow(teamARowsEl, line);
  }
  for (const line of game.players.filter((line) => line.teamSlot === "B")) {
    addLineupRow(teamBRowsEl, line);
  }

  ensureLineupRows(1);
  updateLineupOrderNumbers(teamARowsEl);
  updateLineupOrderNumbers(teamBRowsEl);

  saveGameBtn.textContent = "Save Changes";
  cancelEditBtn.hidden = false;
}

function cancelGameEdit() {
  editingGameId = "";
  saveGameBtn.textContent = "Save Game";
  cancelEditBtn.hidden = true;
  formErrorEl.textContent = "";
  form.reset();
  renderTeamOptions();
  renderFieldOptions();
  clearLineupRows();
  syncDateBounds();
  refreshTeamTitles();
}

function resetFormAfterSave() {
  editingGameId = "";
  saveGameBtn.textContent = "Save Game";
  cancelEditBtn.hidden = true;
  formErrorEl.textContent = "";
  form.reset();
  renderTeamOptions();
  renderFieldOptions();
  clearLineupRows();
  syncDateBounds();
  refreshTeamTitles();
}

function renderTeamOptions() {
  if (newTeamCoachEl) {
    const currentCoachId = String(newTeamCoachEl.value || "");
    newTeamCoachEl.innerHTML = renderCoachOptions(currentCoachId);
    if (currentCoachId && coaches.some((coach) => coach.id === currentCoachId)) {
      newTeamCoachEl.value = currentCoachId;
    } else {
      newTeamCoachEl.value = "";
    }
  }

  if (!teamASelectEl || !teamBSelectEl) {
    return;
  }
  const seasonTeams = getTeamsForSeason(activeSeason);
  const currentA = teamASelectEl.value || seasonTeams[0]?.id || "";
  const currentB = teamBSelectEl.value || seasonTeams[Math.min(1, seasonTeams.length - 1)]?.id || "";

  if (seasonTeams.length < 2) {
    teamASelectEl.innerHTML = `<option value="">Need at least 2 teams for ${activeSeason}</option>`;
    teamBSelectEl.innerHTML = `<option value="">Need at least 2 teams for ${activeSeason}</option>`;
    teamASelectEl.value = "";
    teamBSelectEl.value = "";
    return;
  }

  const options = seasonTeams
    .map((team) => `<option value="${escapeAttr(team.id)}">${escapeHtml(team.name)}</option>`)
    .join("");
  teamASelectEl.innerHTML = options;
  teamBSelectEl.innerHTML = options;

  setTeamSelection("A", seasonTeams.some((team) => team.id === currentA) ? currentA : seasonTeams[0].id);
  setTeamSelection(
    "B",
    seasonTeams.some((team) => team.id === currentB) ? currentB : seasonTeams[Math.min(1, seasonTeams.length - 1)].id
  );

  enforceDifferentTeams();
  refreshTeamTitles();
}

function getTeamsForSeason(seasonYear) {
  const seasonTeams = teams.filter((team) => team.year === seasonYear);
  if (seasonTeams.length) {
    return seasonTeams.sort((a, b) => a.name.localeCompare(b.name));
  }
  const legacyTeamIds = new Set(
    games
      .filter((game) => game.season === seasonYear)
      .flatMap((game) => [game.teamAId, game.teamBId])
      .filter((id) => Boolean(id))
  );
  return teams
    .filter((team) => legacyTeamIds.has(team.id))
    .sort((a, b) => a.name.localeCompare(b.name));
}

function normalizeDivision(value) {
  const clean = String(value || "").trim();
  if (!clean) {
    return "Unassigned";
  }
  return clean;
}

function renderDivisionOptions(selectedDivision) {
  const selected = normalizeDivision(selectedDivision);
  const options = [...new Set([...TEAM_DIVISION_OPTIONS, selected])];
  return options
    .map((division) => {
      const selectedAttr = division === selected ? " selected" : "";
      return `<option value="${escapeAttr(division)}"${selectedAttr}>${escapeHtml(division)}</option>`;
    })
    .join("");
}

function renderCoachOptions(selectedCoachId) {
  const selected = String(selectedCoachId || "");
  const coachOptions = [...coaches]
    .sort((a, b) => getCoachFullName(a).localeCompare(getCoachFullName(b)))
    .map(
      (coach) =>
        `<option value="${escapeAttr(coach.id)}"${coach.id === selected ? " selected" : ""}>${escapeHtml(
          getCoachFullName(coach)
        )}</option>`
    )
    .join("");
  const unassignedSelected = !selected ? " selected" : "";
  return `<option value=""${unassignedSelected}>Unassigned</option>${coachOptions}`;
}

function linkPlayerCoach(playerId, coachId) {
  const nextPlayerId = String(playerId || "");
  const nextCoachId = String(coachId || "");

  players = players.map((player) =>
    player.id === nextPlayerId ? { ...player, coachId: nextCoachId } : player.coachId === nextCoachId ? { ...player, coachId: "" } : player
  );
  coaches = coaches.map((coach) =>
    coach.id === nextCoachId ? { ...coach, playerId: nextPlayerId } : coach.playerId === nextPlayerId ? { ...coach, playerId: "" } : coach
  );
}

function unlinkPlayerCoachByPlayer(playerId) {
  const nextPlayerId = String(playerId || "");
  const coachId = players.find((player) => player.id === nextPlayerId)?.coachId || "";
  players = players.map((player) => (player.id === nextPlayerId ? { ...player, coachId: "" } : player));
  if (coachId) {
    coaches = coaches.map((coach) => (coach.id === coachId ? { ...coach, playerId: "" } : coach));
  }
}

function unlinkPlayerCoachByCoach(coachId) {
  const nextCoachId = String(coachId || "");
  const playerId = coaches.find((coach) => coach.id === nextCoachId)?.playerId || "";
  coaches = coaches.map((coach) => (coach.id === nextCoachId ? { ...coach, playerId: "" } : coach));
  if (playerId) {
    players = players.map((player) => (player.id === playerId ? { ...player, coachId: "" } : player));
  }
}

function getDivisionStandingsForSeason(seasonYear, division) {
  const divisionName = normalizeDivision(division);
  const divisionTeams = getTeamsForSeason(seasonYear).filter((team) => normalizeDivision(team.division) === divisionName);
  const seasonGames = games.filter((game) => game.season === seasonYear);
  const rows = divisionTeams
    .map((team) => {
      const record = getTeamRecordFromGames(team.id, seasonGames);
      return {
        teamId: team.id,
        teamName: team.name,
        division: divisionName,
        ...record,
      };
    })
    .sort((a, b) => {
      const pctDiff = b.pct - a.pct;
      if (pctDiff !== 0) {
        return pctDiff;
      }
      if (b.w !== a.w) {
        return b.w - a.w;
      }
      if (b.rf !== a.rf) {
        return b.rf - a.rf;
      }
      return a.teamName.localeCompare(b.teamName);
    });
  return rows.map((row, index) => ({ ...row, place: index + 1 }));
}

function renderFieldOptions() {
  if (!fieldSelectEl) {
    return;
  }
  if (!fields.length) {
    fieldSelectEl.innerHTML = `<option value="">No fields available</option>`;
    fieldSelectEl.value = "";
    return;
  }

  fieldSelectEl.innerHTML = fields
    .map((field) => `<option value="${escapeAttr(field.name)}">${escapeHtml(field.name)}</option>`)
    .join("");

  if (!editingGameId || !fields.some((entry) => entry.name === fieldSelectEl.value)) {
    fieldSelectEl.value = fields[0].name;
  }
}

function setTeamSelection(slot, teamId) {
  if (!teamId) {
    return;
  }
  if (slot === "A") {
    teamASelectEl.value = teamId;
    return;
  }
  teamBSelectEl.value = teamId;
}

function setFieldSelectionByName(name) {
  if (!fieldSelectEl) {
    return;
  }
  const match = fields.find((field) => field.name.toLowerCase() === String(name || "").toLowerCase());
  fieldSelectEl.value = match ? match.name : "";
}

function refreshTeamTitles() {
  if (!teamATitleEl || !teamBTitleEl) {
    return;
  }
  const teamAName = getTeamNameById(teamASelectEl?.value) || "Home";
  const teamBName = getTeamNameById(teamBSelectEl?.value) || "Away";
  teamATitleEl.textContent = `${teamAName} Lineup`;
  teamBTitleEl.textContent = `${teamBName} Lineup`;
}

function maybePopulateTeamRowsFromAssignments() {
  if (!canUseAdminActions()) {
    return;
  }
  if (editingGameId) {
    return;
  }
  populateTeamRowsFromAssignments("A");
  populateTeamRowsFromAssignments("B");
}

function populateTeamRowsFromAssignments(slot) {
  const container = slot === "A" ? teamARowsEl : teamBRowsEl;
  const teamId = slot === "A" ? teamASelectEl.value : teamBSelectEl.value;
  if (!(container instanceof HTMLElement) || !teamId) {
    return;
  }

  const assignments = playerAssignments
    .filter((entry) => entry.season === activeSeason && entry.teamId === teamId)
    .sort(sortAssignments);

  container.innerHTML = "";
  if (!assignments.length) {
    ensureLineupRows(DEFAULT_LINEUP_SIZE);
    return;
  }

  for (const assignment of assignments) {
    addLineupRow(container, {
      playerId: assignment.playerId,
      ab: 0,
      singles: 0,
      doubles: 0,
      triples: 0,
      hr: 0,
      bb: 0,
      sf: 0,
      rbi: 0,
      runs: 0,
    });
  }

  while (container.children.length < DEFAULT_LINEUP_SIZE) {
    addLineupRow(container);
  }

  updateLineupOrderNumbers(container);
}

function readLineupRows(container, teamSlot, teamId) {
  return Array.from(container.querySelectorAll(".lineup-row")).map((row) => {
    const value = (field) => row.querySelector(`[data-field="${field}"]`)?.value?.toString().trim() || "";
    const numeric = (field) => Number(value(field));
    const playerId = value("playerId");
    const player = getPlayerById(playerId);

    return {
      playerId,
      teamSlot,
      teamId,
      firstName: player?.firstName || "",
      lastName: player?.lastName || "",
      ab: numeric("ab"),
      singles: numeric("singles"),
      doubles: numeric("doubles"),
      triples: numeric("triples"),
      hr: numeric("hr"),
      bb: numeric("bb"),
      sf: numeric("sf"),
      rbi: numeric("rbi"),
      runs: numeric("runs"),
    };
  });
}

function addLineupRow(targetEl, prefill = null) {
  const row = document.createElement("article");
  row.className = "lineup-row";
  row.draggable = true;
  row.innerHTML = `
    <div class="lineup-row-head">
      <span class="lineup-order" data-field="lineup-order">1</span>
      <span class="drag-hint">Drag To Reorder</span>
    </div>
    <div class="player-search-wrap">
      <input class="player-pick" data-field="playerSearch" list="players-datalist" placeholder="Start typing player name..." value="${escapeAttr(
        getPlayerSearchValue(prefill?.playerId || "")
      )}" required autocomplete="off" />
      <div class="player-suggestions" data-field="player-suggestions" hidden></div>
    </div>
    <input data-field="playerId" type="hidden" value="${escapeAttr(prefill?.playerId || "")}" />
    <div class="stats-grid">
      ${statInput("ab", "AB", prefill?.ab ?? 0)}
      ${statInput("singles", "1B", prefill?.singles ?? 0)}
      ${statInput("doubles", "2B", prefill?.doubles ?? 0)}
      ${statInput("triples", "3B", prefill?.triples ?? 0)}
      ${statInput("hr", "HR", prefill?.hr ?? 0)}
      ${statInput("bb", "BB", prefill?.bb ?? 0)}
      ${statInput("sf", "SF", prefill?.sf ?? 0)}
      ${statInput("rbi", "RBI", prefill?.rbi ?? 0)}
      ${statInput("runs", "R", prefill?.runs ?? 0)}
      <button type="button" class="remove-row" data-action="remove-row">Remove</button>
    </div>
  `;
  targetEl.appendChild(row);
  updateLineupOrderNumbers(targetEl);
}

function statInput(field, label, value) {
  return `
    <label class="stat-cell">
      <span>${label}</span>
      <input data-field="${field}" type="number" min="0" value="${value}" required />
    </label>
  `;
}

function renderPlayersDatalist() {
  if (!playersDatalistEl) {
    return;
  }
  playersDatalistEl.innerHTML = players
    .map((player) => `<option value="${escapeHtml(getPlayerFullName(player))}"></option>`)
    .join("");
}

function refreshAllPlayerDropdowns() {
  renderPlayersDatalist();
  for (const container of [teamARowsEl, teamBRowsEl]) {
    if (!(container instanceof HTMLElement)) {
      continue;
    }
    for (const row of container.querySelectorAll(".lineup-row")) {
      const search = row.querySelector('[data-field="playerSearch"]');
      const hidden = row.querySelector('[data-field="playerId"]');
      if (!(search instanceof HTMLInputElement) || !(hidden instanceof HTMLInputElement)) {
        continue;
      }
      const player = getPlayerById(hidden.value);
      search.value = player ? getPlayerFullName(player) : "";
      search.disabled = players.length === 0;
      if (!player) {
        hidden.value = "";
      }
    }
  }
}

function getPlayerSearchValue(playerId) {
  const player = getPlayerById(playerId);
  return player ? getPlayerFullName(player) : "";
}

function handleLineupActions(event) {
  if (!canUseAdminActions()) {
    return;
  }
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  if (target.dataset.action === "select-player") {
    const row = target.closest(".lineup-row");
    if (!(row instanceof HTMLElement)) {
      return;
    }
    const playerId = target.dataset.playerId || "";
    const search = row.querySelector('[data-field="playerSearch"]');
    const hidden = row.querySelector('[data-field="playerId"]');
    const player = getPlayerById(playerId);
    if (!(search instanceof HTMLInputElement) || !(hidden instanceof HTMLInputElement) || !player) {
      return;
    }
    hidden.value = player.id;
    search.value = getPlayerFullName(player);
    clearPlayerSuggestions(row);
    return;
  }

  if (target.dataset.action !== "remove-row") {
    return;
  }
  const row = target.closest(".lineup-row");
  if (!row) {
    return;
  }

  const parent = row.parentElement;
  row.remove();

  if (parent === teamARowsEl && !teamARowsEl.children.length) {
    addLineupRow(teamARowsEl);
  }
  if (parent === teamBRowsEl && !teamBRowsEl.children.length) {
    addLineupRow(teamBRowsEl);
  }
  if (parent instanceof HTMLElement) {
    updateLineupOrderNumbers(parent);
  }
}

function handleLineupInput(event) {
  if (!canUseAdminActions()) {
    return;
  }
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) {
    return;
  }
  if (target.dataset.field !== "playerSearch") {
    return;
  }

  const row = target.closest(".lineup-row");
  if (!(row instanceof HTMLElement)) {
    return;
  }

  const hidden = row.querySelector('[data-field="playerId"]');
  if (!(hidden instanceof HTMLInputElement)) {
    return;
  }

  const typed = target.value.toString().trim().toLowerCase();
  const match = players.find((player) => getPlayerFullName(player).toLowerCase() === typed);
  hidden.value = match ? match.id : "";
  renderPlayerSuggestions(row, typed);
}

function handleLineupFocusIn(event) {
  if (!canUseAdminActions()) {
    return;
  }
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.dataset.field !== "playerSearch") {
    return;
  }
  const row = target.closest(".lineup-row");
  if (!(row instanceof HTMLElement)) {
    return;
  }
  renderPlayerSuggestions(row, target.value.toString().trim().toLowerCase());
}

function handleLineupFocusOut(event) {
  if (!canUseAdminActions()) {
    return;
  }
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.dataset.field !== "playerSearch") {
    return;
  }
  const row = target.closest(".lineup-row");
  if (!(row instanceof HTMLElement)) {
    return;
  }
  window.setTimeout(() => clearPlayerSuggestions(row), 120);
}

function renderPlayerSuggestions(row, query) {
  const container = row.querySelector('[data-field="player-suggestions"]');
  if (!(container instanceof HTMLDivElement)) {
    return;
  }

  const text = normalizeSearchText(query);
  if (!text) {
    clearPlayerSuggestions(row);
    return;
  }

  const matches = getRankedMatches(players, (player) => getPlayerFullName(player), text).slice(0, 8);
  if (!matches.length) {
    clearPlayerSuggestions(row);
    return;
  }

  container.innerHTML = matches
    .map(
      (player) =>
        `<button type="button" class="player-suggestion-item" data-action="select-player" data-player-id="${escapeAttr(
          player.id
        )}">${escapeHtml(getPlayerFullName(player))}</button>`
    )
    .join("");
  container.hidden = false;
}

function clearPlayerSuggestions(row) {
  const container = row.querySelector('[data-field="player-suggestions"]');
  if (!(container instanceof HTMLDivElement)) {
    return;
  }
  container.hidden = true;
  container.innerHTML = "";
}

function renderDraftPlayerSuggestions(row, query) {
  const container = row.querySelector('[data-field="draft-player-suggestions"]');
  if (!(container instanceof HTMLDivElement)) {
    return;
  }

  const text = normalizeSearchText(query);
  if (!text) {
    clearDraftPlayerSuggestions(row);
    return;
  }

  const matches = getRankedMatches(players, (player) => getPlayerFullName(player), text).slice(0, 8);
  if (!matches.length) {
    clearDraftPlayerSuggestions(row);
    return;
  }

  container.innerHTML = matches
    .map(
      (player) =>
        `<button type="button" class="player-suggestion-item" data-action="select-draft-player" data-player-id="${escapeAttr(
          player.id
        )}">${escapeHtml(getPlayerFullName(player))}</button>`
    )
    .join("");
  container.hidden = false;
}

function clearDraftPlayerSuggestions(row) {
  const container = row.querySelector('[data-field="draft-player-suggestions"]');
  if (!(container instanceof HTMLDivElement)) {
    return;
  }
  container.hidden = true;
  container.innerHTML = "";
}

function updateLineupOrderNumbers(container) {
  if (!(container instanceof HTMLElement)) {
    return;
  }
  const rows = Array.from(container.querySelectorAll(".lineup-row"));
  rows.forEach((row, index) => {
    const orderEl = row.querySelector('[data-field="lineup-order"]');
    if (orderEl) {
      orderEl.textContent = String(index + 1);
    }
  });
}

function handleLineupDragStart(event) {
  if (!canUseAdminActions()) {
    return;
  }
  const row = event.target instanceof HTMLElement ? event.target.closest(".lineup-row") : null;
  if (!(row instanceof HTMLElement)) {
    return;
  }
  draggingRow = row;
  row.classList.add("dragging");
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "move";
  }
}

function handleLineupDragOver(event) {
  if (!canUseAdminActions()) {
    return;
  }
  const container = event.currentTarget;
  if (!(container instanceof HTMLElement) || !draggingRow) {
    return;
  }
  if (draggingRow.parentElement !== container) {
    return;
  }
  event.preventDefault();

  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }
  const overRow = target.closest(".lineup-row");
  if (!(overRow instanceof HTMLElement) || overRow === draggingRow) {
    return;
  }
  const rect = overRow.getBoundingClientRect();
  const insertBefore = event.clientY < rect.top + rect.height / 2;
  container.insertBefore(draggingRow, insertBefore ? overRow : overRow.nextSibling);
  updateLineupOrderNumbers(container);
}

function handleLineupDrop(event) {
  if (!canUseAdminActions()) {
    return;
  }
  event.preventDefault();
  if (event.currentTarget instanceof HTMLElement) {
    updateLineupOrderNumbers(event.currentTarget);
  }
}

function handleLineupDragEnd(event) {
  if (!canUseAdminActions()) {
    return;
  }
  const row = event.target instanceof HTMLElement ? event.target.closest(".lineup-row") : null;
  if (row instanceof HTMLElement) {
    row.classList.remove("dragging");
    if (row.parentElement instanceof HTMLElement) {
      updateLineupOrderNumbers(row.parentElement);
    }
  }
  draggingRow = null;
}

function clearLineupRows() {
  if (teamARowsEl) {
    teamARowsEl.innerHTML = "";
  }
  if (teamBRowsEl) {
    teamBRowsEl.innerHTML = "";
  }
  ensureLineupRows(DEFAULT_LINEUP_SIZE);
}

function ensureLineupRows(minRows = 1) {
  while (teamARowsEl?.children.length < minRows) {
    addLineupRow(teamARowsEl);
  }
  while (teamBRowsEl?.children.length < minRows) {
    addLineupRow(teamBRowsEl);
  }
  if (teamARowsEl && !teamARowsEl.children.length) {
    addLineupRow(teamARowsEl);
  }
  if (teamBRowsEl && !teamBRowsEl.children.length) {
    addLineupRow(teamBRowsEl);
  }
  refreshAllPlayerDropdowns();
  updateLineupOrderNumbers(teamARowsEl);
  updateLineupOrderNumbers(teamBRowsEl);
}

function enforceDifferentTeams(changed = "") {
  const seasonTeams = getTeamsForSeason(activeSeason);
  if (!seasonTeams.length || !teamASelectEl || !teamBSelectEl) {
    return;
  }
  if (teamASelectEl.value !== teamBSelectEl.value) {
    return;
  }

  if (changed === "A") {
    const replacement = seasonTeams.find((team) => team.id !== teamASelectEl.value)?.id || "";
    if (replacement) {
      teamBSelectEl.value = replacement;
    }
    return;
  }

  const replacement = seasonTeams.find((team) => team.id !== teamBSelectEl.value)?.id || "";
  if (replacement) {
    teamASelectEl.value = replacement;
  }
}

function syncDateBounds() {
  if (!form) {
    return;
  }
  const dateInput = form.elements.date;
  if (!(dateInput instanceof HTMLInputElement)) {
    return;
  }

  dateInput.min = `${activeSeason}-01-01`;
  dateInput.max = `${activeSeason}-12-31`;
  if (dateInput.value && getYear(dateInput.value) !== activeSeason) {
    dateInput.value = "";
  }
}

function validateGame(game) {
  if (!game.date) {
    return "Please enter a game date.";
  }
  if (getYear(game.date) !== activeSeason) {
    return `Date must be in ${activeSeason}.`;
  }
  if (!game.teamAId || !game.teamBId) {
    return "Select both teams.";
  }
  if (game.teamAId === game.teamBId) {
    return "Home and Away must be different.";
  }
  const teamA = teams.find((team) => team.id === game.teamAId);
  const teamB = teams.find((team) => team.id === game.teamBId);
  if (!teamA || !teamB) {
    return "Select valid teams.";
  }
  if (!Number.isFinite(game.scoreA) || game.scoreA < 0 || !Number.isFinite(game.scoreB) || game.scoreB < 0) {
    return "Enter valid scores for both teams.";
  }
  if (!game.fieldName) {
    return "Select a field.";
  }
  if (!fields.some((field) => field.name.toLowerCase() === game.fieldName.toLowerCase())) {
    return "Choose a valid field from the list.";
  }
  if (!Array.isArray(game.players) || !game.players.length) {
    return "Add player lines for both teams.";
  }

  const teamALines = game.players.filter((line) => line.teamSlot === "A");
  const teamBLines = game.players.filter((line) => line.teamSlot === "B");
  if (!teamALines.length || !teamBLines.length) {
    return "Each team needs at least one lineup row.";
  }

  for (const line of game.players) {
    if (!line.playerId || !line.firstName || !line.lastName) {
      return "Select a valid player in every lineup row.";
    }
    for (const field of ["ab", "singles", "doubles", "triples", "hr", "bb", "sf", "rbi", "runs"]) {
      if (!Number.isFinite(line[field]) || line[field] < 0) {
        return "All stat inputs must be zero or positive numbers.";
      }
    }
    const hits = line.singles + line.doubles + line.triples + line.hr;
    if (hits > line.ab) {
      return `Hits cannot exceed AB for ${line.firstName} ${line.lastName}.`;
    }
  }

  return "";
}

function getFilteredGames() {
  return games.filter((game) => {
    if (scope === "season" && game.season !== activeSeason) {
      return false;
    }
    return true;
  });
}

function aggregatePlayers(rows) {
  const map = new Map();

  for (const game of rows) {
    const seen = new Set();
    for (const line of game.players) {
      const key = line.playerId || `${line.firstName.toLowerCase()}_${line.lastName.toLowerCase()}`;
      if (!map.has(key)) {
        map.set(key, {
          key,
          fullName: `${line.firstName} ${line.lastName}`.trim(),
          teams: new Set(),
          games: 0,
          ab: 0,
          singles: 0,
          doubles: 0,
          triples: 0,
          hr: 0,
          bb: 0,
          sf: 0,
          rbi: 0,
          runs: 0,
          hits: 0,
          avg: ".000",
          obp: ".000",
          slg: ".000",
          ops: ".000",
        });
      }

      const entry = map.get(key);
      const unique = `${game.id}:${key}`;
      if (!seen.has(unique)) {
        entry.games += 1;
        seen.add(unique);
      }

      entry.ab += line.ab;
      entry.singles += line.singles;
      entry.doubles += line.doubles;
      entry.triples += line.triples;
      entry.hr += line.hr;
      entry.bb += line.bb;
      entry.sf += line.sf;
      entry.rbi += line.rbi;
      entry.runs += line.runs;
      entry.teams.add(getTeamNameById(line.teamId) || "-");
    }
  }

  for (const entry of map.values()) {
    entry.hits = entry.singles + entry.doubles + entry.triples + entry.hr;
    const totalBases = entry.singles + entry.doubles * 2 + entry.triples * 3 + entry.hr * 4;
    entry.avg = rate(entry.hits, entry.ab);
    entry.obp = rate(entry.hits + entry.bb, entry.ab + entry.bb + entry.sf);
    entry.slg = rate(totalBases, entry.ab);
    entry.ops = addRates(entry.obp, entry.slg);
    entry.teams = Array.from(entry.teams).sort((a, b) => a.localeCompare(b)).join(", ");
  }

  return map;
}

function totalsFromGames(rows) {
  const totals = {
    ab: 0,
    singles: 0,
    doubles: 0,
    triples: 0,
    hr: 0,
    bb: 0,
    sf: 0,
    rbi: 0,
    runs: 0,
  };

  for (const game of rows) {
    for (const line of game.players) {
      totals.ab += line.ab;
      totals.singles += line.singles;
      totals.doubles += line.doubles;
      totals.triples += line.triples;
      totals.hr += line.hr;
      totals.bb += line.bb;
      totals.sf += line.sf;
      totals.rbi += line.rbi;
      totals.runs += line.runs;
    }
  }
  return totals;
}

function totalsFromLines(lines) {
  const totals = {
    ab: 0,
    singles: 0,
    doubles: 0,
    triples: 0,
    hr: 0,
    bb: 0,
    sf: 0,
    rbi: 0,
    runs: 0,
  };
  for (const line of lines) {
    totals.ab += line.ab;
    totals.singles += line.singles;
    totals.doubles += line.doubles;
    totals.triples += line.triples;
    totals.hr += line.hr;
    totals.bb += line.bb;
    totals.sf += line.sf;
    totals.rbi += line.rbi;
    totals.runs += line.runs;
  }
  return totals;
}

function getPlayerLogs(rows, playerId) {
  return rows
    .flatMap((game) => {
      const teamA = getTeamNameById(game.teamAId) || "Home";
      const teamB = getTeamNameById(game.teamBId) || "Away";
      return game.players
        .filter((line) => line.playerId === playerId)
        .map((line) => ({
          ...line,
          season: game.season,
          date: game.date,
          matchup: `${teamA} vs ${teamB}`,
          fieldName: game.fieldName,
          teamName: getTeamNameById(line.teamId) || "-",
        }));
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

function getGameTeamScores(game) {
  const hasExplicitScores = Number.isFinite(game?.scoreA) && Number.isFinite(game?.scoreB);
  if (hasExplicitScores) {
    return { scoreA: Number(game.scoreA), scoreB: Number(game.scoreB) };
  }
  const scoreA = game.players
    .filter((line) => line.teamSlot === "A")
    .reduce((sum, line) => sum + line.runs, 0);
  const scoreB = game.players
    .filter((line) => line.teamSlot === "B")
    .reduce((sum, line) => sum + line.runs, 0);
  return { scoreA, scoreB };
}

function getPlayerRecord(playerId, season) {
  let w = 0;
  let l = 0;
  let t = 0;
  for (const game of games) {
    if (season && game.season !== season) {
      continue;
    }
    const line = game.players.find((entry) => entry.playerId === playerId);
    if (!line?.teamId) {
      continue;
    }
    const { scoreA, scoreB } = getGameTeamScores(game);
    const isTeamA = game.teamAId === line.teamId;
    const teamRuns = isTeamA ? scoreA : scoreB;
    const oppRuns = isTeamA ? scoreB : scoreA;
    if (teamRuns === oppRuns) {
      t += 1;
    } else if (teamRuns > oppRuns) {
      w += 1;
    } else {
      l += 1;
    }
  }
  return { w, l, t };
}

function getPlayerSeasonTeamId(playerId, season) {
  const seasonLogs = getPlayerLogs(
    games.filter((game) => game.season === season),
    playerId
  );
  if (!seasonLogs.length) {
    return "";
  }
  return seasonLogs[seasonLogs.length - 1].teamId || "";
}

function getDirectoryTeamRows(isAllTimeDirectory = false) {
  const base = isAllTimeDirectory ? [...teams] : getTeamsForSeason(activeSeason);
  return base.sort((a, b) => a.name.localeCompare(b.name) || a.year - b.year);
}

function getDirectoryPlayerRows(isAllTimeDirectory = false) {
  if (isAllTimeDirectory) {
    const allTimePlayerIds = new Set([
      ...games.flatMap((game) => game.players.map((line) => line.playerId)).filter((id) => Boolean(id)),
      ...playerAssignments.map((entry) => entry.playerId).filter((id) => Boolean(id)),
    ]);
    return [...players]
      .filter((player) => allTimePlayerIds.has(player.id))
      .sort((a, b) => getPlayerFullName(a).localeCompare(getPlayerFullName(b)));
  }
  const seasonPlayerIds = new Set(
    games
      .filter((game) => game.season === activeSeason)
      .flatMap((game) => game.players.map((line) => line.playerId))
      .filter((id) => Boolean(id))
  );
  return [...players]
    .filter((player) => seasonPlayerIds.has(player.id))
    .sort((a, b) => getPlayerFullName(a).localeCompare(getPlayerFullName(b)));
}

function getDirectoryCoachRows(isAllTimeDirectory = false) {
  if (isAllTimeDirectory) {
    const coachIds = new Set(teams.map((team) => team.coachId).filter((id) => Boolean(id)));
    return [...coaches]
      .filter((coach) => coachIds.has(coach.id))
      .sort((a, b) => getCoachFullName(a).localeCompare(getCoachFullName(b)));
  }
  const coachIds = new Set(getTeamsForSeason(activeSeason).map((team) => team.coachId).filter((id) => Boolean(id)));
  return [...coaches]
    .filter((coach) => coachIds.has(coach.id))
    .sort((a, b) => getCoachFullName(a).localeCompare(getCoachFullName(b)));
}

function getPlayerDisplayTeamRef(playerId, isAllTimeDirectory = false) {
  if (isAllTimeDirectory) {
    const logs = getPlayerLogs(games, playerId).sort((a, b) => b.date.localeCompare(a.date));
    if (logs.length) {
      const latest = logs[0];
      return {
        teamId: latest.teamId,
        year: latest.season,
        label: latest.teamId ? `${getTeamNameById(latest.teamId)} (${latest.season})` : "-",
      };
    }
    const assignment = [...playerAssignments]
      .filter((entry) => entry.playerId === playerId)
      .sort((a, b) => b.season - a.season)[0];
    if (!assignment) {
      return { teamId: "", year: 0, label: "-" };
    }
    return {
      teamId: assignment.teamId,
      year: assignment.season,
      label: `${getTeamNameById(assignment.teamId)} (${assignment.season})`,
    };
  }
  const assignment = getPlayerAssignment(activeSeason, playerId);
  const teamId = assignment?.teamId || getPlayerSeasonTeamId(playerId, activeSeason);
  return { teamId, year: activeSeason, label: teamId ? `${getTeamNameById(teamId)} (${activeSeason})` : "-" };
}

function getCoachLatestTeamLabel(coachId) {
  const latest = [...teams]
    .filter((team) => team.coachId === coachId)
    .sort((a, b) => b.year - a.year)[0];
  if (!latest) {
    return "-";
  }
  return `${latest.name || "-"} (${latest.year})`;
}

function formatTeamSearchLabel(team) {
  return `${team.name} (${team.year})`;
}

function findTeamFromSearchValue(value) {
  const typed = normalizeSearchText(value);
  if (!typed) {
    return null;
  }
  return getRankedMatches(teams, (team) => formatTeamSearchLabel(team), typed)[0] || null;
}

function ensureCoachTeamSearchDatalist() {
  if (!document || document.getElementById("coach-team-datalist")) {
    const existing = document.getElementById("coach-team-datalist");
    if (existing) {
      existing.innerHTML = [...teams]
        .sort((a, b) => b.year - a.year || a.name.localeCompare(b.name))
        .map((team) => `<option value="${escapeAttr(formatTeamSearchLabel(team))}"></option>`)
        .join("");
    }
    return;
  }
  const datalist = document.createElement("datalist");
  datalist.id = "coach-team-datalist";
  datalist.innerHTML = [...teams]
    .sort((a, b) => b.year - a.year || a.name.localeCompare(b.name))
    .map((team) => `<option value="${escapeAttr(formatTeamSearchLabel(team))}"></option>`)
    .join("");
  document.body.appendChild(datalist);
}

function renderCoachTeamSuggestions(row, typedValue) {
  const suggestions = row.querySelector('[data-field="coach-team-suggestions"]');
  if (!(suggestions instanceof HTMLElement)) {
    return;
  }
  const typed = normalizeSearchText(typedValue);
  if (!typed) {
    suggestions.hidden = true;
    suggestions.innerHTML = "";
    return;
  }
  const matches = getRankedMatches(teams, (team) => formatTeamSearchLabel(team), typed).slice(0, 8);
  if (!matches.length) {
    suggestions.hidden = true;
    suggestions.innerHTML = "";
    return;
  }
  suggestions.innerHTML = matches
    .map(
      (team) =>
        `<button type="button" data-action="select-coach-team" data-team-id="${escapeAttr(team.id)}">${escapeHtml(
          formatTeamSearchLabel(team)
        )}</button>`
    )
    .join("");
  suggestions.hidden = false;
}

function clearCoachTeamSuggestions(row) {
  const suggestions = row.querySelector('[data-field="coach-team-suggestions"]');
  if (!(suggestions instanceof HTMLElement)) {
    return;
  }
  suggestions.hidden = true;
  suggestions.innerHTML = "";
}

function getTeamRecordFromGames(teamId, gameRows) {
  let w = 0;
  let l = 0;
  let t = 0;
  let rf = 0;
  let ra = 0;
  for (const game of gameRows) {
    const isA = game.teamAId === teamId;
    const isB = game.teamBId === teamId;
    if (!isA && !isB) {
      continue;
    }
    const { scoreA, scoreB } = getGameTeamScores(game);
    const teamScore = isA ? scoreA : scoreB;
    const oppScore = isA ? scoreB : scoreA;
    rf += teamScore;
    ra += oppScore;
    if (teamScore === oppScore) {
      t += 1;
    } else if (teamScore > oppScore) {
      w += 1;
    } else {
      l += 1;
    }
  }
  const g = w + l + t;
  const pct = g ? (w + t * 0.5) / g : 0;
  return { g, w, l, t, rf, ra, pct };
}

function getSeasonStandingsRows(seasonYear) {
  const seasonGames = games.filter((game) => game.season === seasonYear);
  const rows = getTeamsForSeason(seasonYear)
    .map((team) => {
      const record = getTeamRecordFromGames(team.id, seasonGames);
      return { teamId: team.id, ...record };
    })
    .sort((a, b) => {
      const pctDiff = b.pct - a.pct;
      if (pctDiff !== 0) {
        return pctDiff;
      }
      if (b.w !== a.w) {
        return b.w - a.w;
      }
      if (b.rf !== a.rf) {
        return b.rf - a.rf;
      }
      return getTeamNameById(a.teamId).localeCompare(getTeamNameById(b.teamId));
    });
  return rows.map((row, index) => ({ ...row, rank: index + 1 }));
}

function getTeamsWithSameName(teamName) {
  return teams
    .filter((team) => team.name.toLowerCase() === String(teamName || "").toLowerCase())
    .sort((a, b) => b.year - a.year);
}

function aggregateTeamRoster(teamId, gameRows) {
  const grouped = new Map();
  for (const game of gameRows) {
    for (const line of game.players) {
      if (line.teamId !== teamId || !line.playerId) {
        continue;
      }
      if (!grouped.has(line.playerId)) {
        grouped.set(line.playerId, {
          playerId: line.playerId,
          playerName: getPlayerFullName(getPlayerById(line.playerId) || { firstName: line.firstName, lastName: line.lastName }),
          games: 0,
          ab: 0,
          singles: 0,
          doubles: 0,
          triples: 0,
          hr: 0,
          bb: 0,
          sf: 0,
          rbi: 0,
          runs: 0,
        });
      }
      const row = grouped.get(line.playerId);
      row.games += 1;
      row.ab += line.ab;
      row.singles += line.singles;
      row.doubles += line.doubles;
      row.triples += line.triples;
      row.hr += line.hr;
      row.bb += line.bb;
      row.sf += line.sf;
      row.rbi += line.rbi;
      row.runs += line.runs;
    }
  }
  return [...grouped.values()]
    .map((row) => {
      const hits = row.singles + row.doubles + row.triples + row.hr;
      const tb = row.singles + row.doubles * 2 + row.triples * 3 + row.hr * 4;
      const obp = rate(hits + row.bb, row.ab + row.bb + row.sf);
      const slg = rate(tb, row.ab);
      return {
        playerName: row.playerName,
        games: row.games,
        ab: row.ab,
        hits,
        singles: row.singles,
        doubles: row.doubles,
        triples: row.triples,
        hr: row.hr,
        bb: row.bb,
        rbi: row.rbi,
        runs: row.runs,
        avg: rate(hits, row.ab),
        obp,
        slg,
        ops: addRates(obp, slg),
      };
    })
    .sort((a, b) => Number(b.obp) - Number(a.obp) || Number(b.ops) - Number(a.ops) || a.playerName.localeCompare(b.playerName));
}

function getCoachRecord(coachId, season) {
  let w = 0;
  let l = 0;
  let t = 0;

  const keys = new Set(
    teams
      .filter((team) => team.coachId === coachId && (season ? team.year === season : true))
      .map((team) => `${team.year}:${team.id}`)
  );

  for (const game of games) {
    if (season && game.season !== season) {
      continue;
    }

    const teamAKey = `${game.season}:${game.teamAId}`;
    const teamBKey = `${game.season}:${game.teamBId}`;
    const coachTeam = keys.has(teamAKey) ? "A" : keys.has(teamBKey) ? "B" : "";
    if (!coachTeam) {
      continue;
    }

    const { scoreA, scoreB } = getGameTeamScores(game);

    if (scoreA === scoreB) {
      t += 1;
    } else if ((coachTeam === "A" && scoreA > scoreB) || (coachTeam === "B" && scoreB > scoreA)) {
      w += 1;
    } else {
      l += 1;
    }
  }

  return { w, l, t };
}

function getCoachTeamHistory(coachId) {
  return teams
    .filter((team) => team.coachId === coachId)
    .map((team) => ({ season: team.year, teamId: team.id, coachId }))
    .sort((a, b) => a.season - b.season);
}

function getCoachGameLogs(coachId) {
  const logs = [];
  for (const game of games) {
    const teamA = teams.find((team) => team.id === game.teamAId && team.year === game.season) || null;
    const teamB = teams.find((team) => team.id === game.teamBId && team.year === game.season) || null;
    const coachSlot = teamA?.coachId === coachId ? "A" : teamB?.coachId === coachId ? "B" : "";
    if (!coachSlot) {
      continue;
    }

    const { scoreA, scoreB } = getGameTeamScores(game);
    const teamName = coachSlot === "A" ? (teamA?.name || getTeamNameById(game.teamAId) || "Home") : (teamB?.name || getTeamNameById(game.teamBId) || "Away");
    const opponentName = coachSlot === "A" ? (teamB?.name || getTeamNameById(game.teamBId) || "Away") : (teamA?.name || getTeamNameById(game.teamAId) || "Home");
    const rf = coachSlot === "A" ? scoreA : scoreB;
    const ra = coachSlot === "A" ? scoreB : scoreA;
    const result = rf > ra ? "W" : rf < ra ? "L" : "T";

    logs.push({
      id: game.id,
      date: game.date,
      season: game.season,
      teamName,
      matchup: `${teamName} vs ${opponentName}`,
      result,
      rf,
      ra,
      fieldName: game.fieldName || "-",
    });
  }
  return logs.sort((a, b) => a.date.localeCompare(b.date));
}

function getCoachSeasonRows(coachLogs) {
  const grouped = new Map();
  for (const row of coachLogs) {
    const key = String(row.season);
    if (!grouped.has(key)) {
      grouped.set(key, {
        season: row.season,
        g: 0,
        w: 0,
        l: 0,
        t: 0,
        rf: 0,
        ra: 0,
      });
    }
    const agg = grouped.get(key);
    agg.g += 1;
    agg.rf += row.rf;
    agg.ra += row.ra;
    if (row.result === "W") {
      agg.w += 1;
    } else if (row.result === "L") {
      agg.l += 1;
    } else {
      agg.t += 1;
    }
  }

  return Array.from(grouped.values())
    .map((row) => ({
      ...row,
      avgRf: row.g ? (row.rf / row.g).toFixed(2) : "0.00",
      avgRa: row.g ? (row.ra / row.g).toFixed(2) : "0.00",
    }))
    .sort((a, b) => a.season - b.season);
}

function ensureCoachPanelEnhancements() {
  if (!coachPanelEl) {
    return { linkControls: null, linkSelect: null, linkStatus: null, gameLogBody: null };
  }

  let linkControls = coachPanelEl.querySelector("#coach-link-controls");
  if (!linkControls) {
    linkControls = document.createElement("div");
    linkControls.id = "coach-link-controls";
    linkControls.className = "filters-row";
    linkControls.innerHTML = `
      <label class="filter-control">
        Linked Player
        <select id="coach-linked-player-select"></select>
      </label>
      <button type="button" data-action="save-coach-player-link">Save Linked Player</button>
      <p id="coach-link-status" class="note"></p>
    `;
    coachPanelEl.insertBefore(linkControls, coachSummaryCardsEl || null);
  }

  let gameLogWrap = coachPanelEl.querySelector("#coach-game-log-wrap");
  if (!gameLogWrap) {
    const heading = document.createElement("h3");
    heading.id = "coach-game-log-title";
    heading.textContent = "Coach Game Logs";
    gameLogWrap = document.createElement("div");
    gameLogWrap.id = "coach-game-log-wrap";
    gameLogWrap.className = "leaderboard-table-wrap";
    gameLogWrap.innerHTML = `
      <table class="leaderboard-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Season</th>
            <th>Team</th>
            <th>Matchup</th>
            <th>Result</th>
            <th>Score</th>
            <th>Field</th>
          </tr>
        </thead>
        <tbody id="coach-game-log-body"></tbody>
      </table>
    `;
    if (coachSplitWrapEl && coachSplitWrapEl.parentElement === coachPanelEl) {
      coachPanelEl.insertBefore(heading, coachSplitWrapEl.nextSibling);
      coachPanelEl.insertBefore(gameLogWrap, heading.nextSibling);
    } else {
      coachPanelEl.appendChild(heading);
      coachPanelEl.appendChild(gameLogWrap);
    }
  }

  return {
    linkControls,
    linkSelect: coachPanelEl.querySelector("#coach-linked-player-select"),
    linkStatus: coachPanelEl.querySelector("#coach-link-status"),
    gameLogBody: coachPanelEl.querySelector("#coach-game-log-body"),
  };
}

function getInferredChampionCoachIds() {
  const winners = [];
  for (const season of seasons) {
    const mappings = teams
      .filter((team) => team.year === season.year && team.coachId)
      .map((team) => ({ season: team.year, teamId: team.id, coachId: team.coachId }));
    if (!mappings.length) {
      continue;
    }
    let bestPct = -1;
    let bestCoachId = "";
    for (const mapping of mappings) {
      const record = getCoachRecord(mapping.coachId, season.year);
      const gamesPlayed = record.w + record.l + record.t;
      const pct = gamesPlayed ? (record.w + record.t * 0.5) / gamesPlayed : 0;
      if (pct > bestPct) {
        bestPct = pct;
        bestCoachId = mapping.coachId;
      }
    }
    if (bestCoachId) {
      winners.push(bestCoachId);
    }
  }
  return winners;
}

function getPlayerAssignment(season, playerId) {
  return playerAssignments.find((entry) => entry.season === season && entry.playerId === playerId) || null;
}

function getHashPayload(prefix) {
  if (!location.hash.startsWith(prefix)) {
    return "";
  }
  return decodeURIComponent(location.hash.replace(prefix, ""));
}

function handleLeaderboardSortClick(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }
  const th = target.closest("th[data-sort]");
  if (!(th instanceof HTMLTableCellElement)) {
    return;
  }

  const nextKey = th.dataset.sort || "";
  if (!nextKey) {
    return;
  }

  if (leaderboardSortKey === nextKey) {
    leaderboardSortDir = leaderboardSortDir === "asc" ? "desc" : "asc";
  } else {
    leaderboardSortKey = nextKey;
    leaderboardSortDir = isTextSortKey(nextKey) ? "asc" : "desc";
  }

  updateLeaderboardSortUI();
  render();
}

function handleTeamRosterSortClick(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }
  const th = target.closest("th[data-sort]");
  if (!(th instanceof HTMLTableCellElement)) {
    return;
  }

  const nextKey = th.dataset.sort || "";
  if (!nextKey) {
    return;
  }

  if (teamRosterSortKey === nextKey) {
    teamRosterSortDir = teamRosterSortDir === "asc" ? "desc" : "asc";
  } else {
    teamRosterSortKey = nextKey;
    teamRosterSortDir = isTeamRosterTextSortKey(nextKey) ? "asc" : "desc";
  }

  updateTeamRosterSortUI();
  renderTeamPage();
}

function sortLeaderboardRows(rows) {
  const direction = leaderboardSortDir === "asc" ? 1 : -1;
  return rows.sort((a, b) => {
    const first = a[leaderboardSortKey];
    const second = b[leaderboardSortKey];

    if (isTextSortKey(leaderboardSortKey)) {
      const compare = String(first || "").localeCompare(String(second || ""), undefined, {
        sensitivity: "base",
      });
      if (compare !== 0) {
        return compare * direction;
      }
    } else {
      const one = Number(first);
      const two = Number(second);
      if (one !== two) {
        return (one - two) * direction;
      }
    }

    return a.fullName.localeCompare(b.fullName, undefined, { sensitivity: "base" });
  });
}

function updateLeaderboardSortUI() {
  if (!leaderboardHeadEl) {
    return;
  }
  const headers = Array.from(leaderboardHeadEl.querySelectorAll("th[data-sort]"));
  for (const header of headers) {
    const key = header.dataset.sort || "";
    header.classList.add("sortable");
    if (key === leaderboardSortKey) {
      header.dataset.sortDir = leaderboardSortDir;
      header.setAttribute("aria-sort", leaderboardSortDir === "asc" ? "ascending" : "descending");
    } else {
      header.dataset.sortDir = "";
      header.setAttribute("aria-sort", "none");
    }
  }
}

function sortTeamRosterRows(rows) {
  const direction = teamRosterSortDir === "asc" ? 1 : -1;
  return rows.sort((a, b) => {
    const first = a[teamRosterSortKey];
    const second = b[teamRosterSortKey];

    if (isTeamRosterTextSortKey(teamRosterSortKey)) {
      const compare = String(first || "").localeCompare(String(second || ""), undefined, {
        sensitivity: "base",
      });
      if (compare !== 0) {
        return compare * direction;
      }
    } else {
      const one = Number(first);
      const two = Number(second);
      if (one !== two) {
        return (one - two) * direction;
      }
    }

    return String(a.playerName || "").localeCompare(String(b.playerName || ""), undefined, { sensitivity: "base" });
  });
}

function updateTeamRosterSortUI() {
  if (!teamPageRosterHeadEl) {
    return;
  }
  const headers = Array.from(teamPageRosterHeadEl.querySelectorAll("th[data-sort]"));
  for (const header of headers) {
    const key = header.dataset.sort || "";
    header.classList.add("sortable");
    if (key === teamRosterSortKey) {
      header.dataset.sortDir = teamRosterSortDir;
      header.setAttribute("aria-sort", teamRosterSortDir === "asc" ? "ascending" : "descending");
    } else {
      header.dataset.sortDir = "";
      header.setAttribute("aria-sort", "none");
    }
  }
}

function isTextSortKey(key) {
  return key === "fullName" || key === "teams";
}

function isTeamRosterTextSortKey(key) {
  return key === "playerName";
}

function initializeAdminAccess() {
  if (!isAdminPage) {
    isAdminUnlocked = false;
    inputOpen = false;
    manageOpen = false;
    syncAdminVisibility();
    return;
  }

  isAdminUnlocked = sessionStorage.getItem(ADMIN_UNLOCK_KEY) === "1";
  if (adminGateEl) {
    adminGateEl.hidden = isAdminUnlocked;
    adminGateEl.style.display = isAdminUnlocked ? "none" : "grid";
  }

  adminGateFormEl?.addEventListener("submit", (event) => {
    event.preventDefault();
    const typed = adminPasscodeEl?.value?.toString().trim().toLowerCase() || "";
    if (typed !== ADMIN_PASSCODE.toLowerCase()) {
      adminGateErrorEl.textContent = "Incorrect passcode.";
      return;
    }

    sessionStorage.setItem(ADMIN_UNLOCK_KEY, "1");
    isAdminUnlocked = true;
    adminGateEl.hidden = true;
    adminGateEl.style.display = "none";
    adminGateErrorEl.textContent = "";
    if (adminPasscodeEl) {
      adminPasscodeEl.value = "";
    }
    syncAdminVisibility();
  });

  syncAdminVisibility();
}

function initializeManagePageSelect() {
  if (!managePageSelectEl) {
    return;
  }

  if (isTeamsOnlyPage) {
    managePageSelectEl.value = "teams";
  } else if (isPlayersOnlyPage) {
    managePageSelectEl.value = "players";
  } else if (isFieldsOnlyPage) {
    managePageSelectEl.value = "fields";
  } else if (isCoachesOnlyPage) {
    managePageSelectEl.value = "coaches";
  } else if (isOnboardingOnlyPage) {
    managePageSelectEl.value = "onboarding";
  } else {
    managePageSelectEl.value = "admin";
  }

  managePageSelectEl.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement)) {
      return;
    }
    if (target.value === "teams") {
      location.href = "teams.html";
      return;
    }
    if (target.value === "players") {
      location.href = "players.html";
      return;
    }
    if (target.value === "fields") {
      location.href = "fields.html";
      return;
    }
    if (target.value === "coaches") {
      location.href = "coaches.html";
      return;
    }
    if (target.value === "onboarding") {
      location.href = "onboarding.html";
      return;
    }
    location.href = "admin.html";
  });
}

function canUseAdminActions() {
  return isAdminPage && isAdminUnlocked;
}

function syncPanels() {
  syncAdminVisibility();
}

function syncAdminVisibility() {
  const allowAdmin = canUseAdminActions();

  if (toggleInputBtn) {
    toggleInputBtn.hidden = !isAdminPage || isManageOnlyPage;
    toggleInputBtn.disabled = !allowAdmin;
    if (isAdminPage && !isManageOnlyPage && !isAdminStatsPage && allowAdmin) {
      toggleInputBtn.textContent = inputOpen ? "Close Input Box Score" : "Input Box Score";
    } else {
      toggleInputBtn.textContent = "Input Box Score";
    }
  }

  if (toggleManageBtn) {
    toggleManageBtn.hidden = !isAdminPage;
    toggleManageBtn.disabled = !allowAdmin;
  }

  if (manageMenuEl) {
    manageMenuEl.hidden = !isAdminPage;
  }

  if (adminPageLinkEl) {
    if (isAdminPage) {
      adminPageLinkEl.textContent = "Public Dashboard";
      adminPageLinkEl.setAttribute("href", "index.html");
    } else {
      adminPageLinkEl.textContent = "Admin Page";
      adminPageLinkEl.setAttribute("href", "admin.html");
    }
  }

  if (!allowAdmin) {
    inputOpen = false;
    manageOpen = false;
  }

  if (isAdminPage && allowAdmin && !isManageOnlyPage) {
    manageOpen = false;
  }

  if (isManageOnlyPage && allowAdmin) {
    inputOpen = false;
    manageOpen = true;
  }

  if (inputPanelEl) {
    inputPanelEl.hidden = !allowAdmin || !inputOpen || isManageOnlyPage;
  }
  if (managePanelEl) {
    managePanelEl.hidden = !allowAdmin || !manageOpen || (isAdminPage && !isManageOnlyPage);
  }
  if (gamesPanelEl) {
    if (isAdminStatsPage) {
      gamesPanelEl.hidden = !allowAdmin;
    } else {
      gamesPanelEl.hidden = !allowAdmin || isManageOnlyPage || (isAdminPage && !isManageOnlyPage);
    }
  }
  if (heroSectionEl) {
    heroSectionEl.hidden = isManageOnlyPage;
  }
  if (controlsSectionEl) {
    controlsSectionEl.hidden = isManageOnlyPage;
  }
  if (summaryPanelEl) {
    summaryPanelEl.hidden = isManageOnlyPage || (isAdminPage && !isAdminStatsPage);
  }
  if (standingsPanelEl) {
    standingsPanelEl.hidden = isManageOnlyPage || (isAdminPage && !isAdminStatsPage) || scope === "all-time";
  }
  if (publicDirectoryPanelEl) {
    publicDirectoryPanelEl.hidden = isAdminPage;
  }
  if (leaderboardPanelEl) {
    if (isAdminStatsPage) {
      leaderboardPanelEl.hidden = false;
    } else {
      leaderboardPanelEl.hidden = isManageOnlyPage || (isAdminPage && !isManageOnlyPage);
    }
  }
  if (recentActionsPanelEl) {
    recentActionsPanelEl.hidden =
      !allowAdmin || !isAdminPage || isManageOnlyPage || isAdminStatsPage || inputOpen;
  }

  const viewingPlayerFromHash = location.hash.startsWith("#player/");
  const viewingCoachFromHash = location.hash.startsWith("#coach/");
  if (playerPanelEl && isManageOnlyPage && !viewingPlayerFromHash) {
    playerPanelEl.hidden = true;
  }
  if (coachPanelEl && isManageOnlyPage && !viewingCoachFromHash) {
    coachPanelEl.hidden = true;
  }

  if (teamsCardEl) {
    teamsCardEl.hidden = isPlayersOnlyPage || isFieldsOnlyPage || isCoachesOnlyPage || isOnboardingOnlyPage;
  }
  if (playersCardEl) {
    playersCardEl.hidden = isTeamsOnlyPage || isFieldsOnlyPage || isCoachesOnlyPage || isOnboardingOnlyPage;
  }
  if (fieldsCardEl) {
    fieldsCardEl.hidden = isTeamsOnlyPage || isPlayersOnlyPage || isCoachesOnlyPage || isOnboardingOnlyPage;
  }
  if (coachesCardEl) {
    coachesCardEl.hidden = isTeamsOnlyPage || isPlayersOnlyPage || isFieldsOnlyPage || isOnboardingOnlyPage;
  }
  if (onboardingCardEl) {
    onboardingCardEl.hidden = !isOnboardingOnlyPage;
  }

  if (isAdminStatsPage) {
    inputOpen = false;
    manageOpen = false;
    if (inputPanelEl) {
      inputPanelEl.hidden = true;
    }
    if (managePanelEl) {
      managePanelEl.hidden = true;
    }
    if (toggleInputBtn) {
      toggleInputBtn.hidden = true;
    }
    if (manageMenuEl) {
      manageMenuEl.hidden = true;
    }
  }
}

function hydrateFromApi() {
  fetch(API_PATH, { cache: "no-store" })
    .then((response) => (response.ok ? response.json() : null))
    .then((payload) => {
      if (!payload) {
        return;
      }

      games = Array.isArray(payload.games) ? payload.games.map(normalizeGame) : games;
      players = Array.isArray(payload.players)
        ? payload.players.map(normalizePlayer).filter((p) => p.firstName && p.lastName)
        : players;
      teams = Array.isArray(payload.teams)
        ? payload.teams.map(normalizeTeam).filter((t) => t.name)
        : teams;
      fields = Array.isArray(payload.fields)
        ? payload.fields.map(normalizeField).filter((f) => f.name)
        : fields;
      coaches = Array.isArray(payload.coaches)
        ? payload.coaches.map(normalizeCoach).filter((c) => c.firstName && c.lastName)
        : coaches;
      seasons = Array.isArray(payload.seasons) ? payload.seasons.map(normalizeSeason) : seasons;
      seasonTeamCoaches = Array.isArray(payload.seasonTeamCoaches)
        ? payload.seasonTeamCoaches.map(normalizeSeasonTeamCoach)
        : seasonTeamCoaches;
      playerAssignments = Array.isArray(payload.playerAssignments)
        ? payload.playerAssignments.map(normalizePlayerAssignment)
        : playerAssignments;
      actionLog = Array.isArray(payload.actionLog) ? payload.actionLog.map(normalizeActionLogEntry) : actionLog;

      ensureDefaults();
      hasApiBackend = true;
      saveAll();

      renderSeasonSelectors();
      renderTeamOptions();
      renderFieldOptions();
      renderTeamsList();
      renderPlayersList();
      renderFieldsList();
      renderCoachesList();
      renderOnboarding();
      syncLeaderboardSplitValueOptions();
      clearLineupRows();
      refreshTeamTitles();
      render();
    })
    .catch(() => {
      // local-only mode
    });
}

function scheduleApiSync() {
  if (!hasApiBackend) {
    return;
  }
  if (syncTimer) {
    window.clearTimeout(syncTimer);
  }
  syncTimer = window.setTimeout(() => {
    syncTimer = null;
    persistToApi();
  }, 100);
}

function persistToApi() {
  fetch(API_PATH, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      games,
      players,
      teams,
      fields,
      coaches,
      seasons,
      seasonTeamCoaches,
      playerAssignments,
      actionLog,
    }),
  }).catch(() => {
    // local fallback
  });
}

function saveAll(savedEntity = "") {
  localStorage.setItem(STORAGE_KEY_GAMES, JSON.stringify(games));
  localStorage.setItem(STORAGE_KEY_PLAYERS, JSON.stringify(players));
  localStorage.setItem(STORAGE_KEY_TEAMS, JSON.stringify(teams));
  localStorage.setItem(STORAGE_KEY_FIELDS, JSON.stringify(fields));
  localStorage.setItem(STORAGE_KEY_COACHES, JSON.stringify(coaches));
  localStorage.setItem(STORAGE_KEY_SEASONS, JSON.stringify(seasons));
  localStorage.setItem(STORAGE_KEY_TEAM_COACHES, JSON.stringify(seasonTeamCoaches));
  localStorage.setItem(STORAGE_KEY_ASSIGNMENTS, JSON.stringify(playerAssignments));
  localStorage.setItem(STORAGE_KEY_ACTION_LOG, JSON.stringify(actionLog));
  scheduleApiSync();
  if (savedEntity) {
    showSuccessMessage(`This ${savedEntity} was saved correctly.`);
  }
}

function showSuccessMessage(message) {
  if (!message) {
    return;
  }
  if (!successBannerEl) {
    successBannerEl = document.createElement("p");
    successBannerEl.className = "success-banner";
    successBannerEl.setAttribute("role", "status");
    successBannerEl.setAttribute("aria-live", "polite");
    document.body.appendChild(successBannerEl);
  }
  successBannerEl.textContent = message;
  successBannerEl.classList.add("visible");
  if (successTimer) {
    window.clearTimeout(successTimer);
  }
  successTimer = window.setTimeout(() => {
    if (!successBannerEl) {
      return;
    }
    successBannerEl.classList.remove("visible");
  }, 2400);
}

function loadArray(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function recordAction(action, details = "", season = activeSeason) {
  actionLog.unshift({
    id: crypto.randomUUID(),
    at: new Date().toISOString(),
    season: Number.isInteger(Number(season)) ? Number(season) : activeSeason,
    action: String(action || "").trim(),
    details: String(details || "").trim(),
  });
  if (actionLog.length > 500) {
    actionLog = actionLog.slice(0, 500);
  }
}

function normalizeGame(raw) {
  return {
    id: raw?.id ? String(raw.id) : crypto.randomUUID(),
    date: raw?.date ? String(raw.date) : "",
    season: Number(raw?.season) || CURRENT_YEAR,
    teamAId: raw?.teamAId ? String(raw.teamAId) : "",
    teamBId: raw?.teamBId ? String(raw.teamBId) : "",
    scoreA: Number(raw?.scoreA),
    scoreB: Number(raw?.scoreB),
    fieldName: raw?.fieldName ? String(raw.fieldName) : "",
    players: Array.isArray(raw?.players)
      ? raw.players.map(normalizeLine).filter((line) => line.firstName && line.lastName)
      : [],
  };
}

function normalizeLine(raw) {
  return {
    playerId: raw?.playerId ? String(raw.playerId) : "",
    teamSlot: raw?.teamSlot === "B" ? "B" : "A",
    teamId: raw?.teamId ? String(raw.teamId) : "",
    firstName: raw?.firstName ? String(raw.firstName).trim() : "",
    lastName: raw?.lastName ? String(raw.lastName).trim() : "",
    ab: Number(raw?.ab) || 0,
    singles: Number(raw?.singles) || 0,
    doubles: Number(raw?.doubles) || 0,
    triples: Number(raw?.triples) || 0,
    hr: Number(raw?.hr) || 0,
    bb: Number(raw?.bb) || 0,
    sf: Number(raw?.sf) || 0,
    rbi: Number(raw?.rbi) || 0,
    runs: Number(raw?.runs) || 0,
  };
}

function normalizePlayer(raw) {
  if (raw?.firstName && raw?.lastName) {
    return {
      id: raw?.id ? String(raw.id) : crypto.randomUUID(),
      firstName: String(raw.firstName).trim(),
      lastName: String(raw.lastName).trim(),
      coachId: raw?.coachId ? String(raw.coachId) : "",
    };
  }

  const legacyName = raw?.name ? String(raw.name).trim() : "";
  const [firstName = "", ...rest] = legacyName.split(/\s+/);
  return {
    id: raw?.id ? String(raw.id) : crypto.randomUUID(),
    firstName,
    lastName: rest.join(" "),
    coachId: raw?.coachId ? String(raw.coachId) : "",
  };
}

function normalizeCoach(raw) {
  return {
    id: raw?.id ? String(raw.id) : crypto.randomUUID(),
    firstName: raw?.firstName ? String(raw.firstName).trim() : "",
    lastName: raw?.lastName ? String(raw.lastName).trim() : "",
    playerId: raw?.playerId ? String(raw.playerId) : "",
  };
}

function normalizeTeam(raw) {
  return {
    id: raw?.id ? String(raw.id) : crypto.randomUUID(),
    name: raw?.name ? String(raw.name).trim() : "",
    draftPosition: raw?.draftPosition ? String(raw.draftPosition).trim() : "",
    division: normalizeDivision(raw?.division),
    coachId: raw?.coachId ? String(raw.coachId) : "",
    year: Number(raw?.year) || CURRENT_YEAR,
  };
}

function normalizeField(raw) {
  return {
    id: raw?.id ? String(raw.id) : crypto.randomUUID(),
    name: raw?.name ? String(raw.name).trim() : "",
    infieldSize: raw?.infieldSize === "Small" ? "Small" : "Big",
    fence: raw?.fence === "Yes" ? "Yes" : "No",
  };
}

function normalizeSeason(raw) {
  return {
    year: Number(raw?.year) || CURRENT_YEAR,
  };
}

function normalizeSeasonTeamCoach(raw) {
  return {
    season: Number(raw?.season) || CURRENT_YEAR,
    teamId: raw?.teamId ? String(raw.teamId) : "",
    coachId: raw?.coachId ? String(raw.coachId) : "",
  };
}

function normalizePlayerAssignment(raw) {
  return {
    season: Number(raw?.season) || CURRENT_YEAR,
    playerId: raw?.playerId ? String(raw.playerId) : "",
    teamId: raw?.teamId ? String(raw.teamId) : "",
    round: Number(raw?.round) || 1,
    pickInRound: Number(raw?.pickInRound) || 1,
    overall: Number(raw?.overall) || 1,
  };
}

function normalizeActionLogEntry(raw) {
  return {
    id: raw?.id ? String(raw.id) : crypto.randomUUID(),
    at: raw?.at ? String(raw.at) : new Date(0).toISOString(),
    season: Number(raw?.season) || CURRENT_YEAR,
    action: raw?.action ? String(raw.action).trim() : "",
    details: raw?.details ? String(raw.details).trim() : "",
  };
}

function sortPeopleByName(a, b) {
  const last = a.lastName.localeCompare(b.lastName);
  if (last !== 0) {
    return last;
  }
  return a.firstName.localeCompare(b.firstName);
}

function sortAssignments(a, b) {
  if (a.season !== b.season) {
    return a.season - b.season;
  }
  if (a.teamId !== b.teamId) {
    return a.teamId.localeCompare(b.teamId);
  }
  if (a.round !== b.round) {
    return a.round - b.round;
  }
  if (a.pickInRound !== b.pickInRound) {
    return a.pickInRound - b.pickInRound;
  }
  return a.overall - b.overall;
}

function getTeamNameById(teamId) {
  return teams.find((team) => team.id === teamId)?.name || "";
}

function getFieldByName(fieldName) {
  const typed = String(fieldName || "").trim().toLowerCase();
  if (!typed) {
    return null;
  }
  return fields.find((field) => String(field.name || "").trim().toLowerCase() === typed) || null;
}

function getPlayerById(playerId) {
  return players.find((player) => player.id === playerId) || null;
}

function findPlayerFromTypedName(value) {
  const typed = normalizeSearchText(value);
  if (!typed) {
    return null;
  }
  return getRankedMatches(players, (player) => getPlayerFullName(player), typed)[0] || null;
}

function getCoachById(coachId) {
  return coaches.find((coach) => coach.id === coachId) || null;
}

function getCoachNameById(coachId) {
  const coach = getCoachById(coachId);
  return coach ? getCoachFullName(coach) : "";
}

function getPlayerFullName(player) {
  return `${player.firstName} ${player.lastName}`.trim();
}

function getCoachFullName(coach) {
  return `${coach.firstName} ${coach.lastName}`.trim();
}

function normalizeSearchText(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ");
}

function getMatchRank(label, query) {
  if (!query || !label) {
    return 99;
  }
  if (label === query) {
    return 0;
  }
  if (label.startsWith(query)) {
    return 1;
  }
  const words = label.split(" ");
  if (words.some((word) => word.startsWith(query))) {
    return 2;
  }
  if (label.includes(query)) {
    return 3;
  }
  return 99;
}

function getRankedMatches(items, labelFn, query) {
  const normalizedQuery = normalizeSearchText(query);
  return [...items]
    .map((item) => ({ item, label: normalizeSearchText(labelFn(item)) }))
    .map((entry) => ({ ...entry, rank: getMatchRank(entry.label, normalizedQuery) }))
    .filter((entry) => entry.rank < 99)
    .sort((a, b) => {
      if (a.rank !== b.rank) {
        return a.rank - b.rank;
      }
      return a.label.localeCompare(b.label, undefined, { sensitivity: "base" });
    })
    .map((entry) => entry.item);
}

function getYear(value) {
  const parsed = new Date(String(value || "") + "T00:00:00");
  if (Number.isNaN(parsed.getTime())) {
    return activeSeason;
  }
  return parsed.getFullYear();
}

function rate(numerator, denominator) {
  if (!denominator) {
    return ".000";
  }
  return (numerator / denominator).toFixed(3).replace(/^0/, "");
}

function addRates(a, b) {
  return (Number(a) + Number(b)).toFixed(3).replace(/^0/, "");
}

function ratePct(value) {
  if (!Number.isFinite(value)) {
    return ".000";
  }
  return value.toFixed(3).replace(/^0/, "");
}

function emptyStanding(teamId) {
  return { teamId, g: 0, w: 0, l: 0, t: 0, rf: 0, ra: 0 };
}

function standingPct(row) {
  const games = row.w + row.l + row.t;
  return games ? (row.w + row.t * 0.5) / games : 0;
}

function shortDate(value) {
  const parsed = new Date(String(value) + "T00:00:00");
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }
  return parsed.toLocaleDateString(undefined, {
    month: "numeric",
    day: "numeric",
    year: "2-digit",
  });
}

function formatActionTime(value) {
  const parsed = new Date(String(value || ""));
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }
  return parsed.toLocaleString(undefined, {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}
