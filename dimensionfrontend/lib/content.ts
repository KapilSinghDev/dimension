export const landingContent = {
  brandName: "Dimension",
  metadata: {
    title: "Dimension | Project and issue workspace",
    description:
      "Keep issues, milestones, resources, and team discussion in one workspace.",
  },
  accessibility: {
    dimensions: "The three dimensions of Dimension",
    primaryNavigation: "Primary",
    workspaceNavigation: "Workspace sections",
    footerNavigation: "Footer",
    homeLink: "Dimension home",
  },
  navigation: {
    links: [
      { label: "Product", href: "#dimensions" },
      { label: "A week", href: "#week" },
      { label: "Pricing", href: "#pricing" },
    ],
    signIn: "Sign in",
    startWorkspace: "Start a workspace",
  },
  hero: {
    eyebrow: "Project and issue workspace",
    title: "Keep issues, milestones, and resources in the same workspace.",
    description:
      "Dimension gives engineering, product, and design one place to follow an issue, its linked work, and the discussion around it.",
    primaryAction: "Start a workspace",
    secondaryAction: "See how a week looks",
    previewLabel:
      "A Dimension workspace showing a project, its milestone, and a short issue list",
    projectLabel: "Projects",
    projectName: "Core API",
    sidebar: ["Issues", "Milestones", "Resources"],
    dueLabel: "Milestone",
    milestoneName: "Public beta",
    issueListLabel: "Open issues",
    issues: [
      { title: "Add cursor pagination to the issues endpoint", status: "In progress" },
      { title: "Check webhook retry behavior", status: "In review" },
      { title: "Document rate limit response headers", status: "Todo" },
    ],
  },
  dimensions: {
    speed: {
      label: "Speed",
      title: "Create an issue without leaving the keyboard.",
      description:
        "Open the command palette, choose a project, and write the issue title. Then switch to the project view to see what is still open.",
      visualLabel:
        "Command palette and issue form showing keyboard shortcuts for creating an issue",
      paletteTitle: "Command palette",
      palettePlaceholder: "Search actions",
      paletteAction: "Create issue",
      shortcutLabel: "Keyboard shortcut",
      shortcut: ["⌘", "K"],
      projectLabel: "Project",
      projectValue: "Core API",
      issueLabel: "Issue title",
      issueValue: "Add cursor pagination to the issues endpoint",
      saveAction: "Create issue",
      selectionLabel: "Selected action",
    },
    cost: {
      label: "Cost",
      title: "See what the workflow costs in tools and handoffs.",
      description:
        "A tracker, a document, and a chat thread can each hold part of an issue. Dimension keeps the issue, milestone, and linked resource in one workspace. Put your own prices and seat rules beside the workflow before comparing.",
      visualLabel:
        "A comparison table for the team's current tools and one Dimension workspace",
      tableCaption: "Compare the workflow before you compare the bill.",
      itemLabel: "Item",
      currentLabel: "Current workflow",
      dimensionLabel: "One workspace",
      rows: [
        {
          label: "Tool spend",
          current: "{{TODO}}",
          dimension: "{{TODO}}",
        },
        {
          label: "Seats",
          current: "{{TODO}}",
          dimension: "{{TODO}}",
        },
        {
          label: "Context switches",
          current: "Move between tracker, docs, and chat",
          dimension: "Open the issue with its resource and milestone",
        },
      ],
    },
    collaboration: {
      label: "Collaboration",
      title: "Keep the same issue in view across roles.",
      description:
        "Engineering, product, and design can leave decisions on the issue they share. Link a resource and milestone there so the next person has the context.",
      visualLabel:
        "An issue thread with engineering, product, and design comments, a linked resource, and a milestone",
      issueId: "DIM-{{TODO}}",
      issueTitle: "Review the account setup flow",
      status: "In progress",
      comments: [
        {
          initials: "EN",
          role: "Engineering",
          text: "The validation rule is ready for review.",
        },
        {
          initials: "PM",
          role: "Product",
          text: "The required fields are listed in the linked spec.",
        },
        {
          initials: "DS",
          role: "Design",
          text: "I added the updated empty state to the flow.",
        },
      ],
      resourceLabel: "Linked resource",
      resourceName: "Account setup spec",
      milestoneLabel: "Milestone",
      milestoneName: "Account setup",
    },
  },
  week: {
    id: "week",
    eyebrow: "A week in the workspace",
    title: "How a week looks",
    description:
      "The work moves a little each day. The issue stays put.",
    days: [
      { day: "Mon", action: "Product writes the scope on an issue." },
      { day: "Tue", action: "Design links the updated flow." },
      { day: "Wed", action: "Engineering picks up the issue and adds a note." },
      { day: "Thu", action: "The team checks the milestone view for open work." },
      { day: "Fri", action: "The issue moves to review with its decision attached." },
    ],
  },
  limits: {
    eyebrow: "A clear boundary",
    title: "What Dimension doesn't do",
    items: [
      "It does not host your code or run your builds.",
      "It does not decide which issue matters most.",
      "It does not replace your code host. Link the pull request to the issue.",
    ],
  },
  pricing: {
    id: "pricing",
    eyebrow: "Pricing",
    title: "We haven't set the price yet.",
    description:
      "We will publish the price and seat rules before asking a team to pay.",
    priceLabel: "Price",
    price: "{{TODO}}",
    seatsLabel: "Seat rules",
    seats: "{{TODO}}",
  },
  cta: {
    sentence: "Start with one workspace and keep the work around an issue together.",
    action: "Start a workspace",
  },
  footer: {
    links: [
      { label: "Product", href: "#dimensions" },
      { label: "A week", href: "#week" },
      { label: "Pricing", href: "#pricing" },
    ],
    copyright: "Dimension",
  },
} as const;
