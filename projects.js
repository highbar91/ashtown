// This is the only file you need to edit to change what AshTown shows.
//
// To add a project, copy one { ... } block, paste it into the list, and edit it.
// The order here is the order on the page.
//
//   name         The project's name.
//   description  One or two sentences about it.
//   placeholder  true shows the district as not built yet. Delete the line once the project is real.
//   district     Optional part of the city: "spires", "gardens", "shipyards",
//                "foundry" or "observatory". Left out, they are used in turn.
//   links        Buttons that open a page: { label, url }
//   downloads    Buttons that save a file: { label, file, note }
//                Put the file in the downloads folder. note is optional,
//                for example "Mac, 34 MB".
//
// A finished entry looks like this:
//
//   {
//     name: "My project",
//     description: "What it does, in a sentence.",
//     district: "observatory",
//     links: [{ label: "Open it", url: "https://example.com" }],
//     downloads: [{ label: "Download", file: "downloads/my-project.zip", note: "Mac, 34 MB" }],
//   },

window.PROJECTS = [
  {
    name: "BoombacK",
    description: "Two teams, plenty of rockets and one very large mech. Reflect their shots back at them, on one computer or online.",
    district: "shipyards",
    links: [],
    // These always point at the newest version. Its release script replaces the files.
    downloads: [
      { label: "Download for Mac", file: "https://github.com/highbar91/ashtown/releases/download/boomback/boomback-mac.zip" },
      { label: "Download for Windows", file: "https://github.com/highbar91/ashtown/releases/download/boomback/boomback-windows.zip" },
    ],
  },
  {
    name: "Little Chicken Baby Tracker",
    description: "See how big a baby is at each stage of pregnancy, measured in chicken: from a fleck of pepper to a full roast.",
    district: "gardens",
    links: [{ label: "Open it", url: "https://highbar91.github.io/little-chicken-baby-tracker/" }],
    downloads: [],
  },
  {
    name: "Placeholder 3",
    description: "Add as many as you like. Each one gets its own district.",
    placeholder: true,
    links: [],
    downloads: [],
  },
];
