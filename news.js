/*
  BOWL ARENA NEWS
  ===============
  This is the ONLY file to edit when adding, changing or removing news.
  It feeds both the News page and the rotating banner at the top of every page.

  Each post sits between { and }, with a comma after the closing } of every post except the last one.

  id        short name with no spaces, used for links (news.html#id)
  tag       one word shown on the post: Tickets, Event, Giveaway, Hiring, Notice
  title     the headline
  posted    date posted as "YYYY-MM-DD" (or "" to hide the date)
  expires   last day to show the post as "YYYY-MM-DD" (or "" to keep it up)
  pinned    true puts the post at the top of the News page
  banner    the short version for the banner at the top of every page
            (delete the banner lines to keep a post off the banner)
  body      paragraphs, each one in quotes, separated by commas
  games     (tickets only) each game drops off by itself once it has been played,
            and the post disappears after the last game
  notes     short fine-print lines
  sections  extra details that open when tapped (job descriptions, rules, etc.)
  action    the button on the post
*/

var BOWL_ARENA_NEWS = [
  {
    id: "unc-tickets",
    tag: "Tickets",
    title: "UNC men's basketball tickets for sale",
    posted: "",
    expires: "",
    pinned: true,
    banner: {
      title: "UNC basketball tickets for sale",
      text: "Section 229, Row F. Sold in pairs.",
      link: "See games"
    },
    body: [
      "Section 229, Row F. Prices are per ticket, and tickets are only sold in pairs."
    ],
    games: [
      { date: "2026-10-27T19:30", opponent: "Charlotte", price: 40 },
      { date: "2026-11-02T19:00", opponent: "West Carolina", price: 50 },
      { date: "2026-11-06T19:00", opponent: "Wofford", price: 50 },
      { date: "2026-11-10T19:00", opponent: "Wyoming", price: 50 },
      { date: "2026-11-13T19:00", opponent: "Georgia", price: 70 },
      { date: "2026-11-20T21:00", opponent: "Marshall", price: 50 },
      { date: "2026-11-23T20:00", opponent: "Monmouth", price: 50 },
      { date: "2026-12-01T19:30", opponent: "Arkansas", price: 100, note: "SEC Challenge" },
      { date: "2026-12-06T15:00", opponent: "Butler", price: 50 },
      { date: "2026-12-21T20:00", opponent: "Citadel", price: 50 },
      { date: "2026-12-30T16:00", opponent: "California", price: 70 },
      { date: "2027-01-09T12:00", opponent: "NC State", price: 150 },
      { date: "2027-01-16T14:15", opponent: "Stanford", price: 100 },
      { date: "2027-01-19T21:00", opponent: "Virginia", price: 100 },
      { date: "2027-01-26T19:00", opponent: "SMU", price: 80 }
    ],
    notes: [
      "All ticket sales are final.",
      "Bowl Arena is not responsible for schedule changes."
    ],
    action: { label: "Call about tickets", href: "tel:+19104558800" }
  },

  {
    id: "now-hiring",
    tag: "Hiring",
    title: "Now hiring: snack bar cook",
    posted: "",
    expires: "",
    pinned: false,
    banner: {
      title: "Now hiring",
      text: "Part-time snack bar cook. Apply in person.",
      link: "Details"
    },
    body: [
      "Part-time, primarily nights and weekends. Weeknight hours are typically 5:30 PM to close, weekend hours can be any time from open to close, and there are occasional daytime special events.",
      "We're looking for someone reliable who works well with others, preferably with an open schedule."
    ],
    notes: [
      "All positions are part-time, nights and weekends.",
      "Applicants must be 18 or older.",
      "Apply in person. The best time is from opening until about 3 to 4 PM."
    ],
    sections: [
      {
        title: "Cook",
        text: "You'll work in a very busy kitchen, so you need to stay calm under pressure and communicate kindly with co-workers and customers.",
        items: [
          "Taking and preparing orders",
          "Cooking on the grill, in the fryer and in the pizza oven",
          "Prepping foods and condiments",
          "Washing dishes",
          "Keeping prep areas and equipment clean",
          "Stocking and cleaning the kitchen at the end of the shift"
        ]
      },
      {
        title: "Cashier",
        text: "",
        items: [
          "Taking orders and processing payments",
          "Serving drinks and handing out completed orders",
          "Helping the cook prepare orders",
          "Stocking the front of the snack bar",
          "Cleaning tables and counters",
          "Collecting trays and dishes from the lanes",
          "Counting down the drawer at the end of the night"
        ]
      },
      {
        title: "Front counter",
        text: "You're the first person customers meet, so this role takes strong multitasking and customer service skills.",
        items: [
          "Handing out shoes and assigning lanes",
          "Register transactions and answering the phone",
          "Running the lottery machine and the ticket redemption counter",
          "Helping customers set up their lanes",
          "Calling lane errors back to the pin chasers",
          "Selling pro shop items (not including balls)",
          "League setup and transactions",
          "Handling customer concerns kindly and properly"
        ]
      },
      {
        title: "Pin chaser / lane technician",
        text: "You'll work mostly in the back with the machines. Experience with tools and machine repair helps, but we will train.",
        items: [
          "Resetting pins and ball returns",
          "Cleaning approaches and oiling lanes for leagues and tournaments",
          "Repairing damaged and broken machine parts",
          "Logging lane calls and the fix for each one",
          "Keeping the work area clean and organized",
          "Securing the building at closing and staying with front desk staff until they finish"
        ]
      }
    ],
    action: { label: "Call with questions", href: "tel:+19104558800" }
  }
];
