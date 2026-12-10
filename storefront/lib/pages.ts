export const pages: Record<
  string,
  { title: string; intro: string; sections?: [string, string][] }
> = {
  about: {
    title: "About Kalakriti",
    intro:
      "Kalakriti brings the forms of Indian craft into the home, from an engraved vase on a shelf to a brass thali laid for dinner.",
    sections: [
      [
        "The collection",
        "Explore sculptural decor, devotional pieces, kitchenware and gifts by form, finish or material. Each listing includes the product image, price and care notes.",
      ],
    ],
  },
  contact: {
    title: "Contact us",
    intro:
      "For a question about a piece or an existing order, send us a message below. Include your order reference if you have one.",
  },
  "bulk-order": {
    title: "Bulk orders",
    intro:
      "Planning a larger order for an occasion, office or event? Tell us which pieces you have in mind, the quantity and your delivery city.",
  },
  "corporate-gifting": {
    title: "Corporate gifting",
    intro:
      "Choose from desk accents, devotional pieces and boxed drinkware for a team or client gift. Share your budget, quantity and occasion to request a quote.",
  },
  shipping: {
    title: "Shipping & cancellation",
    intro:
      "Standard delivery within India is included in the total shown at checkout.",
    sections: [
      [
        "Delivery details",
        "Enter a complete delivery address, six-digit PIN code and mobile number. Keep your order reference to check its status from My orders.",
      ],
      [
        "Changing an order",
        "Use the contact form with your order reference to request an address change or cancellation. The team will check the dispatch status before confirming the change.",
      ],
    ],
  },
  returns: {
    title: "Returns & refunds",
    intro:
      "If a piece arrives damaged, incorrect or incomplete, contact Kalakriti with your order reference and a description of the issue.",
    sections: [
      [
        "Requesting a return",
        "Keep the packaging and the piece together while your enquiry is reviewed. The team will confirm the return arrangements and any refund due for your order.",
      ],
      [
        "Order details",
        "You can retrieve the items and total for your purchase on the My orders page, using your order reference and checkout email.",
      ],
    ],
  },
  privacy: {
    title: "Privacy policy",
    intro:
      "Kalakriti uses the contact and delivery details you provide at checkout to record and fulfil your order.",
    sections: [
      [
        "Store records",
        "Orders include the items, quantities, delivery address, email address, mobile number and order total. Enquiries and newsletter signups are saved when you submit their forms.",
      ],
      [
        "On your device",
        "Your browser saves the shopping bag and recent order references. A temporary checkout identifier lets the store recognise a retried submission.",
      ],
      [
        "Questions about your data",
        "Use the contact form for questions or requests about the information associated with your email address.",
      ],
    ],
  },
  terms: {
    title: "Terms & conditions",
    intro:
      "The product page shows the price in Indian rupees. Review your items, quantities, gift packaging and delivery details before placing an order.",
    sections: [
      [
        "Ordering",
        "Checkout shows the full amount payable on delivery. A successful submission generates a unique reference for the order.",
      ],
      [
        "Enquiries and changes",
        "Bulk purchases and corporate gifts can be requested through their enquiry forms. Use the contact page for help with an existing order.",
      ],
    ],
  },
};
export const articles = [
  {
    slug: "styling-a-console",
    title: "Three pieces for a considered console",
    image: "vase",
    paragraphs: [
      "Start with height. Set a tall vase to one side, leaving enough room for its outline to be seen against the wall. A single dry branch can extend the shape without filling the surface.",
      "Balance it with a lower object, such as a picture frame or a pair of sculpted bookends. Let the materials echo one another without making every piece match.",
      "Leave an open area in front. The space between objects gives each one its own place and leaves the console useful day to day.",
    ],
  },
  {
    slug: "setting-a-brass-table",
    title: "Setting the table with brass and copper",
    image: "thali",
    paragraphs: [
      "Begin with one metal as your anchor. A brass platter and a few matching bowls make a warm centre for the setting, especially against a plain cotton cloth.",
      "Introduce copper through a water bottle or a pair of tumblers. The reddish tone changes with the light and sits comfortably beside brass.",
      "Keep the arrangement simple. Place serving pieces within reach and leave space between dishes so the metal rims catch the light.",
    ],
  },
  {
    slug: "a-quiet-prayer-shelf",
    title: "Arranging a quiet prayer shelf",
    image: "ganesha",
    paragraphs: [
      "Choose a stable shelf that leaves space around the idol. A clear background draws attention to small details in the crown, hands and base.",
      "A small diya or a single flower adds a second point of interest. If using a flame, place it on a heat-resistant surface clear of fabric and flowers.",
      "Use a soft cloth to keep the shelf and decorative surfaces dust-free. Give every piece enough room to be lifted and cleaned comfortably.",
    ],
  },
];
