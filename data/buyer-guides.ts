export type BuyerGuide = {
  slug: string;
  title: string;
  description: string;
  categoryId: string;
  categoryHref: string;
  tool?: "monitor" | "printer" | "storage";
  example: { label: string; slug: string };
  sections: { title: string; paragraphs: string[]; checklist?: string[] }[];
  sources: { label: string; url: string }[];
};

export const buyerGuides: BuyerGuide[] = [
  {
    slug: "monitor-resolution-and-desk-fit",
    title: "Choose a monitor that actually fits your desk",
    description: "Work out pixel density, panel width, scaling and graphics requirements before paying for a larger or faster display.",
    categoryId: "monitors",
    categoryHref: "/monitors",
    tool: "monitor",
    example: { label: "Alienware AW3225QF", slug: "alienware-aw3225qf" },
    sections: [
      {
        title: "Start with readable text, not screen size",
        paragraphs: [
          "A bigger diagonal does not automatically give you more usable workspace. A 27-inch 2560 × 1440 display has roughly 109 pixels per inch (PPI); a 32-inch 3840 × 2160 display has roughly 138 PPI. Higher density can make text look cleaner, but operating-system scaling determines how much content actually fits. At 150% scaling the 4K display offers approximately 2560 × 1440 logical pixels, before application-specific adjustments.",
          "Use the calculator with the size of your current screen first. Compare its density and approximate logical workspace against the candidate. If small text is already difficult to read, a larger panel with the same resolution may be more comfortable than buying a higher resolution and forcing 100% scaling."
        ]
      },
      {
        title: "Check physical fit before ordering",
        paragraphs: [
          "For a 16:9 screen, a 27-inch diagonal corresponds to about 23.5 inches of active width, while 32 inches corresponds to approximately 27.9 inches. The cabinet, bezels and stand add space that this geometry cannot predict. Curved panels also need more front-to-back room than a flat panel of comparable diagonal.",
          "Mark the active width with painter's tape on your desk and measure eye-to-screen distance while seated. Look up the actual footprint, stand depth and mounting-hole pattern; check the monitor arm's weight rating for the display without its stand."
        ],
        checklist: ["Measure desk depth and width, including speakers.", "Confirm VESA pattern and weight if using an arm.", "Check cable exits and access to the ports."]
      },
      {
        title: "Match refresh rate to the computer",
        paragraphs: [
          "A 240 Hz display can refresh more frequently than a 60 Hz display, but it cannot make a GPU render 240 new frames every second. PC games may need reduced settings or a lower rendering resolution. Verify the GPU output, cable, monitor input and supported resolution/refresh combination together.",
          "For spreadsheets, drawing and reading, text rendering, ergonomics and reflections may matter more than extremely high refresh. OLED can offer strong contrast for games or films, while fixed interface elements create an added long-term consideration. Read the panel-care guidance and warranty terms for the exact model rather than assuming all OLED warranties are identical."
        ]
      },
      {
        title: "Decision example: premium 4K gaming",
        paragraphs: [
          "Dell specifies a 31.6-inch viewing diagonal and 3840 × 2160 at up to 240 Hz for the AW3225QF. The calculated density is about 139 PPI. That makes it a reasonable candidate for a powerful gaming desktop, but a buyer with a compact desk or mainly static office work should compare it with a flat 27-inch IPS display first. The right choice depends on actual use, not just the highest catalog score."
        ]
      }
    ],
    sources: [{ label: "Dell AW3225QF specifications", url: "https://www.dell.com/en-us/shop/alienware-32-4k-qdoled-gaming-monitor-aw3225qf/apd/210-blmq" }]
  },
  {
    slug: "printer-total-cost",
    title: "Calculate the real cost of owning a printer",
    description: "Compare upfront cost and ongoing consumables using your own monthly print volume and replacement prices.",
    categoryId: "printers",
    categoryHref: "/printers",
    tool: "printer",
    example: { label: "Epson EcoTank ET-3850", slug: "epson-ecotank-et-3850" },
    sections: [
      {
        title: "A cheap printer can cost more over time",
        paragraphs: [
          "Compare printers over the same ownership period. Record the device price and the cost of a compatible replacement cartridge, toner or complete ink set. Divide the replacement cost by its stated page yield, then multiply that estimate by your expected print volume. A higher purchase price can make sense if the reduction in running cost exceeds the additional upfront expense.",
          "For example, a hypothetical $100 printer with $0.10 consumable cost per page and a $300 printer with $0.02 per page break even at 2,500 printed pages. At 100 pages a month that takes about 25 months. At 20 pages a month it takes about 125 months. Neither price nor yield in this example is a current retailer quote."
        ]
      },
      {
        title: "What the estimate does and does not include",
        paragraphs: [
          "Published yields use standardized test patterns, not every possible document. Full-page images, cleaning cycles, long idle periods and the number of cartridges needed can change the result. Starter cartridges or initial tank filling also differ from retail replacements. Our calculator uses a simple consumable cost estimate from your inputs; enter consistent yield definitions for both options.",
          "Paper, electricity, maintenance boxes, printhead replacement, drums, shipping and taxes are not included. If these costs are meaningful, add your own allowance outside the estimate. For color-heavy work, compare using color cost and yield rather than mixing a black-only figure with a full color set."
        ]
      },
      {
        title: "Choose a printer for the work you actually do",
        paragraphs: [
          "If nearly everything is black text and you rarely print, a monochrome laser device can be worth comparing with an inexpensive inkjet. If you print color frequently, a refillable tank model may justify a higher price. Photo work adds different considerations, including supported paper weights, borderless sizes and color consistency.",
          "For a family or small office, count how often you scan multi-page documents. A document feeder can save time; automatic double-sided printing is a separate feature from automatic two-sided scanning. Check them independently. Ethernet may be useful when multiple people share one printer."
        ],
        checklist: ["Count a typical month's pages instead of guessing.", "Use replacement prices for the exact cartridge or bottle codes.", "Check printing versus scanning duplex support.", "Compare warranty and recurring maintenance parts."]
      },
      {
        title: "Decision example: Epson ET-3850",
        paragraphs: [
          "Epson lists T502 replacement ink yields of 7,500 black pages and 6,000 color pages using its stated test methodology, along with a document feeder, Ethernet and automatic two-sided printing. Obtain current replacement supply prices before estimating cost. This configuration is worth shortlisting for routine shared printing, but someone who only prints a handful of black documents each month should run the comparison against a basic monochrome alternative."
        ]
      }
    ],
    sources: [
      { label: "Epson ET-3850 specifications and yield notes", url: "https://epson.com/en/For-Work/Printers/Inkjet/EcoTank-ET-3850-Wireless-Color-All-in-One-Cartridge-Free-Supertank-Printer-with-Scanner%2C-Copier%2C-ADF-and-Ethernet/p/C11CJ61201" },
      { label: "Epson compatible replacement inks", url: "https://epson.com/InkFinder/i/C11CJ61201" }
    ]
  },
  {
    slug: "ssd-storage-planning",
    title: "Work out how much SSD storage you need",
    description: "Plan capacity for your system, games, projects and growth without confusing decimal capacity with binary display units.",
    categoryId: "ssds",
    categoryHref: "/ssds",
    tool: "storage",
    example: { label: "Samsung 990 PRO 2TB", slug: "samsung-990-pro-2tb" },
    sections: [
      {
        title: "Capacity comes before headline speed",
        paragraphs: [
          "Start with current used space, then estimate what you will install and create over the next year. Buying a faster drive that is too small can leave you moving files constantly. A second drive for large projects or a separate backup may be more useful than maximizing sequential read speed.",
          "Drive manufacturers normally use decimal units: 1 TB is 1,000 GB. A system reporting binary units may display a nominal 1 TB drive as about 931 GiB. Formatting, recovery partitions and the operating system reduce space available for your own files. The estimator uses decimal GB and also reports approximate raw GiB for the selected nominal capacity."
        ]
      },
      {
        title: "Leave room for growth",
        paragraphs: [
          "For example, 100 GB for system and applications, 500 GB of games, 250 GB of projects and 200 GB of expected growth total 1,050 GB. With 20% of raw capacity reserved for headroom, divide by 0.8 to get approximately 1,313 GB nominal capacity; a 2 TB drive is the next common size. A 20% reserve is a planning assumption, not a universal hardware requirement.",
          "Keep backups outside the device being protected. If a drive fails, two partitions on that same drive may both be lost. Include external storage or another backup destination in your budget."
        ]
      },
      {
        title: "Confirm form factor, interface and cooling",
        paragraphs: [
          "M.2 is a physical connector and form factor, not a guarantee of NVMe support. Check the computer's manual for supported protocol, drive length, available PCIe generation, heatsink clearance and whether installing a new drive shares lanes with another port.",
          "Advertised peak read and write speeds are not a direct measure of elapsed time in all applications. Large sustained writes, small random operations, temperature, and available free space can affect actual performance. Look for independent tests of your workload and exact capacity when performance is the deciding factor."
        ],
        checklist: ["Identify an empty or replaceable slot.", "Verify NVMe versus SATA and physical length.", "Check heatsink clearance and platform requirements.", "Back up and plan migration before opening the machine."]
      },
      {
        title: "Decision example: Samsung 990 PRO 2TB",
        paragraphs: [
          "Samsung specifies the 990 PRO as an M.2 2280 PCIe 4.0 ×4 NVMe drive, available in versions with and without a heatsink. Its 2 TB capacity can be a useful fit for the example above if the intended system supports it. If your laptop has a SATA-only M.2 socket or cannot accommodate the heatsink, this purchase may be unsuitable regardless of its performance rating."
        ]
      }
    ],
    sources: [{ label: "Samsung 990 PRO series specification brochure", url: "https://download.semiconductor.samsung.com/resources/brochure/990_PRO_Series_Brouchure_Web_Version_1.0_230509.pdf" }]
  },
  {
    slug: "laptop-configuration-checklist",
    title: "Choose a laptop configuration without overspending",
    description: "Build a practical shortlist around your applications, memory, storage, display connections and total setup cost.",
    categoryId: "laptops",
    categoryHref: "/laptops",
    example: { label: "MacBook Air 13-inch (M5)", slug: "apple-macbook-air-13-m5" },
    sections: [
      {
        title: "Make a workload list before choosing a processor",
        paragraphs: [
          "Write down the applications you use together on a normal day, then the heaviest job you expect to do. Someone editing documents, handling browser tabs and joining calls has a different problem from a designer rendering complex models or a developer running multiple local services. Confirm that critical applications and peripherals support the operating system and processor.",
          "Do not compare processor names alone. Thin laptops can differ in cooling, sustained performance and battery trade-offs. Short bursts of speed may matter for everyday use, while long exports or simulation jobs can benefit from sustained performance. If the laptop must run specialized engineering software, check the software vendor's compatibility information before considering price."
        ]
      },
      {
        title: "Prioritize upgrades you cannot change later",
        paragraphs: [
          "Check whether memory and internal storage are soldered or replaceable; the answer varies by model. Estimate memory from your real multitasking behavior using the system's monitor, not just the number of applications. If the operating system is already relying heavily on swap during normal work, additional memory may offer more benefit than a modest CPU upgrade.",
          "A larger external SSD can help with archives, but it is less convenient for files you need while traveling. Keep your operating system, working projects and applications in the internal-storage estimate. Use the storage planner to calculate headroom before comparing configuration prices."
        ]
      },
      {
        title: "Compare complete setups, not advertised starting prices",
        paragraphs: [
          "A hypothetical $950 laptop needing a $100 dock and a $60 storage adapter has a $1,110 setup cost, before taxes. A $1,050 alternative with the needed ports could cost less to deploy. Include the charger, dock, external display, operating-system or software license, and any required adapter in each quote.",
          "Test the screen and keyboard ergonomics in person if possible. Confirm the number of external displays, resolution, refresh rate and charging requirements; having a USB-C connector does not by itself guarantee every desired display or charging behavior."
        ],
        checklist: ["List your required software and verify compatibility.", "Check memory and storage upgradeability.", "Confirm display and dock support.", "Compare the exact configuration and complete setup cost.", "Check returns and repair or warranty terms."]
      },
      {
        title: "Decision example: MacBook Air 13-inch M5",
        paragraphs: [
          "Apple lists a 13.6-inch 2560 × 1664 screen, a base 16 GB unified memory configuration, and two Thunderbolt 4 ports for this model. For portable office work and light creative tasks, a compact configuration is worth considering. Buyers who need Windows-only engineering applications or many attached peripherals should verify compatibility and the total adapter cost rather than treating the platform's overall score as decisive."
        ]
      }
    ],
    sources: [{ label: "Apple MacBook Air 13-inch M5 technical specifications", url: "https://support.apple.com/en-us/126320" }]
  }
];

export function getBuyerGuide(slug: string) {
  return buyerGuides.find((guide) => guide.slug === slug);
}
