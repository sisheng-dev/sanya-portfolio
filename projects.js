// ═══════════════════════════════════════════════════════════════
//  PROJECTS — this is the ONLY file you edit to add or change projects.
//  Keep it in the same folder as index.html.
//
//  TO ADD A PROJECT: copy any whole entry below (from its  name: {  down to
//  the closing  },  ), paste it at the bottom of the list, then change:
//    1. the key (e.g.  myproject:  )  — one word, no spaces, must be unique
//    2. the text inside it
//
//  tag colors on cards:  'rose'  'lavender'  'sage'  'sky'
//  hide a project without deleting it:  add  draft: true,  inside the entry
//  cards appear on the site in the same order they're listed here
// ═══════════════════════════════════════════════════════════════

const projects = {
  // ───────────── hsr ─────────────
  hsr: {
    // What shows on the card in the grid
    card: {
      title: 'Honkai: Star Rail Case Study',
      desc: 'A mixed-methods study exploring how Honkai: Star Rail players emotionally and cognitively experience the warp system and what drives feelings of fairness or frustration.',
      tags: [
        ['rose', 'Player Psychology'],
        ['lavender', 'Mixed Methods'],
        ['sky', 'Gacha Systems'],
      ],
    },
    image: 'assets/projects/hsr.jpg',
    gradient: 'linear-gradient(135deg, #fde8e8, #f2d9d9, #d4e8f2)',
    category: 'User Research',
    title: 'Warp or Skip: Player Perception of HSR Gacha System',
    subtitle: 'A mixed-methods study exploring how Honkai: Star Rail players emotionally and cognitively experience the warp system and what drives feelings of fairness or frustration.',
    meta: [
      { label: 'Role', value: 'User Researcher' },
      { label: 'Type', value: 'Personal Research Project' },
      { label: 'Stack', value: 'Survey · Interviews · Desk Research · Microsoft 365' },
      { label: 'Tags', tags: ['PLayer Psychology', 'Gacha Systems', 'Mixed Methods', 'Game UX'] },
    ],
    challenge: 'Gacha mechanics sit at the intersection of game design and player psychology — they drive both deep engagement and sudden churn. Yet the emotional experience of pulling is rarely studied systematically. This project set out to understand how HSR players feel before, during, and after warping, and what factors shape whether the system feels fair or exploitative.',
    
    results: 'Surfaced four key insights: pity tracking behavior correlates strongly with feelings of control; failed 50/50s are a more significant churn trigger than slow pity accumulation; F2P players develop a "saving ritual" that increases perceived reward value; and character design consistently outweighs meta value as a pull motivator across all spending segments. Findings translate directly into actionable banner design and communication recommendations.',
  },
  // ───────────── genshin ─────────────
  genshin: {
    // What shows on the card in the grid
    card: {
      title: 'Genshin Impact Case Study',
      desc: 'A qualitative study investigating how limited-time banner pressure shapes player decision-making, emotional wellbeing, and long-term retention in Genshin Impact.',
      tags: [
        ['rose', 'Player Retention'],
        ['lavender', 'Qualitative Research'],
        ['sage', 'Gacha Systems'],
      ],
    },
    image: 'assets/projects/genshin.jpg',
    gradient: 'linear-gradient(135deg, #e8e4f5, #d6cfe8, #fde8f0)',
    category: 'User Research',
    title: 'To Pull or Not: How Genshin Impact Players Navigate FOMO and Long-Term Engagement',
    subtitle: 'A qualitative study investigating how limited-time banner pressure shapes player decision-making, emotional wellbeing, and long-term retention in Genshin Impact.',
    meta: [
      { label: 'Role', value: 'User Researcher' },
      { label: 'Type', value: 'Personal Research Project' },
      { label: 'Stack', value: 'Interviews · Community Analysis · Comparitive Benchmarking' },
      { label: 'Tags', tags: ['Qualitative Research', 'Genshin Impact', 'PLayer Retention', 'Gacha Systems'] },
    ],
    challenge: 'Genshin Impact\'s limited-time banner structure creates recurring pressure cycles every three weeks. Unlike a traditional purchase decision, players must weigh scarcity, resource accumulation, character attachment, and future uncertainty simultaneously — often under time pressure. Understanding how players navigate this cognitively and emotionally is critical for designing systems that retain players without burning them out.',

    results: 'Identified three distinct player archetypes: the Planner, the Impulse Puller, and the Reluctant Skipper,each with different emotional needs and churn risks. Found that transparent communication about future banners reduces anxiety and increases trust, and that players who feel agency in skipping a banner are more likely to stay engaged long-term than those who pull reluctantly. Recommendations center on reducing scarcity anxiety without removing excitement.',
  },
  // ───────────── hausdorff ─────────────
  hausdorff: {
    // What shows on the card in the grid
    card: {
      title: 'Optimizing Hausdorff Distance for Vector Databases',
      desc: 'An approximation algorithm for high-dimensional vector similarity search, achieving near-exact results at a fraction of the computational cost of traditional methods.',
      tags: [
        ['lavender', 'Python'],
        ['sky', 'Vector Databases'],
        ['rose', 'Jupyter Notebooks'],
      ],
    },
    image: 'assets/projects/hsr_battle.jpg',
    gradient: 'linear-gradient(135deg, #d4e8f2, #c8dff0, #e8e4f5)',
    category: 'Academic Project',
    title: 'Optimizing Hausdorff Distance for Vector Databases',
    subtitle: 'A novel approximation algorithm for high-dimensional vector similarity search, achieving near-exact results at a fraction of the computational cost of traditional methods.',
    meta: [
      { label: 'Role', value: 'Software Engineer' },
      { label: 'Institution', value: 'University of Washington, Tacoma' },
      { label: 'Field', value: 'Vector Databases & Computational Geometry' },
      { label: 'Tags', tags: ['Algorithm Design', 'Vector Databases', 'Python', 'Jupyter Notebook'] },
    ],
    challenge: 'Vector similarity search in high-dimensional databases relies on distance metrics that become computationally prohibitive at scale. The exact Hausdorff Distance, while precise, required ~38 seconds per query on 100-vector sets; far too slow for practical database applications. The challenge was to design an approximation approach that preserved result quality while making the algorithm viable for real-world use.',

    results: 'Designed and implemented a novel approximation algorithm inspired by the Hausdorff Distance using Python, NumPy, PostGIS, and Matplotlib. The algorithm reduced computational time from ~38 seconds to 0.03 seconds for 100-vector sets, a ~1,267x speedup while maintaining less than 10% deviation from exact results, preserving practical accuracy for similarity search tasks.',
  },
  // ───────────── stardew ─────────────
  stardew: {
    // What shows on the card in the grid
    card: {
      title: 'Stardew Valley Crop Analysis',
      desc: 'A data-driven analysis using machine learning to investigate whether multi-harvest crops yield higher profit per day than single-harvest crops, uncovering how Stardew Valleys economy is engineered to feel rewarding even when the math says otherwise.',
      tags: [
        ['sage', 'Python'],
        ['lavender', 'Data Science'],
        ['sky', 'Game Economy'],
      ],
    },
    image: 'assets/projects/stardew.jpg',
    gradient: 'linear-gradient(135deg, #c5d4c0, #d4e8f2, #fde8e8)',
    category: 'Data Science',
    title: 'Stardew Valley Crop Profitability Analysis',
    subtitle: 'A data-driven analysis using machine learning to investigate whether multi-harvest crops yield higher profit per day than single-harvest crops — uncovering how Stardew Valleys economy is engineered to feel rewarding even when the math says otherwise.',
    meta: [
      { label: 'Role', value: 'Data Scientist' },
      { label: 'Type', value: 'Academic Project' },
      { label: 'Stack', value: 'Python · Google CoLab · Matplotlib · Scikit-learn · Pandas' },
      { label: 'Tags', tags: ['Data Science', 'Machine Learning', 'Game Data', 'Python'] },
    ],
    challenge: 'Stardew Valleys farming system presents players with a core strategic decision: invest in multi-harvest crops that regrow repeatedly, or single-harvest crops replanted each season. While conventional player wisdom favors multi-harvest crops, this project set out to test that assumption rigorously using the games actual crop data and to understand how in-game economic design shapes perceived value versus real profitability.',

    results: 'Contrary to the hypothesis, single-harvest crops outperformed multi-harvest crops in average profit per day, driven by high-value outliers like Ancient Fruit. Built and compared two predictive models — Linear Regression and Decision Tree Regressor — using an 80/20 train/validation split evaluated with MSE. Findings reveal that Stardew Valleys economy is deliberately designed to make multi-harvest crops feel rewarding through consistency and lower risk, even when raw profitability favors single-harvest strategies.',
  },

  // ───────────── gis ─────────────
  gis: {
    // What shows on the card in the grid
    card: {
      title: 'Disaster Preparedness GIS: Risk Mapping & Evacuation Routes',
      desc: 'A geospatial project for disaster risk mapping and optimized evacuation route planning to support emergency responders.',
      tags: [
        ['sky', 'GIS Mapping'],
        ['lavender', 'Route Optimization'],
        ['rose', 'Python'],
      ],
    },
    image: '', // add a thumbnail later, e.g. 'assets/projects/gis.jpg' (blank = gradient banner only)
    gradient: 'linear-gradient(135deg, #c5d4c0, #d4e8f2, #e8e4f5)',
    category: 'GIS Data',
    title: 'GIS: Disaster Preparedness - Risk Mapping & Evacuation Route Optimization',
    subtitle: 'Developed a geospatial project for disaster risk mapping and optimized evacuation route planning to support emergency responders.',
    meta: [
      { label: 'Role', value: 'Data Scientist' },
      { label: 'Type', value: 'Database Project' },
      { label: 'Stack', value: 'Python · GIS · Dijkstra\'s Algorithm · VS Code' },
      { label: 'Tags', tags: ['GIS Mapping', 'Software Development', 'Route Optimization', 'Risk Analysis'] },
    ],
    challenge: 'Disaster response often relies on fragmented geographic data, making it difficult to identify high-risk areas and plan efficient evacuation strategies in real time. This project aimed to leverage GIS technology to integrate hazard, population, and infrastructure data into a unified platform that supports risk assessment and generates optimized evacuation routes for affected communities.',

    results: 'Identified vulnerable zones through spatial risk analysis and generated optimized evacuation routes that reduced estimated travel times while avoiding hazard-prone regions. The system improved situational awareness by combining multiple geospatial datasets into interactive visualizations, enabling faster decision-making and providing actionable insights for emergency planners and disaster management teams.',
  },

  // ───────────── blockchain ─────────────
  blockchain: {
    draft: true, // ← hidden from the site. Delete this line once challenge + results are filled in.
    // What shows on the card in the grid
    card: {
      title: 'Blockchain Anomaly Detection',
      desc: 'An unsupervised Isolation Forest model that detects anomalies in Ethereum smart contracts.',
      tags: [
        ['rose', 'Machine Learning'],
        ['lavender', 'Anomaly Detection'],
        ['sky', 'Python'],
      ],
    },
    image: '', // add a thumbnail later, e.g. 'assets/projects/blockchain.jpg'
    gradient: 'linear-gradient(135deg, #fde8e8, #f2d9d9, #d4e8f2)',
    category: 'Finance Data',
    title: 'Blockchain Anomaly Detection',
    subtitle: 'Implemented an unsupervised Isolation Forest model to detect anomalies in Ethereum smart contracts.',
    meta: [
      { label: 'Role', value: 'Data Scientist' },
      { label: 'Type', value: 'Database Project' },
      { label: 'Stack', value: 'Python · Machine Learning · Research · VS Code' },
      { label: 'Tags', tags: ['Machine Learning', 'Isolation Forest', 'Anomaly Detection', 'Ethereum'] },
    ],
    challenge: 'TODO: paste the problem statement from your paper here.',

    results: 'TODO: paste your findings / metrics from your paper here.',
  },

};

// Builds the cards in the Projects section from the list above.
function renderProjectCards() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  let i = 0;
  grid.innerHTML = Object.entries(projects)
    .filter(([, p]) => !p.draft)
    .map(([id, p]) => {
      const delay = Math.min(i++, 3) * 0.1; // fade-in stagger, same as before
      const style = delay ? ` style="transition-delay:${delay.toFixed(1)}s"` : '';
      const tags = p.card.tags
        .map(([color, text]) => `<span class="tag tag-${color}">${text}</span>`)
        .join('\n        ');
      return `
    <div class="project-card reveal"${style} onclick="openProject('${id}')">
      <h3 class="project-title">${p.card.title}</h3>
      <p class="project-desc">${p.card.desc}</p>
      <div class="project-tags">
        ${tags}
      </div>
      <span class="project-link">View details <span class="arrow">→</span></span>
    </div>`;
    })
    .join('');
}
