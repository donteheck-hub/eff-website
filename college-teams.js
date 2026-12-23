/* CFF Season 1 teams are a fixed snapshot of the 24 EFF Season 4 franchises.
   They do not read or depend on Main League standings, division configuration,
   roster APIs or future franchise changes. Only college results will fill records. */
(() => {
  'use strict';

  const divisions = 
[
  {
    "id": "colonial",
    "name": "Colonial Division",
    "conference": "Atlantic",
    "teams": [
      {
        "name": "Baltimore Bats",
        "logo": "assets/college/logos/baltimore-bats.png",
        "fallbacks": [
          "/assets/logos/baltimore-bats.png",
          "https://drive.google.com/thumbnail?id=1PjOkfPtk1-2vqGIFcfPt0I2p8tmmspNf&sz=w1000"
        ]
      },
      {
        "name": "Atlantis Tridents",
        "logo": "https://drive.google.com/thumbnail?id=1jvkPiVoLhizqMKzeDgc0R3OFncn9zvi_&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "Montreal Angels",
        "logo": "https://drive.google.com/thumbnail?id=10nP9qF49vm-h5aHquZg-ZvanKsrqn-G_&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "Boston Snowmen",
        "logo": "assets/college/logos/boston-snowmen.png",
        "fallbacks": [
          "/assets/logos/boston-snowmen.png",
          "https://raw.githubusercontent.com/dontecheck-hub/eff-website/main/assets/logos/boston-snowmen.png"
        ]
      },
      {
        "name": "Philadelphia Liberties",
        "logo": "assets/college/logos/philadelphia-liberties.png",
        "fallbacks": [
          "/assets/logos/philadelphia-liberties.png",
          "https://raw.githubusercontent.com/dontecheck-hub/eff-website/main/assets/logos/philadelphia-liberties.png"
        ]
      },
      {
        "name": "Winchester Widows",
        "logo": "assets/college/logos/winchester-widows.png",
        "fallbacks": [
          "/assets/logos/winchester-widows.png",
          "https://raw.githubusercontent.com/dontecheck-hub/eff-website/main/assets/logos/winchester-widows.png"
        ]
      }
    ]
  },
  {
    "id": "gulf",
    "name": "Gulf Division",
    "conference": "Atlantic",
    "teams": [
      {
        "name": "Alabama Black Bears",
        "logo": "https://drive.google.com/thumbnail?id=1lmlKE-QK-i4g7LNammCG9f2XQvG7B1wC&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "Birmingham Bluebirds",
        "logo": "https://drive.google.com/thumbnail?id=1JHHaS9AgRGg67yjDiNhszK8GW77SsKHh&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "Nashville Nightmares",
        "logo": "https://drive.google.com/thumbnail?id=1vxnBsI-Idc4XC8KNSGW5mUa1U8Qp_k7f&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "Miami Sunshines",
        "logo": "https://drive.google.com/thumbnail?id=1XT8EPAEMMZHmgGro4-aYX7Orp2UE6Nd9&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "Culican Red Devils",
        "logo": "https://drive.google.com/thumbnail?id=1geQIoN7YXQg9jr1kcXz2wNNQtqklFpf2&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "Houston Hornets",
        "logo": "https://drive.google.com/thumbnail?id=1qKF8UCYVEw97v9smI7-80auCHZXhvFhY&sz=w1000",
        "fallbacks": []
      }
    ]
  },
  {
    "id": "cascade",
    "name": "Cascade Division",
    "conference": "Pacific",
    "teams": [
      {
        "name": "Anchorage Polar Bears",
        "logo": "https://drive.google.com/thumbnail?id=15vj8_WN8U5-K4298P8ufbDcLLXNvAUEI&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "Colorado Blizzards",
        "logo": "https://drive.google.com/thumbnail?id=1e06HQqCCDF5rYEuVuVNPZu4HbBwNBVBv&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "Nebraska Sabertooths",
        "logo": "https://drive.google.com/thumbnail?id=1zBGodRI5-Y3p3Y4IfNIFXwJEl6C4OVS1&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "Minnesota Huskies",
        "logo": "assets/college/logos/minnesota-huskies.png",
        "fallbacks": [
          "/assets/logos/minnesota-huskies.png",
          "https://raw.githubusercontent.com/dontecheck-hub/eff-website/main/assets/logos/minnesota-huskies.png"
        ]
      },
      {
        "name": "Fairbank Reindeers",
        "logo": "assets/college/logos/fairbank-reindeers.png",
        "fallbacks": [
          "/assets/logos/fairbank-reindeers.png",
          "https://raw.githubusercontent.com/dontecheck-hub/eff-website/main/assets/logos/fairbank-reindeers.png"
        ]
      },
      {
        "name": "Rushmore Rhinos",
        "logo": "assets/college/logos/rushmore-rhinos.png",
        "fallbacks": [
          "/assets/logos/rushmore-rhinos.png",
          "https://raw.githubusercontent.com/dontecheck-hub/eff-website/main/assets/logos/rushmore-rhinos.png"
        ]
      }
    ]
  },
  {
    "id": "sunset",
    "name": "Sunset Division",
    "conference": "Pacific",
    "teams": [
      {
        "name": "Los Angeles Tigers",
        "logo": "https://drive.google.com/thumbnail?id=127Gbj8jj0c6oRv5r_5MU6lnUmE4i_KwK&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "San Diego Cruisers",
        "logo": "https://drive.google.com/thumbnail?id=1IAMLM8lMpjzNJI7YpaE34X5m4rDSOhxD&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "Glendale Ghosts",
        "logo": "https://drive.google.com/thumbnail?id=1WdWW-xgncxklFNmcT6V0S1aw3bj0wBzx&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "Roblox Warriors",
        "logo": "https://drive.google.com/thumbnail?id=1juqCz_u3SsjSwcoOiBj9KdnITVnxRZ01&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "San Francisco Comets",
        "logo": "https://drive.google.com/thumbnail?id=1AMKV06nT-dya7yxUke1zYwRYwmRc43PB&sz=w1000",
        "fallbacks": []
      },
      {
        "name": "Seattle Evergreens",
        "logo": "https://drive.google.com/thumbnail?id=1SX7bQChsVzGLgmojKp5BPuZFDQbk5J-v&sz=w1000",
        "fallbacks": []
      }
    ]
  }
];

  const conferences = ['Atlantic', 'Pacific'];
  const getDivisions = conference => divisions.filter(division => division.conference === conference);

  function el(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function logo(team, className) {
    const wrapper = el('span', className);
    const image = el('img');
    const fallback = el('span', 'cff-logo-initials', team.name.split(/\s+/).map(word => word[0]).join(''));
    const sources = [...new Set([team.logo, ...team.fallbacks])];
    let index = 0;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('error', () => {
      index += 1;
      if (index < sources.length) image.src = sources[index];
      else {
        image.hidden = true;
        fallback.hidden = false;
      }
    });
    fallback.hidden = true;
    wrapper.append(image, fallback);
    image.src = sources[index];
    return wrapper;
  }

  function divisionLogo(division) {
    const img = el('img');
    img.src = 'assets/logos/' + division.id + '-division.png';
    img.alt = '';
    img.loading = 'lazy';
    img.addEventListener('error', () => { img.hidden = true; });
    return img;
  }

  function conferenceLogo(conference) {
    const img = el('img');
    img.src = 'assets/logos/' + conference + ' Conference.png';
    img.alt = '';
    img.loading = 'lazy';
    img.addEventListener('error', () => { img.hidden = true; });
    return img;
  }

  let previousTeamCard = null;
  function openTeamDetail(team, division, card) {
    previousTeamCard = card;
    const panel = document.getElementById('cffTeamDetail');
    const name = document.getElementById('cffTeamDetailName');
    document.getElementById('cffTeamsHeading').hidden = true;
    document.getElementById('cffTeams').hidden = true;
    name.textContent = team.name;
    document.getElementById('cffTeamDetailLogo').replaceChildren(logo(team, 'cff-detail-logo'));
    document.getElementById('cffTeamDetailRecord').textContent = division.name + ' · ' + division.conference + ' Conference';
    panel.hidden = false;
    panel.classList.add('active');
    window.scrollTo({top:0,behavior:'auto'});
    name.focus({preventScroll:true});
  }

  function closeTeamDetail() {
    const panel = document.getElementById('cffTeamDetail');
    panel.hidden = true;
    panel.classList.remove('active');
    document.getElementById('cffTeamsHeading').hidden = false;
    document.getElementById('cffTeams').hidden = false;
    if (previousTeamCard) previousTeamCard.focus();
  }

  function heading(conference) {
    const head = el('div', 'section-subtitle cff-conference-title');
    const copy = el('div');
    copy.append(el('span', 'cff-conference-label', conference.toUpperCase()), el('h3', '', conference + ' Conference'));
    head.append(conferenceLogo(conference), copy);
    return head;
  }

  function renderHome() {
    const container = document.getElementById('cffHomeConferences');
    for (const conference of conferences) {
      const groups = getDivisions(conference);
      const card = el('article', 'conference-card cff-conference-card');
      const title = el('h3', '', conference + ' Conference');
      const count = groups.reduce((total, group) => total + group.teams.length, 0);
      const meta = el('p', '', count + ' teams · ' + groups.map(group => group.name).join(' · '));
      const logos = el('div', 'cff-conference-logos');
      for (const group of groups) {
        for (const team of group.teams) logos.append(logo(team, 'cff-conference-logo'));
      }
      const view = el('a', 'secondary-button', 'View Standings');
      view.href = '#standings';
      card.append(title, meta, logos, view);
      container.append(card);
    }
  }

  function renderTeams() {
    const container = document.getElementById('cffTeams');
    for (const conference of conferences) {
      const section = el('section', 'cff-team-conference');
      section.append(heading(conference));
      const grid = el('div', 'team-grid');
      for (const division of getDivisions(conference)) {
        const header = el('div', 'division-team-heading');
        const copy = el('div');
        copy.append(el('span', '', conference.toUpperCase()), el('h4', '', division.name));
        header.append(divisionLogo(division), copy);
        grid.append(header);
        for (const team of division.teams) {
          const card = el('button', 'team-card team-card-button cff-team-card');
          card.type = 'button';
          card.append(logo(team, 'cff-team-logo'), el('h4', '', team.name),
            el('div', 'team-meta', division.name), el('div', 'team-record', '—'),
            el('div', 'team-view-link', 'View Roster & Schedule →'));
          card.addEventListener('click', () => openTeamDetail(team, division, card));
          grid.append(card);
        }
      }
      section.append(grid);
      container.append(section);
    }
  }

  function renderStandings() {
    const container = document.getElementById('cffStandings');
    const headers = ['Rank', 'Team', 'Rec', 'Division Rec', 'Conf Rec', 'PF', 'PA', 'PD', 'Streak'];

    for (const conference of conferences) {
      const card = el('section', 'standings-card cff-table-card');
      const header = el('div', 'standings-header');
      const copy = el('div');
      copy.append(el('span', '', 'CFF SEASON 1'), el('h3', '', conference + ' Conference'));
      header.append(conferenceLogo(conference), copy);
      const wrap = el('div', 'table-wrap');
      const table = el('table');
      table.setAttribute('aria-label', conference + ' Conference standings');
      const thead = el('thead');
      const row = el('tr');
      headers.forEach(label => {
        const cell = el('th', '', label);
        cell.scope = 'col';
        row.append(cell);
      });
      thead.append(row);
      const tbody = el('tbody');
      for (const group of getDivisions(conference)) {
        const divisionRow = el('tr', 'division-standings-row');
        const divisionCell = el('td');
        divisionCell.colSpan = headers.length;
        const divisionHead = el('div', 'division-standings-heading');
        const divisionCopy = el('div');
        divisionCopy.append(el('span', '', conference.toUpperCase()), el('strong', '', group.name));
        divisionHead.append(divisionLogo(group), divisionCopy);
        divisionCell.append(divisionHead);
        divisionRow.append(divisionCell);
        tbody.append(divisionRow);
        for (const team of group.teams) {
          const tr = el('tr');
          // No Main League ranks, records, points or streaks are copied.
          tr.append(el('td', '', '—'));
          const td = el('td');
          const teamCell = el('div', 'team-cell');
          teamCell.append(logo(team, 'cff-standing-logo'), el('strong', '', team.name));
          td.append(teamCell);
          tr.append(td);
          for (let i = 2; i < headers.length; i++) tr.append(el('td', '', '—'));
          tbody.append(tr);
        }
      }
      table.append(thead, tbody);
      wrap.append(table);
      card.append(header, wrap);
      container.append(card);
    }
  }

  function renderPowerRankings() {
    const container = document.getElementById('cffPowerRankings');
    // Alphabetical display order is not a ranking. No team is seeded.
    const teams = divisions.flatMap(division => division.teams.map(team => ({team, division})))
      .sort((a,b) => a.team.name.localeCompare(b.team.name));
    for (const {team, division} of teams) {
      const row = el('article', 'power-ranking-row');
      const rank = el('div', 'power-rank', '—');
      rank.title = 'Not ranked';
      const movement = el('div', 'power-rank-movement', '—');
      const teamCell = el('div', 'power-team');
      const copy = el('div', 'power-team-copy');
      copy.append(el('strong', '', team.name), el('span', '', division.name));
      teamCell.append(logo(team, 'cff-power-logo'), copy);
      const record = el('div', 'power-record', '—');
      const form = el('div', 'power-form');
      form.append(el('span', 'none', '—'));
      const pd = el('div', 'power-pd', '—');
      const score = el('div', 'power-score-wrap');
      score.append(el('div', 'power-score', '—'), el('div', 'power-reason', 'Awaiting college results'));
      row.append(rank,movement,teamCell,record,form,pd,score);
      container.append(row);
    }
  }

  function renderPlayoffPicture() {
    const root = document.getElementById('cffPlayoffPicture');
    for (const conference of conferences) {
      const panel = el('section', 'eff-picture-conference');
      panel.setAttribute('aria-label', conference + ' playoff picture');
      const heading = el('div', 'eff-picture-conference-head');
      heading.append(el('h4', '', conference + ' Conference'), el('span', '', 'Seeds pending'));
      panel.append(heading, el('div','eff-picture-group-label','CURRENT PLAYOFF SEEDS'),
        el('p','eff-picture-empty','No college seeds calculated.'),
        el('div','eff-picture-group-label eff-picture-hunt','UNRANKED TEAMS'));
      for (const {team} of getDivisions(conference).flatMap(division => division.teams.map(team => ({team})))) {
        const row = el('div', 'eff-picture-row');
        const teamCell = el('span','eff-picture-team');
        const teamCopy = el('span','eff-picture-team-copy');
        teamCopy.append(el('strong','',team.name), el('small','','Awaiting college results'));
        teamCell.append(logo(team, 'cff-picture-logo'), teamCopy);
        const odds = el('span','eff-picture-odds','—');
        odds.append(el('small','','PLAYOFF ODDS'));
        row.append(el('span','eff-picture-seed','—'),teamCell,el('span','eff-picture-record','—'),el('span','eff-picture-pd','— PD'),odds);
        panel.append(row);
      }
      root.append(panel);
    }
    const key=el('div','eff-clinch-key');
    key.append(el('strong','','PLAYOFF KEY'));
    for (const [symbol,style,label] of [['✓','eff-clinch-check','Clinched playoff berth'],['★','eff-clinch-star','Clinched division title']]) {
      const item=el('span');
      item.append(el('span',style,symbol),document.createTextNode(' ' + label));
      key.append(item);
    }
    root.append(key);
  }

  document.getElementById('cffTeamBack').addEventListener('click', closeTeamDetail);
  document.querySelector('#cff-main-nav [data-page="teams"]').addEventListener('click', () => {
    if (!document.getElementById('cffTeamDetail').hidden) closeTeamDetail();
  });
  renderHome();
  renderTeams();
  renderStandings();
  renderPowerRankings();
  renderPlayoffPicture();
})();
