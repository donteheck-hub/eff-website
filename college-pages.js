/* College presentation templates only. No requests to player, standings,
   schedule or playoff APIs. Nothing is imported from the Main League data. */
(() => {
  'use strict';

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function seedLine(seed) {
    const row = el('div', 'playoff-team-line playoff-team-tbd');
    row.append(el('span','playoff-seed',seed ? String(seed) : '—'),
      el('span','playoff-team-logo-placeholder'),el('strong','','TBD'),el('em','','—'));
    return row;
  }
  function matchup(first, second, extra = '') {
    const node = el('div', 'playoff-matchup ' + extra);
    node.append(seedLine(first),seedLine(second));
    return node;
  }
  function conferenceSide(conference, side) {
    const panel = el('div','playoff-conference-side playoff-side-' + side);
    const head = el('div','playoff-conference-heading');
    head.append(el('span','',conference.toUpperCase()),el('h3','',conference + ' Conference'));
    const rounds = el('div','playoff-rounds-grid');
    const templates = [
      ['wildcard','Wild Card',[[2,7],[3,6],[4,5]]],
      ['divisional','Divisional',[[1,null],[null,null]]],
      ['conference','Conference Championship',[[null,null]]]
    ];
    for (const [id,title,slots] of templates) {
      const round = el('div','playoff-round playoff-round-' + id);
      const content = el('div','playoff-round-content' + (id==='wildcard'?'':' playoff-round-centered'));
      for (const [a,b] of slots) content.append(matchup(a,b,id==='conference'?'playoff-conference-final':''));
      round.append(el('div','playoff-round-label',title),content);
      rounds.append(round);
    }
    panel.append(head,rounds);
    return panel;
  }
  function renderBracket() {
    const grid = el('div','playoff-master-grid');
    const center = el('div','playoff-championship-center');
    const card = el('div','playoff-championship-card');
    card.append(el('span','playoff-trophy','🏆'),el('h3','','Season 1 Final'),
      seedLine(null),el('div','playoff-final-vs','VS'),seedLine(null));
    center.append(el('div','playoff-championship-label','CFF Championship'),card);
    grid.append(conferenceSide('Atlantic','left'),center,conferenceSide('Pacific','right'));
    document.getElementById('cffPlayoffBracket').append(grid);
  }

  // Use the Main League's stat table structure without any player or stat rows.
  const positions = [
    ['Quarterback',['YDS','CMP','ATT','C%','TDs','INT','SCK','3RD','4TH','SNAP']],
    ['Runningback',['YDS','Y/A','ATT','TD','FUM','1ST','3RD','4TH','SNAP']],
    ['Center',['SCKA','PRSA','RYDS','SNAP']],
    ['Tight End',['YDS','REC','TRGT','TD','YAC','1ST','3RD','4TH','SNAP']],
    ['Wide Receiver',['YDS','REC','TRGT','TD','YAC','1ST','3RD','4TH','SNAP']],
    ['Defensive End',['SCK','SCKY','TCK','TFL','QBH','PRS','SFTY','TD','RUSH','SNAP']],
    ['Defensive Back',['INT','TCK','PK6','TRGT','CA','CA%','YDA','TDA','SNAP']],
    ['Kicker',['FG%','MADE','ATT','LONG']]
  ];
  const tabs = document.getElementById('cffStatsTabs');
  const head = document.getElementById('cffStatsTableHead');
  const body = document.getElementById('cffStatsTableBody');
  const search = document.getElementById('cffPlayerSearch');
  const season = document.getElementById('cffSeasonStats');
  const alltime = document.getElementById('cffAllTimeStats');
  const tabButtons = [];
  let activePosition = 0;
  let mode = 'season';
  let sortColumn = 'PTS';
  let ascending = false;

  function renderStatsMessage() {
    const message = search.value.trim()
      ? 'No matching college players. College stats are not connected.'
      : 'No ' + (mode === 'season' ? 'Season 1' : 'All Time') + ' college stats available yet.';
    const row = el('tr');
    const cell = el('td','status-cell',message);
    cell.colSpan = 4 + positions[activePosition][1].length;
    row.append(cell);
    body.replaceChildren(row);
  }
  function renderStats() {
    const [title,columns] = positions[activePosition];
    document.getElementById('cffStatsSeasonLabel').textContent = mode === 'season' ? 'CFF SEASON 1' : 'CFF ALL TIME';
    document.getElementById('cff-stats-title').textContent = title + ' Stats';
    tabButtons.forEach((button,i) => {
      button.classList.toggle('active',i===activePosition);
      button.setAttribute('aria-pressed',String(i===activePosition));
    });
    for (const [button,active] of [[season,mode==='season'],[alltime,mode==='alltime']]) {
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',String(active));
    }
    const row = el('tr');
    ['#','TM','Username','PTS',...columns].forEach(label => {
      const cell = el('th',label==='#'?'stats-rank-header':'');
      cell.scope = 'col';
      if (label==='#') cell.textContent=label;
      else {
        const active=label===sortColumn;
        const button=el('button','stats-column-sort'+(active?' active':''),label+(active?(ascending?' ↑':' ↓'):''));
        button.type='button';
        cell.setAttribute('aria-sort',active?(ascending?'ascending':'descending'):'none');
        button.addEventListener('click',()=> {
          if (sortColumn===label) ascending=!ascending;
          else {sortColumn=label;ascending=false;}
          renderStats();
          const next=[...head.querySelectorAll('button')].find(b=>b.textContent.startsWith(label+' ')||b.textContent===label);
          next?.focus();
        });
        cell.append(button);
      }
      row.append(cell);
    });
    head.replaceChildren(row);
    renderStatsMessage();
  }
  positions.forEach(([title],index)=> {
    const button=el('button','stats-tab',title);
    button.type='button';
    button.addEventListener('click',()=> {
      activePosition=index;sortColumn='PTS';ascending=false;search.value='';renderStats();
    });
    tabButtons.push(button);
    tabs.append(button);
  });
  season.addEventListener('click',()=> {mode='season';renderStats();});
  alltime.addEventListener('click',()=> {mode='alltime';renderStats();});
  search.addEventListener('input',renderStatsMessage);
  renderBracket();
  renderStats();
})();
