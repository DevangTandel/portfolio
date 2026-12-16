export const work = [
  {
    slug: "trakzee",
    title: "Trakzee",
    category: "iOS · Fleet tracking",
    theme: "dark",
    kind: "map",
    tags: ["iOS", "Swift", "Tracking"],
    summary: "A real-time vehicle tracking app for fleet owners. I designed the architecture and built the location and map services.",
    lede: "Fleet owners need live vehicle location, reports, and a dashboard in one place.",
    purpose: "Fleet owners need live vehicle location, reports, and a dashboard in one place.",
    problem: "Fleet owners need live vehicle location, reports, and a dashboard in one place. Trakzee is that application, so fleet status is available without waiting on a separate report.",
    highlights: [
      "Live location updates for vehicles",
      "Geofencing",
      "Performance of the map and location-heavy screens"
    ],
    contribution: "I designed the architecture and implemented the app, including the location service and map service. I also handled code review and task allocation.",
    outcome: "Bug reports dropped by nearly 20%.",
    role: "Architecture and implementation, including the location and map services",
    detail: "The App Store listing describes Trakzee as a vehicle-tracking app for a car, bike, or bus, including route recording. It names support for 200+ devices, notifications, a fuel-consumption report, real-time tracking, and a monthly driving and stoppage report. Uffizio publishes it.",
    store: "https://apps.apple.com/in/app/trakzee/id1396516275",
    shots: ["/apps/trakzee-1.jpg", "/apps/trakzee-2.jpg", "/apps/trakzee-3.jpg"],
    shotAlts: [
      "Trakzee fleet dashboard with the status chart",
      "Trakzee map of the fleet",
      "Trakzee live vehicle on the map"
    ],
    facts: [
      ["Platform", "iOS · Swift 5"],
      ["Ownership", "Architecture and implementation"],
      ["Outcome", "Bug reports down nearly 20%"],
      ["Status", "Published on the App Store"]
    ],
    body: []
  },
  {
    slug: "task-eye",
    title: "Task Eye",
    category: "iOS · Field tracking",
    theme: "light",
    kind: "map",
    tags: ["iOS", "Swift", "Geofencing"],
    summary: "An employee tracking app for field executives. I designed the architecture and implemented geofencing, field reports, and offline behavior.",
    lede: "Field executives need task reports tied to where the work happened.",
    purpose: "Field executives need task reports tied to where the work happened.",
    problem: "Field executives need their tasks reported against where the work happened. Task Eye uses geolocation and geofencing to produce those reports, including when the device is offline.",
    highlights: [
      "Geofencing",
      "Position-based field reports",
      "Offline behavior",
      "Architecture that kept the app maintainable"
    ],
    contribution: "I designed the architecture and implemented the app in Swift 5, including geolocation, geofencing, and field reports.",
    outcome: "",
    role: "Architecture and implementation, including geofencing, field reports, and offline behavior",
    detail: "The App Store listing describes TaskEye as a field-staff monitoring and task-management app. It names a dashboard of today’s tasks, tasks on a map, on-duty and off-duty, expenses, leave, reports and charts, attendance, image verification, and meeting audio. Uffizio publishes it.",
    store: "https://apps.apple.com/in/app/taskeye/id1423031931",
    shots: ["/apps/task-eye-1.jpg", "/apps/task-eye-2.jpg", "/apps/task-eye-3.jpg"],
    shotAlts: [
      "Task Eye home screen with duty status",
      "Task Eye task calendar",
      "Task Eye task list for a day"
    ],
    facts: [
      ["Platform", "iOS · Swift 5"],
      ["Ownership", "Architecture and implementation"],
      ["Focus", "Geofencing, field reports, offline"],
      ["Status", "Published on the App Store"]
    ],
    body: []
  },
  {
    slug: "extra-miles",
    title: "Extra Miles",
    category: "iOS · Travel rewards",
    theme: "dark",
    kind: "map",
    tags: ["iOS", "Swift", "Rewards"],
    summary: "A travel-rewards app I took from scratch to the App Store, and kept current from Swift 2.1 through Swift 5.1.",
    lede: "A destination needed a rewards program that could be shipped and kept current for years.",
    purpose: "A destination needed a rewards program that could be shipped and kept current for years.",
    problem: "Extra Miles is a reward program for a travel destination. It had to be built from scratch and kept current across several years of Swift.",
    highlights: [
      "Built from scratch and shipped to the App Store",
      "Carried the app from Swift 2.1 through Swift 5.1",
      "Individual ownership from UI through release"
    ],
    contribution: "I developed this application from scratch and deployed it on the App Store. I kept it current from Swift 2.1 through Swift 5.1.",
    outcome: "10,000 App Store downloads.",
    role: "Individual developer, from scratch through App Store release",
    detail: "The App Store lists the app as ExtraMiles, a free rewards program. Emirates Islamic Skywards cardholders earn up to 3 miles per dollar, and every member earns 1 mile per dollar, plus discounts at UAE merchants. Miles and discounts come from hotel booking, airlines, car rental, and online shopping, including Booking.com, Agoda, HotelsCombined, Souq, Emirates Holidays, and Etihad.",
    store: "https://apps.apple.com/ae/app/extramiles/id899249120",
    poster: true,
    shots: ["/apps/extra-miles-1.jpg", "/apps/extra-miles-2.jpg", "/apps/extra-miles-3.jpg"],
    shotAlts: [
      "Extra Miles create-account screen",
      "Extra Miles sign-in screen",
      "Extra Miles home screen with available miles"
    ],
    facts: [
      ["Platform", "iOS · Swift"],
      ["Focus", "Rewards for a travel destination"],
      ["Role", "Individual developer, from scratch"],
      ["Downloads", "10,000 on the App Store"],
      ["Status", "Published on the App Store"]
    ],
    body: [
      {
        heading: "The product",
        text: "Extra Miles is a reward program for a travel destination."
      },
      {
        heading: "My role",
        text: "I developed this application from scratch and deployed it on the App Store. It was built with Swift 2.1 and continuously upgraded to Swift 5.1."
      }
    ]
  },
  {
    slug: "dine-now",
    title: "Dine Now",
    category: "iOS · Food",
    theme: "light",
    kind: "split",
    tags: ["iOS", "Food", "Orders"],
    summary: "A food delivery and dine-in app based in Germany. I built the bill-splitting and group-order module.",
    lede: "Diners sharing a table need to split a bill and place a group order.",
    purpose: "Diners sharing a table need to split a bill and place a group order.",
    problem: "Dine Now is a food delivery and dine-in app based in Germany, including table booking. The piece I owned was the shared bill and the group order.",
    highlights: [
      "Bill-splitting module",
      "Group orders",
      "Scoped to that module inside the larger product"
    ],
    contribution: "I built the bill-splitting and group-order module.",
    outcome: "",
    role: "Bill-splitting and group-order module",
    detail: "The listing describes Dinenow as more than a food-order app: delivery, pickup, or at the table. People can filter restaurants, order and pay in the restaurant, reserve a table, and pre-order so the food is served when they arrive. A group can order together, set who pays and a per-person limit, and split the bill by people or by dishes. Dinenow GmbH publishes it.",
    store: "https://apps.apple.com/in/app/dinenow/id1496734319",
    poster: true,
    shots: ["/apps/dine-now-1.jpg", "/apps/dine-now-2.jpg", "/apps/dine-now-3.jpg"],
    shotAlts: [
      "Dine Now menu with dishes and a cart",
      "Dine Now order screen for delivery, pickup, or at the table",
      "Dine Now restaurant list"
    ],
    facts: [
      ["Platform", "iOS"],
      ["Focus", "Bill splitting and group orders"],
      ["Status", "Published on the App Store"]
    ],
    body: [
      {
        heading: "The product",
        text: "Dine Now is a food delivery application with dine-in options, headquartered in Germany. People can book tables, including as individuals."
      },
      {
        heading: "My role",
        text: "I worked on a specialized module for bill splitting and group orders."
      }
    ]
  },
  {
    slug: "happy-homes",
    title: "Happy Homes",
    category: "iOS · Construction",
    theme: "dark",
    kind: "blocks",
    tags: ["iOS", "Swift", "Bookings"],
    summary: "An iOS app for construction builders to present projects and handle new bookings and complaints.",
    lede: "Builders need a place to present projects and handle bookings and complaints.",
    purpose: "Builders need a place to present projects and handle bookings and complaints.",
    problem: "Construction builders needed a way to show a project portfolio and stay in touch with customers about new bookings and complaints.",
    highlights: [
      "Project portfolio for construction builders",
      "New bookings and complaints",
      "Native iOS in Swift 3.1"
    ],
    contribution: "I developed the iOS app in Swift 3.1.",
    outcome: "",
    role: "Native iOS app in Swift 3.1",
    detail: "The App Store lists the app as Happy Home, for Happy Home Group in Surat. People can read newly launched, running, and completed projects, inquire or buy, and request an appointment. The listing also includes Jantri, a unit converter, a loan calculator, revenue records, and TP/DP village maps.",
    store: "https://apps.apple.com/in/app/happy-home/id840060937",
    poster: true,
    shots: ["/apps/happy-homes-2.jpg", "/apps/happy-homes-3.jpg", "/apps/happy-homes-1.jpg"],
    shotAlts: [
      "Happy Homes project list",
      "Happy Homes project detail for Happy Excelencia",
      "Happy Homes launch screen"
    ],
    facts: [
      ["Platform", "iOS · Swift 3.1"],
      ["Focus", "Project showcase, bookings, complaints"],
      ["Status", "Published on the App Store"]
    ],
    body: [
      {
        heading: "The product",
        text: "Happy Homes was developed for construction builders to showcase a project portfolio and interact with customers on new bookings and complaints."
      },
      {
        heading: "My role",
        text: "Developed for iOS in Swift 3.1."
      }
    ]
  },
  {
    slug: "heat-wallet",
    title: "Heat Wallet",
    category: "Flutter · Crypto wallet",
    theme: "light",
    kind: "finance",
    tags: ["Flutter", "Wallet", "Chat"],
    summary: "A cross-platform crypto wallet in Flutter, with buy and sell, transfers, and in-app chat.",
    lede: "People need one place to buy, sell, and transfer coins, and to talk to the people they pay.",
    purpose: "People need one place to buy, sell, and transfer coins, and to talk to the people they pay.",
    problem: "Heat Wallet is a cross-platform crypto wallet for multiple coins. People can buy, sell, or transfer crypto, and use personal or group chat to request a wallet address.",
    highlights: [
      "Multi-coin wallet with buy, sell, and transfer",
      "Personal chat and group chat",
      "Request and share wallet addresses in chat"
    ],
    contribution: "Shipped the Flutter wallet, including transfers and in-app chat.",
    outcome: "",
    role: "Flutter wallet, including transfers and in-app chat",
    detail: "The App Store lists Heat Wallet as a secure Bitcoin messenger. The wallet uses the crypto key or recovery seed as the messenger identity. Tulipfox publishes it, and the listing says the wallet adds new blockchain protocols as they ship.",
    store: "https://apps.apple.com/us/app/heat-wallet/id6480459402",
    poster: true,
    shots: ["/apps/heat-wallet-1.jpg", "/apps/heat-wallet-2.jpg", "/apps/heat-wallet-3.jpg"],
    shotAlts: [
      "Heat Wallet blockchain list",
      "Heat Wallet messenger",
      "Heat Wallet payment request"
    ],
    facts: [
      ["Platform", "Flutter"],
      ["Focus", "Multi-coin wallet, transfers, chat"],
      ["Status", "Published on the App Store"]
    ],
    body: [
      {
        heading: "The product",
        text: "Heat Wallet is a cross-platform crypto wallet. It supports multiple coins. People can buy or sell crypto, or transfer it to others."
      },
      {
        heading: "What it includes",
        text: "The app has personal chat and group chat, including a way to request and receive wallet addresses from contacts."
      }
    ]
  },
  {
    slug: "autohof",
    title: "AutoHof",
    category: "Flutter · Travel guide",
    theme: "light",
    kind: "map",
    tags: ["Flutter", "Maps", "Travel"],
    summary: "A guide to German Autohöfe. I took over the existing app, reskinned it, and updated it to Flutter 3+.",
    lede: "Drivers need to find a motorway stop, filter it, and search along a route.",
    purpose: "Drivers need to find a motorway stop, filter it, and search along a route.",
    problem: "AutoHof is a guide to Autohöfe, the service areas beside German motorways. People can browse every stop without sharing a location, or search with their location along a route and by motorway exit. The App Store listing is published as AUTOHOF GUIDE.",
    highlights: [
      "Took over an existing app",
      "Reskin of the product",
      "Update to Flutter 3+"
    ],
    contribution: "I took over the existing app, reskinned it, and updated it to Flutter 3+.",
    outcome: "",
    role: "Took over the app, reskin, and update to Flutter 3+",
    detail: "Drivers can browse every stop without sharing a location, or search along a route and by motorway exit. Stops can be filtered by services and operators. Each stop includes a map, restaurant details, and current offers. The App Store listing is AUTOHOF GUIDE.",
    store: "https://apps.apple.com/in/app/autohof-guide/id529745228",
    shots: ["/apps/autohof-1.jpg", "/apps/autohof-2.jpg", "/apps/autohof-3.jpg"],
    shotAlts: [
      "AutoHof home screen with stop categories",
      "AutoHof route search",
      "AutoHof service stations"
    ],
    facts: [
      ["Platform", "Flutter"],
      ["Focus", "Autohof search, maps, route search"],
      ["Role", "Took over an existing app, reskin, Flutter 3+"],
      ["Status", "Published on the App Store"]
    ],
    body: [
      {
        heading: "The product",
        text: "AutoHof is a guide to Autohöfe, the service areas beside German motorways. People can browse every stop without sharing a location, or search with their location along a route and by motorway exit. Stops can be filtered by services and operators. Each stop includes a map, restaurant details, and current offers. The App Store listing is published as AUTOHOF GUIDE."
      },
      {
        heading: "My role",
        text: "I took over the existing app and kept it current in Flutter. I reskinned the app and updated it to Flutter 3+."
      }
    ]
  },
  {
    slug: "sol-bi",
    title: "Sol Bi",
    category: "Flutter · Business intelligence",
    theme: "dark",
    kind: "blocks",
    tags: ["Flutter", "AI", "Insights"],
    summary: "A generative-AI app for KPI insights. I took over the initial Flutter 3+ work and shipped it to the App Store and Play Store.",
    lede: "People need a KPI they can act on without waiting for a traditional report.",
    purpose: "People need a KPI they can act on without waiting for a traditional report.",
    problem: "Sol Bi turns complex data into insights people can act on. They ask questions in natural language and get KPI-based answers on the go. It is powered by generative AI. Helios Solutions publishes it.",
    highlights: [
      "Natural-language questions over a dataset",
      "KPI insights powered by generative AI",
      "Initial development through App Store and Play Store release"
    ],
    contribution: "I took over the initial development phase in Flutter 3+ and deployed the app to the App Store and Play Store.",
    outcome: "",
    role: "Initial development through App Store and Play Store release",
    detail: "Sol Bi is a generative-AI business intelligence tool. It turns data from several sources into KPI insights. People ask questions in natural language and get answers on the go. Helios Solutions publishes it.",
    store: "https://apps.apple.com/us/app/sol-bi/id6741580890",
    shots: ["/apps/sol-bi-1.jpg", "/apps/sol-bi-2.jpg", "/apps/sol-bi-3.jpg"],
    shotAlts: [
      "Sol Bi home insights",
      "Sol Bi list of KPI insights",
      "Sol Bi question screen"
    ],
    facts: [
      ["Platform", "Flutter 3+"],
      ["Focus", "Natural-language insights, KPIs"],
      ["Role", "Initial development through store release"],
      ["Status", "App Store and Play Store"]
    ],
    body: [
      {
        heading: "The product",
        text: "Sol Bi turns complex data into insights people can act on. They ask questions in natural language and get KPI-based answers on the go. It is powered by generative AI. Helios Solutions publishes it."
      },
      {
        heading: "My role",
        text: "I took over the initial development phase in Flutter 3+ and deployed the app to the App Store and Play Store."
      }
    ]
  }
];
