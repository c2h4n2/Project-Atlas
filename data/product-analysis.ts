import type { Product } from "@/data/products";

type Analysis = {
  summary: string;
  fit: string;
  tradeoff: string;
  verify: string[];
  sourceLabel: string;
  sourceUrl: string;
  guideSlug: string;
};

export const productAnalysis: Record<string, Analysis> = {
  "alienware-aw3225qf": {
    summary: "A curved 31.6-inch QD-OLED display with 3840 × 2160 resolution and a maximum 240 Hz refresh rate. The combination produces approximately 139 pixels per inch, but its gaming capabilities depend on the computer driving it.",
    fit: "Shortlist this if demanding PC games and high-contrast entertainment are your main use and your GPU can deliver useful frame rates at 4K. Dell specifies DisplayPort 1.4 with display stream compression and HDMI 2.1 inputs for the supported 4K/240 Hz combination; verify your exact output and cable.",
    tradeoff: "The 1700R curve and large footprint may be inconvenient for close-up office work. Consider a flat 27-inch 1440p or 4K IPS screen instead for a small desk or mostly static office software. We have not measured brightness, text fringing or burn-in behavior.",
    verify: ["Measure the stand footprint and your seated viewing distance.", "Check GPU, connector and cable support for your target refresh rate.", "Read the current OLED care guidance and warranty terms."],
    sourceLabel: "Dell model-specific AW3225QF technical specifications",
    sourceUrl: "https://www.dell.com/en-us/shop/alienware-32-4k-qdoled-gaming-monitor-aw3225qf/apd/210-blmq",
    guideSlug: "monitor-resolution-and-desk-fit"
  },
  "epson-ecotank-et-3850": {
    summary: "A refillable color printer with scanning, copying, automatic double-sided printing and an automatic document feeder. Epson specifies a 250-sheet tray, Ethernet, and T502 replacement ink.",
    fit: "Consider this for a shared household or small office that prints regularly and often scans several pages at a time. Epson reports replacement yields of 7,500 pages for black and 6,000 pages for color on its specified test pattern. Use local supply prices and your own page volume to estimate the economics instead of assuming advertised savings apply to you.",
    tradeoff: "Paying extra for refillable tanks may not make economic sense for someone who rarely prints. Compare a basic monochrome laser printer if you mainly print black documents. Manufacturer yield is not a measurement of your photo prints or cleaning cycles, and automatic two-sided printing does not establish whether the scanner supports automatic duplex scanning.",
    verify: ["Price the exact T502 supplies and choose a consistent yield basis.", "Confirm whether the scanner meets your document workflow, including duplex if needed.", "Budget for paper and maintenance outside the ink-cost calculation."],
    sourceLabel: "Epson ET-3850 specifications and yield notes",
    sourceUrl: "https://epson.com/en/For-Work/Printers/Inkjet/EcoTank-ET-3850-Wireless-Color-All-in-One-Cartridge-Free-Supertank-Printer-with-Scanner%2C-Copier%2C-ADF-and-Ethernet/p/C11CJ61201",
    guideSlug: "printer-total-cost"
  },
  "samsung-990-pro-2tb": {
    summary: "A 2 TB nominal M.2 2280 NVMe SSD using four PCIe 4.0 lanes. Samsung publishes separate specifications for versions with and without a heatsink.",
    fit: "A candidate for a PC with an available compatible NVMe slot and substantial game or project storage needs. A 2 TB drive is about 1,863 GiB before formatting; if you plan to store 1,400 GB of data, that nominal capacity leaves about 30% headroom. Consider capacity first and peak performance second.",
    tradeoff: "An M.2 connector is not proof that your system accepts an NVMe drive. If your existing computer has a SATA-only slot, or a smaller drive length requirement, the upgrade may not fit. Peak throughput does not predict all file transfers, and we have not measured the drive's sustained performance or temperature.",
    verify: ["Check M.2 2280 NVMe and PCIe support in the system manual.", "Select the correct heatsink option and verify clearance.", "Back up data and obtain appropriate migration tools before the upgrade."],
    sourceLabel: "Samsung 990 PRO series technical brochure",
    sourceUrl: "https://download.semiconductor.samsung.com/resources/brochure/990_PRO_Series_Brouchure_Web_Version_1.0_230509.pdf",
    guideSlug: "ssd-storage-planning"
  },
  "apple-macbook-air-13-m5": {
    summary: "Apple's compact M5 laptop has a 13.6-inch 2560 × 1664 display and a base 16 GB unified memory configuration. Apple specifies two Thunderbolt 4 ports and support for up to two external displays under its documented configurations.",
    fit: "Shortlist for travel, writing, browser-based work and compatible creative software. Choose the memory and storage configuration against your real workload before purchasing; the setup cost can also include a dock, adapter or external SSD.",
    tradeoff: "A compact screen and limited built-in ports can be inconvenient at a permanent workstation. If you run Windows-only specialist applications, verify whether an acceptable native or supported alternative exists before switching. We have not tested battery runtime, sustained performance or compatibility with your individual peripherals.",
    verify: ["Confirm your application and peripheral support on macOS.", "Compare the full configuration price rather than only the base price.", "Verify Apple's supported external-display configurations for your monitors and dock."],
    sourceLabel: "Apple MacBook Air 13-inch M5 technical specifications",
    sourceUrl: "https://support.apple.com/en-us/126320",
    guideSlug: "laptop-configuration-checklist"
  }
};

export function hasSource(product: Product) {
  return Boolean(productAnalysis[product.slug] || product.sources.some(source =>
    /^https:\/\//i.test(source.url.trim())
  ));
}
