import optimizationDashboard from '../assets/projects/optimization-dashboard.jpg'
import rough3d from '../assets/projects/rough-3d-inclusions.jpg'
import bestPair from '../assets/projects/best-pair.jpg'
import cutPlanYield from '../assets/projects/cut-plan-yield.jpg'
import cacAction from '../assets/projects/cac-action.jpg'
import clarityGrades from '../assets/projects/clarity-grades.jpg'
import recalculation from '../assets/projects/recalculation.jpg'
import multiplan from '../assets/projects/multiplan.jpg'
import autoPlanner from '../assets/projects/auto-planner.jpg'
import solutionResultSet from '../assets/projects/solution-result-set.jpg'
import defaultVsOptimized from '../assets/projects/default-vs-optimized.jpg'

export interface CSStat {
  value: string
  label: string
}

export interface CSSection {
  kicker: string
  title: string
  paras: string[]
  bullets?: string[]
  image?: { src: string; caption: string }
  quote?: string
  stats?: CSStat[]
}

export interface CaseStudy {
  slug: string
  tag: string
  flagship?: boolean
  title: string
  oneLiner: string
  summary: string
  heroImage: string
  heroCaption: string
  customer: string
  role: string
  scope: string
  metrics: CSStat[]
  sections: CSSection[]
  lessons: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'package-solution-picker',
    tag: 'Decision Intelligence · Flagship',
    flagship: true,
    title: 'Package Solution Picker',
    oneLiner:
      'Turning a two-day manual evaluation of 27,000+ planning options into a decision that takes minutes.',
    summary:
      'Large diamond manufacturers plan rough stones in packages of ~1,900 at a time. Each stone produces around 12 possible planning solutions — over 27,000 combinations that experts compared by hand for nearly two days. I discovered the problem on factory floors, defined the product, prototyped the workflow, and took it from customer validation to Global CEO approval.',
    heroImage: optimizationDashboard,
    heroCaption:
      'The optimization dashboard ranking thousands of cutting solutions against yield, value and business constraints.',
    customer: 'Large diamond manufacturers',
    role: 'Product Manager — discovery to approval',
    scope: 'Enterprise planning platform',
    metrics: [
      { value: '~2 days → minutes', label: 'Package decision time' },
      { value: '27,000+', label: 'Planning options filtered automatically' },
      { value: 'CEO-approved', label: 'Validated with customers, approved by Global CEO' },
    ],
    sections: [
      {
        kicker: 'Overview',
        title: 'A decision too large for human working memory',
        paras: [
          'When a diamond manufacturer buys rough stones, they arrive in packages — around 1,900 stones at a time. Every stone is scanned, its inclusions mapped in 3D, and planning software generates roughly 12 viable cutting solutions per stone: different shapes, weights, clarities and values.',
          'That is more than 27,000 planning options per package. The manufacturer must choose exactly one solution per stone so that the package as a whole hits their business targets — total yield, total value, acceptable loss, and factory constraints.',
          'No spreadsheet, and no person, is built for that decision. Yet the industry made it by hand.',
        ],
        image: {
          src: rough3d,
          caption:
            'Where every decision begins: a rough stone with its internal inclusions mapped in 3D.',
        },
      },
      {
        kicker: 'Business Problem',
        title: 'Two days of expert time, per package, with inconsistent outcomes',
        paras: [
          'Senior planners manually evaluated combinations of solutions, balancing yield against value against risk. The process took almost two full days per package, and the outcome depended heavily on which planner did the work and how experienced they were.',
          'The cost was not only time. Manual evaluation meant no two packages were judged the same way, decisions were hard to defend to management, and the most experienced planners were locked into repetitive comparison work instead of high-judgment cases.',
        ],
        bullets: [
          '~1,900 rough stones per package, ~12 planning solutions per stone',
          'Almost two days of senior planner time per package decision',
          'Outcome quality depended on individual planner experience',
          'No standardized, auditable way to justify the chosen package',
        ],
      },
      {
        kicker: 'Customer Journey & Factory Visits',
        title: 'I went to the factories and watched the decision actually happen',
        paras: [
          'This problem was not discovered in a roadmap meeting. I visited customer factories and sat with planners through the real workflow — the scanning rooms, the planning stations, the spreadsheets on the side, and the informal expert debates around a screen.',
          'Watching the work revealed what interviews alone would have missed: planners were not struggling to evaluate a single stone. They were drowning in the combinatorics of the whole package, and they were compensating with heuristics, gut feel and shortcuts that nobody had ever written down.',
        ],
        quote:
          'The insight was not "planners need a better screen." It was "this is an optimization problem being solved by human patience."',
        image: {
          src: cutPlanYield,
          caption:
            'A single stone’s cut plan with yield figures — one of ~27,000 options a planner had to weigh.',
        },
      },
      {
        kicker: 'Research & Discovery',
        title: 'Pain points, named and prioritized',
        paras: [
          'Across visits and follow-up interviews I collected and clustered the pain points, then validated them back with the planners and their managers to make sure I was solving the expensive problem, not the loud one.',
        ],
        bullets: [
          'Time: the two-day evaluation delayed everything downstream — sawing, polishing, sales commitments.',
          'Consistency: two planners could pick materially different packages from the same data.',
          'Dependency: only the most senior planners were trusted with package decisions, creating a bottleneck.',
          'Traceability: management could not see why a package was chosen, only that it was.',
          'Fatigue: after hundreds of comparisons, attention quality dropped — late-package decisions were worse than early ones.',
        ],
      },
      {
        kicker: 'Opportunity & Product Strategy',
        title: 'Encode the planner’s judgment as constraints, then let software search',
        paras: [
          'The strategic bet: planners should define what a good package means — desired yield, acceptable value loss, business constraints — and the system should search the 27,000-option space for them. The expert moves up a level: from comparing options to setting policy and reviewing exceptions.',
          'I deliberately scoped the first version around the decision that hurt most, not the full planning workflow. Prioritization was ruthless: no editing of individual plans, no new visualization of stones — only package-level selection, done brilliantly.',
        ],
        stats: [
          { value: '1', label: 'Decision the MVP focused on' },
          { value: '3', label: 'Inputs: yield target, value-loss tolerance, constraints' },
          { value: '0', label: 'New concepts planners had to learn' },
        ],
      },
      {
        kicker: 'Prototype & Workflow Design',
        title: 'An interactive prototype in the language planners already spoke',
        paras: [
          'I designed the workflow and built an interactive prototype that mirrored the mental model I had observed on the factory floor: upload the package’s planning solutions, state your yield target, set how much value loss is acceptable, apply business constraints — and review a ranked, filtered result instead of a raw pile of options.',
          'Because the prototype used the planners’ own vocabulary and real package data, validation sessions produced sharp, specific feedback instead of polite nods. Several rounds of iteration reshaped the constraint controls and how trade-offs were displayed.',
        ],
        image: {
          src: bestPair,
          caption:
            'Suggestion-driven planning UI — the system proposes, the expert disposes.',
        },
      },
      {
        kicker: 'Constraints & Trade-offs',
        title: 'What we said no to',
        paras: [
          'Enterprise planning software carries real technical constraints: computation time on large packages, integration with existing scanning and planning pipelines, and customers who cannot tolerate workflow disruption mid-season.',
          'The hardest trade-off was between optimization power and trust. A fully automatic "black box" package would have been technically stronger but would have failed with users. We chose transparency: planners see the filtering logic, adjust the constraints, and can always inspect why a solution survived.',
        ],
        bullets: [
          'Transparent filtering over black-box optimization — trust beats elegance',
          'Package-level decision only in v1 — no scope creep into stone-level planning',
          'Reuse of existing planning data formats — zero migration cost for customers',
        ],
      },
      {
        kicker: 'Stakeholder Alignment',
        title: 'From factory floor to Global CEO',
        paras: [
          'I presented the validated concept to the company founders, then to Sarine’s global leadership, walking them through the customer evidence, the prototype, and the business case: faster decisions, standardized quality, and a deeper moat for the planning platform.',
          'The product was approved by the Global CEO. What carried the room was not the UI — it was the chain of evidence from real factory observation to customer-validated prototype.',
        ],
        quote:
          'Customer evidence is the most persuasive slide you can bring to an executive room.',
      },
      {
        kicker: 'Final Solution',
        title: 'Minutes, not days',
        paras: [
          'The shipped workflow: upload the package’s planning solutions, choose the desired yield, configure acceptable value loss, apply business constraints — and the system automatically filters thousands of combinations to generate an optimized package in minutes.',
          'The planner’s role changed from exhaustive comparison to policy-setting and exception review. The decision became fast, repeatable, and explainable to management.',
        ],
        image: {
          src: solutionResultSet,
          caption:
            'A planning solution result set — ranked, valued, and ready for a decision.',
        },
        stats: [
          { value: '~2 days', label: 'Before: manual package evaluation' },
          { value: 'Minutes', label: 'After: optimized package generation' },
          { value: 'Standardized', label: 'Same criteria applied to every package' },
        ],
      },
    ],
    lessons: [
      'Go to where the work happens. The defining insight was invisible in interviews and obvious on the factory floor.',
      'Automate the search, not the judgment. Encoding expert criteria as constraints earned trust that a black box never would.',
      'Scope is strategy. Solving exactly one expensive decision made the product explainable to planners and executives alike.',
    ],
  },
  {
    slug: 'calculate-accurate-clarity',
    tag: 'AI-Assisted Grading',
    title: 'Calculate Accurate Clarity',
    oneLiner:
      'Giving planners an on-demand, consistent clarity assessment for every potential polished stone — before a single cut is made.',
    summary:
      'Clarity drives a polished diamond’s price, but predicting the clarity of a stone that doesn’t exist yet is expert guesswork. I productized an accurate clarity calculation into the planning workflow, so planners can evaluate the clarity impact of any plan on demand.',
    heroImage: cacAction,
    heroCaption:
      'The Calculate Accurate Clarity action, embedded directly in the planning platform.',
    customer: 'Diamond manufacturers & planners',
    role: 'Product Manager',
    scope: 'Planning platform capability',
    metrics: [
      { value: 'On-demand', label: 'Clarity assessment inside planning' },
      { value: 'Per polish part', label: 'Grades for every planned stone' },
      { value: 'Consistent', label: 'Same standard across all planners' },
    ],
    sections: [
      {
        kicker: 'Business Problem',
        title: 'Pricing a stone that doesn’t exist yet',
        paras: [
          'A planned polished stone has no certificate — its clarity grade is a prediction. Planners estimated clarity from the 3D inclusion map using experience, and different planners reached different conclusions from the same data.',
          'Because clarity is one of the biggest levers on price, an optimistic estimate meant overvalued plans and disappointed sales; a pessimistic one meant leaving money in the rough.',
        ],
      },
      {
        kicker: 'Discovery',
        title: 'The estimate everyone made, and nobody trusted',
        paras: [
          'In customer sessions a pattern kept surfacing: planners quietly re-checked each other’s clarity calls, and managers applied informal "corrections" to certain planners’ estimates. The organization was paying an invisible tax of double-checking.',
          'The opportunity was not a new screen — it was a trustworthy number. The platform already understood the stone’s inclusions in 3D; the product gap was turning that understanding into a clarity grade planners could act on, per polished part, at decision time.',
        ],
        image: {
          src: clarityGrades,
          caption: 'Clarity grades computed per planned polish part.',
        },
      },
      {
        kicker: 'Solution & Workflow',
        title: 'One action, inside the existing flow',
        paras: [
          'The design principle was zero workflow disruption: a single "Calculate Accurate Clarity" action inside the planning platform. The planner triggers a recalculation for a plan, and each planned polished part receives a clarity assessment grounded in the mapped inclusions — the same standard, every time, for every planner.',
          'Trade-off discussions centered on computation cost versus freshness: recalculating clarity for every plan automatically would have been expensive and slow, so the capability is planner-triggered exactly at the moments the number matters.',
        ],
        image: {
          src: recalculation,
          caption: 'A planner triggering recalculation at decision time.',
        },
      },
      {
        kicker: 'Impact',
        title: 'A shared standard instead of a private opinion',
        paras: [
          'Clarity moved from individual judgment to a consistent, platform-computed assessment. Plans became comparable across planners, valuation discussions got shorter, and the double-checking tax shrank.',
        ],
        stats: [
          { value: 'Shared', label: 'One clarity standard across the team' },
          { value: 'Faster', label: 'Valuation debates resolved by data' },
        ],
      },
    ],
    lessons: [
      'The most valuable feature can be a number people trust, not a new interface.',
      'Fitting into an existing workflow beats redesigning it — adoption came free because the action lived where the decision was made.',
    ],
  },
  {
    slug: 'multiplan',
    tag: 'Planning Automation',
    title: 'MultiPlan',
    oneLiner:
      'Planning multiple polished stones from a single rough — and automating the first pass with configurable programs.',
    summary:
      'The highest-value rough stones often yield several polished diamonds, but multi-stone planning multiplies the option space and the manual effort. I worked on MultiPlan and an MVP Auto Planner that generates strong first-pass plans from configurable programs.',
    heroImage: multiplan,
    heroCaption: 'MultiPlan: multiple polished stones planned inside one rough.',
    customer: 'Diamond manufacturers',
    role: 'Product Manager',
    scope: 'Planning platform',
    metrics: [
      { value: 'Multi-stone', label: 'Several polished outcomes per rough' },
      { value: 'MVP', label: 'Auto Planner with configurable programs' },
      { value: 'First-pass', label: 'Automation of the initial planning stage' },
    ],
    sections: [
      {
        kicker: 'Business Problem',
        title: 'One rough, many stones, exploding complexity',
        paras: [
          'Extracting two or three polished stones from one rough is where the best margins live — and where planning is hardest. Every added stone multiplies the combinations of shapes, orientations and inclusion trade-offs a planner must consider.',
          'Manual multi-stone planning consumed senior planners’ time on work that was, for a large share of stones, routine: apply the factory’s standard programs and see what fits.',
        ],
      },
      {
        kicker: 'Solution',
        title: 'Configurable programs, automated first pass',
        paras: [
          'The MVP Auto Planner lets a factory encode its planning policy as configurable programs — preferred shapes, size ranges, quality thresholds — and automatically produces first-pass multi-stone plans against them.',
          'Planners review and refine instead of starting from a blank stone. Routine stones flow through with minimal touch; expert attention concentrates on the stones where it changes the outcome.',
        ],
        image: {
          src: autoPlanner,
          caption: 'The MVP Auto Planner running a configurable program against a rough stone.',
        },
      },
      {
        kicker: 'Impact',
        title: 'Expert time where it matters',
        paras: [
          'First-pass planning shifted from manual construction to review-and-refine, standardizing routine decisions and freeing senior planners for the genuinely hard stones.',
        ],
        stats: [
          { value: 'Automated', label: 'First-pass multi-stone planning' },
          { value: 'Configurable', label: 'Factory policy encoded as programs' },
        ],
      },
    ],
    lessons: [
      'Automation succeeds when it drafts and humans decide — "review and refine" beat "trust the machine."',
      'Encoding customer policy as configuration made one product fit many factories without forking.',
    ],
  },
  {
    slug: 'external-pricing',
    tag: 'Pricing Intelligence',
    title: 'External Pricing',
    oneLiner:
      'Ranking planning solutions by what stones are actually worth to each customer — their own price data, inside the platform.',
    summary:
      'A planning solution is only "best" relative to a price list. I worked on bringing customers’ external pricing into the planning platform so that solution ranking and package optimization reflect each manufacturer’s real market values, not generic assumptions.',
    heroImage: defaultVsOptimized,
    heroCaption: 'Default vs. optimized comparison — the ranking changes when the prices are real.',
    customer: 'Diamond manufacturers',
    role: 'Product Manager',
    scope: 'Planning & valuation',
    metrics: [
      { value: 'Customer-specific', label: 'Valuation using their price data' },
      { value: 'Re-ranked', label: 'Solutions ordered by true value' },
      { value: 'Aligned', label: 'Planning decisions match sales reality' },
    ],
    sections: [
      {
        kicker: 'Business Problem',
        title: 'Optimizing against the wrong prices',
        paras: [
          'Planning platforms rank solutions by estimated value — but every manufacturer sells into different markets, with different premiums and discounts. When the platform’s price assumptions differ from the customer’s reality, the mathematically "best" plan can be commercially wrong.',
          'Planners compensated by exporting data and re-ranking in spreadsheets: slow, error-prone, and disconnected from the planning workflow.',
        ],
      },
      {
        kicker: 'Solution',
        title: 'Their prices, our optimization',
        paras: [
          'External Pricing lets customers bring their own price lists into the platform, so every solution’s value — and every package-level optimization built on top — reflects what that specific manufacturer will actually realize.',
          'The design challenge was less about UI and more about trust and data plumbing: price data is commercially sensitive, changes frequently, and must flow into every downstream calculation consistently.',
        ],
        image: {
          src: solutionResultSet,
          caption: 'Solution result sets valued against customer-specific pricing.',
        },
      },
      {
        kicker: 'Impact',
        title: 'Planning aligned with commercial reality',
        paras: [
          'With customer-specific pricing inside the platform, the ranked "best" solution and the commercially best solution became the same thing — and the spreadsheet workaround disappeared.',
        ],
        stats: [
          { value: 'In-platform', label: 'No more spreadsheet re-ranking' },
          { value: 'Consistent', label: 'One valuation across planning and packages' },
        ],
      },
    ],
    lessons: [
      'An optimization product is only as credible as the objective function — get the prices right before polishing the pixels.',
      'Sensitive customer data earns its way in through security and consistency, not features.',
    ],
  },
]

export const futureAI = {
  tag: 'What’s Next',
  title: 'Future AI Projects',
  body: 'I’m actively prototyping with LLMs, AI agents, Claude Code and MCP — exploring how conversational and agentic interfaces change decision-support products: natural-language constraint setting, AI-drafted planning policies, and agents that watch a package pipeline and surface exceptions before humans ask.',
}
