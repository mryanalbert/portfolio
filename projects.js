// Project "database" for the Projects section.
// Add, remove or reorder entries here; the page renders them in this order.
//
// Fields:
//   title       - project name
//   category    - used by the filter buttons (filter buttons only appear when there is more than one category)
//   client      - school / company the project was built for (leave empty "" for personal projects)
//   clientUrl   - website of the school / company (optional)
//   description - one or two sentences
//   image       - path to the thumbnail
//   tags        - tech used
//   link        - live demo / repo URL (leave empty "" if there is none)
//   linkLabel   - button text for the link
//   featured    - true shows the card larger, at the top

// EMS is not listed here: it has its own "Featured work" section in index.html.
const PROJECTS = [
    {
        title: 'XC: Employee Exit Clearance App',
        category: 'Business systems',
        client: 'Ravago Equipment Rentals Inc.',
        clientUrl: 'https://ravago.com.ph/',
        description: 'Leaving the company used to mean chasing approvals by hand. XC turns exit clearance into an AppSheet app with checklists, signatory approvals and email updates, for land-based and sea-based staff alike, from office teams to field crews.',
        image: './img/projects/xc.png',
        tags: ['AppSheet', 'Google Sheets', 'Database Design', 'Business Process Automation'],
        link: '',
        linkLabel: '',
        featured: false,
    },
    {
        title: 'eBoto: SSC Online Voting System',
        category: 'Business systems',
        client: 'Siargao Island Institute of Technology',
        clientUrl: 'https://www.siit.edu.ph/',
        description: 'Student council elections used to mean walking to a different room for each position and counting every vote by hand. With eBoto, admins set up the whole election in one place, students vote online, and results are counted automatically and exported to PDF.',
        image: './img/projects/eboto.png',
        tags: ['PHP', 'MySQL', 'Bootstrap', 'jQuery / AJAX', 'DataTables', 'FPDF'],
        link: '',
        linkLabel: '',
        featured: false,
    },
];
